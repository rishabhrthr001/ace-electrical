import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Zap } from 'lucide-react';
import { cn } from '../../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isLightText = isHome && !isScrolled;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent',
        isScrolled ? 'bg-white/80 backdrop-blur-md py-3 border-line shadow-sm' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand flex items-center justify-center rounded-lg shadow-lg shadow-brand/20 group-hover:scale-105 transition-transform">
            <Zap size={24} className="text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className={cn(
              "text-xl font-bold tracking-tighter uppercase italic transition-colors",
              isLightText ? "text-white" : "text-ink group-hover:text-brand"
            )}>Ace Electrical</span>
            <span className={cn(
              "text-[10px] font-medium tracking-[0.2em] uppercase transition-opacity",
              isLightText ? "text-white/60" : "text-ink/60"
            )}>Industrial</span>
          </div>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'text-xs font-semibold uppercase tracking-wider transition-colors hover:text-brand',
                  isLightText 
                    ? (isActive ? 'text-brand' : 'text-white/80 hover:text-white') 
                    : (isActive ? 'text-brand underline underline-offset-8' : 'text-ink/70')
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden transition-colors",
            isLightText ? "text-white" : "text-ink"
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-0 left-0 w-full bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center gap-10 md:hidden z-[100] overflow-hidden"
          >
            <button
              className="absolute top-6 right-6 text-ink p-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            {navLinks.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <NavLink
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'text-4xl font-black uppercase tracking-tighter transition-all hover:scale-110 block',
                      isActive ? 'text-brand italic' : 'text-ink'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-10"
            >
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
