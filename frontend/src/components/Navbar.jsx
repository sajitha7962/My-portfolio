import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      if (location.pathname !== '/') return;
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0612]/85 backdrop-blur-xl border-b border-[#493451]/80 shadow-[0_10px_30px_rgba(10,6,18,0.65)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        className="section-container h-[76px] flex items-center justify-between"
        aria-label="Primary Navigation"
      >
        {/* Brand Logo with Hover Interaction */}
        <motion.button
          type="button"
          onClick={() => handleNavClick('home')}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group flex items-center gap-2.5 text-left cursor-pointer focus:outline-none"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-plum-rose p-[1.5px] shadow-[0_0_18px_rgba(219,39,119,0.28)] group-hover:shadow-[0_0_26px_rgba(219,39,119,0.5)] transition-shadow">
            <span className="w-full h-full rounded-[10px] bg-[#0A0612] flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4 text-[#DB2777] group-hover:rotate-12 transition-transform" />
            </span>
          </span>
          <span className="font-mono font-bold text-base sm:text-lg tracking-wider text-white">
            SAJITHA<span className="text-[#DB2777]">.M</span>
          </span>
        </motion.button>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#C4B5FD] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-btn shadow-[0_0_12px_rgba(219,39,119,0.8)]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2.5 rounded-xl bg-[#25102F]/80 border border-[#493451] text-white hover:border-[#DB2777] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#190D24]/95 backdrop-blur-xl border-b border-[#493451]"
          >
            <ul className="section-container py-4 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === '/' && activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-btn text-white shadow-[0_4px_18px_rgba(219,39,119,0.3)]'
                          : 'text-[#C4B5FD] hover:bg-[#25102F] hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
