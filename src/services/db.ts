import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  arrayUnion
} from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { OperationType, FirestoreErrorInfo, BidComment, Review } from '../types';

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// User Services
export const userService = {
  async createUser(userId: string, data: any) {
    const path = `users/${userId}`;
    try {
      await setDoc(doc(db, 'users', userId), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },
  async getUser(userId: string) {
    const path = `users/${userId}`;
    try {
      const snap = await getDoc(doc(db, 'users', userId));
      return snap.exists() ? snap.data() : null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }
  },
  async updateUser(userId: string, data: any) {
    const path = `users/${userId}`;
    try {
      await updateDoc(doc(db, 'users', userId), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },
  async getAllTailors() {
    const path = 'users';
    try {
      const q = query(collection(db, path), where('role', '==', 'tailor'));
      const snap = await getDocs(q);
      return snap.docs.map(d => d.data());
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }
};

// Design Request Services
export const designService = {
  async createRequest(data: any) {
    const path = 'designRequests';
    try {
      const newDoc = doc(collection(db, path));
      await setDoc(newDoc, { ...data, id: newDoc.id });
      return newDoc.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },
  async updateRequest(requestId: string, data: any) {
    const path = `designRequests/${requestId}`;
    try {
      await updateDoc(doc(db, 'designRequests', requestId), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },
  async getCustomerRequests(customerId: string) {
    const path = 'designRequests';
    try {
      const q = query(collection(db, path), where('customerId', '==', customerId), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => d.data());
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },
  async getCityRequests(city: string) {
    const path = 'designRequests';
    try {
      const q = query(collection(db, path), where('city', '==', city), where('status', 'in', ['pending', 'bidding']));
      const snap = await getDocs(q);
      return snap.docs.map(d => d.data());
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },
  async getRequest(requestId: string) {
    const path = `designRequests/${requestId}`;
    try {
      const snap = await getDoc(doc(db, 'designRequests', requestId));
      return snap.exists() ? snap.data() : null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }
  }
};

// Bid Services
export const bidService = {
  async placeBid(data: any) {
    const path = 'bids';
    try {
      const newDoc = doc(collection(db, path));
      await setDoc(newDoc, { ...data, id: newDoc.id });
      return newDoc.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },
  async getBidsForRequest(requestId: string) {
    const path = 'bids';
    try {
      const q = query(collection(db, path), where('requestId', '==', requestId));
      const snap = await getDocs(q);
      return snap.docs.map(d => d.data());
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },
  async getTailorBids(tailorId: string) {
    const path = 'bids';
    try {
      const q = query(collection(db, path), where('tailorId', '==', tailorId));
      const snap = await getDocs(q);
      return snap.docs.map(d => d.data());
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },
  async updateBid(bidId: string, data: any) {
    const path = `bids/${bidId}`;
    try {
      await updateDoc(doc(db, 'bids', bidId), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },
  async addBidComment(bidId: string, comment: BidComment) {
    const path = `bids/${bidId}`;
    try {
      await updateDoc(doc(db, 'bids', bidId), {
        comments: arrayUnion(comment)
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }
};

export const reviewService = {
  async getTailorReviews(tailorId: string) {
    const path = 'reviews';
    try {
      const q = query(collection(db, path), where('tailorId', '==', tailorId), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => d.data());
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },
  async createReview(review: Review) {
    const path = 'reviews';
    try {
      await setDoc(doc(db, path, review.id), review);
      // Update tailor rating
      const tailorRef = doc(db, 'users', review.tailorId);
      const tailorDoc = await getDoc(tailorRef);
      if (tailorDoc.exists()) {
        const data = tailorDoc.data();
        const oldRating = data.rating || 4.5;
        const count = data.completedProjects || 0;
        const newRating = ((oldRating * count) + review.rating) / (count + 1);
        await updateDoc(tailorRef, {
          rating: Number(newRating.toFixed(1)),
          completedProjects: count + 1
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }
};
