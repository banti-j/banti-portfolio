// src/components/layout/Footer.tsx
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';
import { profile } from '../../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t pt-12 pb-6"
      style={{
        backgroundColor: 'var(--color-bg-secondary)',
        borderColor: 'var(--color-border)',
      }}
      role="contentinfo"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(56,189,248,0.08), transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-lg font-heading"
                style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)' }}
              >
                BJ
              </div>
              <div>
                <p className="font-heading font-semibold" style={{ color: 'var(--color-text)' }}>
                  {profile.name}
                </p>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  {profile.headline}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              {profile.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: 'var(--color-text)' }}>
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                { label: 'About', href: '#about' },
                { label: 'Skills', href: '#skills' },
                { label: 'Projects', href: '#projects' },
                { label: 'Experience', href: '#experience' },
                { label: 'Certifications', href: '#certifications' },
                { label: 'Contact', href: '#contact' },
              ].map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-200 hover:text-sky-400"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: 'var(--color-text)' }}>
              Connect
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${profile.contact.email}`}
                className="flex items-center gap-3 text-sm transition-colors duration-200 hover:text-sky-400"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <Mail size={16} />
                {profile.contact.email}
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm transition-colors duration-200 hover:text-sky-400"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <Github size={16} />
                github.com/{profile.contact.githubUsername}
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm transition-colors duration-200 hover:text-sky-400"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <Linkedin size={16} />
                LinkedIn Profile
              </a>
            </div>

            {/* Social icons */}
            <div className="flex gap-3 mt-5">
              {[
                { href: profile.contact.github, icon: Github, label: 'GitHub' },
                { href: profile.contact.linkedin, icon: Linkedin, label: 'LinkedIn' },
                { href: `mailto:${profile.contact.email}`, icon: Mail, label: 'Email' },
              ].map(social => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={{
                    background: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-secondary)',
                  }}
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <p className="text-sm flex items-center gap-1.5" style={{ color: 'var(--color-text-muted)' }}>
            © {year} {profile.name}. Made with
            <Heart size={14} className="text-red-400 fill-red-400" />
            using React & Tailwind CSS
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-sm transition-all duration-200 hover:text-sky-400"
            style={{ color: 'var(--color-text-secondary)' }}
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
            Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
