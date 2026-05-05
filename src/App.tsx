import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './components/AuthContext';
import Header from './components/Header';
import { motion, AnimatePresence } from 'motion/react';
import TechnicalCursor from './components/TechnicalCursor';
import AtelierPulse from './components/AtelierPulse';
import CommandPalette from './components/CommandPalette';
import Footer from './components/Footer';
import Home from './components/Home';
import DesignLab from './components/DesignLab';
import CustomerDashboard from './components/CustomerDashboard';
import TailorDashboard from './components/TailorDashboard';
import FabricMarketplace from './components/FabricMarketplace';
import Onboarding from './components/Onboarding';
import ArtisanDirectory from './components/ArtisanDirectory';
import SmartContractView from './components/SmartContractView';

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] bg-[#050B18] space-y-8">
    <div className="relative">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="w-24 h-24 border border-[#C5A059]/20 rounded-full"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="absolute inset-2 border-t-2 border-[#C5A059] rounded-full"
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className="text-[#C5A059] font-bold text-xl">S</span>
      </motion.div>
    </div>
    <motion.span 
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.5, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="text-[9px] uppercase tracking-[0.5em] text-[#C5A059] font-bold"
    >
      Synchronizing Maison Data
    </motion.span>
  </div>
);

const AppContent: React.FC = () => {
  const { user, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#050B18] text-white">
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-16 h-16 border-4 border-[#C5A059] border-t-transparent rounded-full shadow-[0_0_20px_rgba(197,160,89,0.3)]"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050B18] text-white font-sans selection:bg-[#C5A059]/30 overflow-x-hidden">
      <TechnicalCursor />
      <AtelierPulse />
      <CommandPalette />
      
      {/* Global Technical Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_50%_-20%,#C5A05910,transparent_60%)]" />

      <Header />
      <main className="container mx-auto px-4 py-8 relative z-10">
        <Suspense fallback={<LoadingSpinner />}>
          <AnimatePresence mode="wait">
            <motion.div 
              key={location.pathname}
              initial={{ opacity: 0, scale: 0.98, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 1.02, y: -20 }} 
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/marketplace" element={<FabricMarketplace />} />
                <Route path="/artisans" element={<ArtisanDirectory />} />
                <Route path="/ledger" element={<SmartContractView />} />
                
                <Route 
                  path="/design-lab" 
                  element={user ? (profile ? <DesignLab /> : <Navigate to="/onboarding" />) : <Navigate to="/" />} 
                />
                
                <Route 
                  path="/dashboard" 
                  element={
                    user ? (
                      profile ? (
                        profile.role === 'customer' ? <CustomerDashboard /> : <TailorDashboard />
                      ) : <Navigate to="/onboarding" />
                    ) : <Navigate to="/" />
                  } 
                />

                <Route 
                  path="/onboarding" 
                  element={user ? (profile ? <Navigate to="/dashboard" /> : <Onboarding />) : <Navigate to="/" />} 
                />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
