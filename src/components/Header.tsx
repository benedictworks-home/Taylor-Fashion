import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { useNotifications } from './NotificationContext';
import { useScroll, useTransform, motion, AnimatePresence, useMotionTemplate } from 'motion/react';
import { Menu, X, User, LogOut, LayoutDashboard, Palette, ShoppingBag } from 'lucide-react';
import { cn } from '../lib/utils';
import MagneticEffect from './MagneticEffect';

const Header: React.FC = () => {
  const { user, profile, login, logout } = useAuth();
  const { showNotification } = useNotifications();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { scrollY } = useScroll();

  const height = useTransform(scrollY, [0, 100], ['6rem', '5rem']);
  const bgOpacity = useTransform(scrollY, [0, 100], [0.8, 0.95]);
  const borderColor = useTransform(scrollY, [0, 100], ['rgba(255, 255, 255, 0.1)', 'rgba(197, 160, 89, 0.2)']);
  const backgroundColor = useMotionTemplate`rgba(5, 11, 24, ${bgOpacity})`;

  useEffect(() => {
    // Initial welcome sequence
    const timer = setTimeout(() => {
      showNotification('Secure Connection Established. Maison Protocol v4.2 active.', 'info');
    }, 2000);
    return () => clearTimeout(timer);
  }, [showNotification]);

  return (
    <motion.nav 
      style={{ 
        height, 
        backgroundColor,
        borderColor 
      }}
      className="text-white sticky top-0 z-50 backdrop-blur-xl border-b overflow-hidden"
    >
      {/* Technical Scan Line Tracking */}
      <motion.div 
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 w-40 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/40 to-transparent z-[60]"
      />
      
      <div className="container mx-auto px-4 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <MagneticEffect strength={0.2}>
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="w-11 h-11 bg-[#C5A059] flex items-center justify-center rounded-sm transform group-hover:rotate-6 transition-transform shadow-[0_0_20px_rgba(197,160,89,0.3)]">
                  <span className="text-[#050B18] font-bold text-xl tracking-tighter">S</span>
                </div>
                <div className="flex flex-col -gap-1">
                  <span className="text-2xl font-serif font-bold tracking-tight text-[#C5A059]">StyleLink <span className="text-white">Atelier</span></span>
                  <span className="text-[9px] uppercase tracking-[0.4em] text-[#C5A059]/60 font-medium whitespace-nowrap">Bespoke Excellence</span>
                </div>
              </Link>
              
              <div className="hidden lg:flex items-center gap-3 px-4 py-1.5 border-l border-white/5">
                 <div className="relative">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping absolute inset-0" />
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full relative" />
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[7px] uppercase font-bold tracking-[0.2em] text-[#C5A059]">Maison Protocol</span>
                    <span className="text-[6px] uppercase font-mono text-white/20">Sync: 100% Active</span>
                 </div>
              </div>
            </div>
          </MagneticEffect>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <NavLink to="/marketplace" icon={<ShoppingBag size={14} />} label="Bazaar" active={location.pathname === '/marketplace'} />
            <NavLink to="/artisans" icon={<User size={14} />} label="Guild" active={location.pathname === '/artisans'} />
            <NavLink to="/design-lab" icon={<Palette size={14} />} label="Atelier" active={location.pathname === '/design-lab'} />
            {profile && (
              <NavLink to="/dashboard" icon={<LayoutDashboard size={14} />} label="Maison" active={location.pathname === '/dashboard'} />
            )}

            {user ? (
              <div className="flex items-center gap-6 pl-10 border-l border-white/10">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest">{profile?.role || 'Premium'}</span>
                  <span className="text-xs opacity-60 font-light">{user.displayName}</span>
                </div>
                <MagneticEffect strength={0.4}>
                  <button 
                    onClick={logout}
                    className="p-3 bg-white/5 hover:bg-[#C5A059] rounded-full transition-all text-white/40 hover:text-[#050B18] shadow-inner"
                    title="Logout"
                  >
                    <LogOut size={16} />
                  </button>
                </MagneticEffect>
              </div>
            ) : (
              <MagneticEffect strength={0.4}>
                <button 
                  onClick={login}
                  className="bg-transparent border border-[#C5A059] text-[#C5A059] px-8 py-2.5 rounded-sm text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#050B18] transition-all transform active:scale-95 shadow-lg shadow-[#C5A059]/10"
                >
                  Sign In
                </button>
              </MagneticEffect>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-[#C5A059]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0A1428] border-b border-white/10 px-6 py-10 flex flex-col gap-6 overflow-hidden"
          >
            <Link to="/marketplace" onClick={() => setIsMenuOpen(false)} className="text-lg uppercase tracking-[0.3em] font-light">Bazaar</Link>
            <Link to="/artisans" onClick={() => setIsMenuOpen(false)} className="text-lg uppercase tracking-[0.3em] font-light">Guild</Link>
            <Link to="/design-lab" onClick={() => setIsMenuOpen(false)} className="text-lg uppercase tracking-[0.3em] font-light">Atelier</Link>
            {profile && (
              <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="text-lg uppercase tracking-[0.3em] font-light">Maison</Link>
            )}
            {!user && (
              <button onClick={() => { login(); setIsMenuOpen(false); }} className="border border-[#C5A059] text-[#C5A059] py-4 rounded-sm font-bold uppercase tracking-[0.3em] mt-6">Sign In</button>
            )}
            {user && (
              <button onClick={() => { logout(); setIsMenuOpen(false); }} className="text-[#C5A059]/60 py-4 flex items-center gap-3 uppercase tracking-[0.2em] text-sm"><LogOut size={18} /> Exit Maison</button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const NavLink = ({ to, icon, label, active }: { to: string, icon: React.ReactNode, label: string, active?: boolean }) => (
  <Link to={to} className={cn(
    "text-[11px] font-bold uppercase tracking-[0.3em] transition-all flex items-center gap-2.5 group",
    active ? "text-[#C5A059]" : "text-white/50 hover:text-[#C5A059]"
  )}>
    <span className={cn(
      "transition-colors",
      active ? "text-[#C5A059]" : "text-white/20 group-hover:text-[#C5A059]"
    )}>{icon}</span>
    {label}
  </Link>
);

export default Header;
