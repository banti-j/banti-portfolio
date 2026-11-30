// src/components/layout/Navbar.tsx
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X, FileText } from 'lucide-react';
import type { Theme } from '../../types';
import { useActiveSection } from '../../hooks/useActiveSection';

const navItems = [
  { label: 'Home', href: '#home', section: 'home' },
  { label: 'About', href: '#about', section: 'about' },
  { label: 'Skills', href: '#skills', section: 'skills' },
  { label: 'Experience', href: '#experience', section: 'experience' },
  { label: 'Projects', href: '#projects', section: 'projects' },
  { label: 'Education', href: '#education', section: 'education' },
  { label: 'Certifications', href: '#certifications', section: 'certifications' },
  { label: 'GitHub', href: '#github', section: 'github' },
  { label: 'Contact', href: '#contact', section: 'contact' },
];

const sectionIds = navItems.map(n => n.section);

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenResume?: () => void;
}

export default function Navbar({ theme, onToggleTheme, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const offset = 72; // navbar height
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent-primary focus:text-white focus:rounded-lg"
      >
        Skip to main content
      </a>

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-xl border-b shadow-lg'
            : 'bg-transparent'
        }`}
        style={{
          backgroundColor: scrolled
            ? theme === 'dark' ? 'rgba(8,11,20,0.90)' : 'rgba(248,250,252,0.90)'
            : 'transparent',
          borderColor: scrolled
            ? theme === 'dark' ? 'rgba(30,41,59,0.8)' : 'rgba(226,232,240,0.8)'
            : 'transparent',
        }}
        role="banner"
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-18"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={e => { e.preventDefault(); handleNavClick('#home'); }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 group"
            aria-label="Banti Joarder — Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-accent flex items-center justify-center font-bold text-white text-lg font-heading shadow-glow-sm group-hover:shadow-glow-md transition-all duration-300">
              BJ
            </div>
            <span className="font-heading font-semibold text-lg hidden sm:block" style={{ color: 'var(--color-text)' }}>
              Banti Joarder
            </span>
          </motion.a>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1" role="list">
            {navItems.map(item => (
              <li key={item.section}>
                <a
                  href={item.href}
                  onClick={e => { e.preventDefault(); handleNavClick(item.href); }}
                  className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeSection === item.section
                      ? 'text-accent-primary'
                      : 'hover:text-accent-primary'
                  }`}
                  style={{
                    color: activeSection === item.section ? '#38BDF8' : 'var(--color-text-secondary)',
                  }}
                  aria-current={activeSection === item.section ? 'page' : undefined}
                >
                  {item.label}
                  {activeSection === item.section && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
                      style={{ background: 'linear-gradient(90deg, #38BDF8, #8B5CF6)' }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onToggleTheme}
              className="p-2 rounded-lg transition-colors duration-200"
              style={{
                background: theme === 'dark' ? 'rgba(30,41,59,0.6)' : 'rgba(226,232,240,0.6)',
                color: 'var(--color-text-secondary)',
              }}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button>

            {/* Resume preview/download */}
            <motion.button
              type="button"
              onClick={onOpenResume}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)',
                color: 'white',
                boxShadow: '0 2px 12px rgba(56,189,248,0.3)',
              }}
              aria-label="Preview or Download Resume"
            >
              <FileText size={15} />
              <span>Resume</span>
            </motion.button>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg"
              style={{
                background: theme === 'dark' ? 'rgba(30,41,59,0.6)' : 'rgba(226,232,240,0.6)',
                color: 'var(--color-text)',
              }}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden border-t"
              style={{
                backgroundColor: theme === 'dark' ? 'rgba(8,11,20,0.97)' : 'rgba(248,250,252,0.97)',
                borderColor: theme === 'dark' ? '#1E293B' : '#E2E8F0',
                backdropFilter: 'blur(20px)',
              }}
            >
              <ul className="px-4 py-4 flex flex-col gap-1" role="list">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.section}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <a
                      href={item.href}
                      onClick={e => { e.preventDefault(); handleNavClick(item.href); }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                        activeSection === item.section ? 'text-white' : ''
                      }`}
                      style={{
                        background: activeSection === item.section
                          ? 'linear-gradient(135deg, rgba(56,189,248,0.2), rgba(139,92,246,0.2))'
                          : 'transparent',
                        color: activeSection === item.section ? '#38BDF8' : 'var(--color-text-secondary)',
                        borderLeft: activeSection === item.section ? '2px solid #38BDF8' : '2px solid transparent',
                      }}
                      aria-current={activeSection === item.section ? 'page' : undefined}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
                <li className="pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenResume?.();
                    }}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-medium text-white cursor-pointer"
                    style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)' }}
                  >
                    <FileText size={15} />
                    Resume
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
