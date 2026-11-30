// src/components/sections/Hero.tsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText, ChevronDown, ExternalLink } from 'lucide-react';
import { profile } from '../../data/profile';

function RotatingTitle({ titles }: { titles: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = titles[currentIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting && displayedText === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setCurrentIndex(prev => (prev + 1) % titles.length);
      }, 150);
    } else {
      timeout = setTimeout(() => {
        setDisplayedText(prev =>
          isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
        );
      }, isDeleting ? 60 : 90);
    }
    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentIndex, titles]);

  return (
    <span className="text-gradient font-mono">
      {displayedText}
      <span className="inline-block w-0.5 h-6 ml-0.5 align-middle animate-pulse" style={{ background: '#38BDF8' }} />
    </span>
  );
}

function FloatingParticle({ delay = 0, size = 4, left = 50, top = 50 }: { delay?: number; size?: number; left?: number; top?: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ width: size, height: size, left: `${left}%`, top: `${top}%`, background: 'radial-gradient(circle, rgba(56,189,248,0.6), transparent)' }}
      animate={{ y: [0, -30, 0], opacity: [0.3, 0.8, 0.3], scale: [1, 1.5, 1] }}
      transition={{ duration: 4 + (delay % 3), delay, repeat: Infinity }}
    />
  );
}

export default function Hero({ onOpenResume }: { onOpenResume?: () => void }) {
  const [imgStage, setImgStage] = useState<'webp' | 'jpeg' | 'fallback'>('webp');
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
  };

  const particles = Array.from({ length: 15 }, (_, i) => ({ id: i, delay: i * 0.4, size: 2 + (i % 3) * 2, left: (i * 7) % 100, top: (i * 13) % 100 }));

  const fadeUp = { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: 'var(--color-bg)' }} aria-label="Hero section">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(56,189,248,0.07) 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <motion.div animate={{ x: [0, 50, 0], y: [0, -30, 0] }} transition={{ duration: 12, repeat: Infinity }} className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(56,189,248,0.08)' }} />
        <motion.div animate={{ x: [0, -40, 0], y: [0, 40, 0] }} transition={{ duration: 15, repeat: Infinity, delay: 3 }} className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full blur-3xl" style={{ background: 'rgba(139,92,246,0.08)' }} />
        {particles.map(p => <FloatingParticle key={p.id} delay={p.delay} size={p.size} left={p.left} top={p.top} />)}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[85vh]">
          {/* Text content */}
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            <motion.span {...fadeUp} transition={{ duration: 0.5, delay: 0.3 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium w-fit" style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.2)', color: '#38BDF8' }}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              👋 Hello, I'm
            </motion.span>

            <motion.h1 {...fadeUp} transition={{ duration: 0.5, delay: 0.4 }} className="text-5xl sm:text-6xl lg:text-7xl font-bold font-heading leading-tight" style={{ color: 'var(--color-text)' }}>
              {profile.name}
            </motion.h1>

            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.5 }} className="text-2xl sm:text-3xl lg:text-4xl font-semibold font-heading min-h-[1.4em]" aria-label={`Professional title: ${profile.rotatingTitles[0]}`}>
              <RotatingTitle titles={profile.rotatingTitles} />
            </motion.div>

            <motion.p {...fadeUp} transition={{ duration: 0.5, delay: 0.6 }} className="text-base md:text-lg leading-relaxed max-w-lg" style={{ color: 'var(--color-text-secondary)' }}>
              {profile.tagline}
            </motion.p>

            {/* Stats */}
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.7 }} className="flex flex-wrap gap-4">
              {profile.highlights.map(h => (
                <div key={h.label} className="flex flex-col items-center px-4 py-3 rounded-xl" style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', minWidth: '90px' }}>
                  <span className="text-xl font-bold font-mono" style={{ color: '#38BDF8' }}>{h.value}</span>
                  <span className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>{h.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.8 }} className="flex flex-wrap gap-3">
              <motion.a href="#projects" onClick={e => { e.preventDefault(); handleScrollTo('projects'); }} whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white" style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)', boxShadow: '0 4px 20px rgba(56,189,248,0.3)' }}>
                <ExternalLink size={16} /> Explore Projects
              </motion.a>
              <motion.button type="button" onClick={onOpenResume} whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium cursor-pointer" style={{ background: 'transparent', border: '1px solid rgba(56,189,248,0.4)', color: '#38BDF8' }}>
                <FileText size={16} /> Preview Resume
              </motion.button>
              <motion.a href="#contact" onClick={e => { e.preventDefault(); handleScrollTo('contact'); }} whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium" style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
                <Mail size={16} /> Contact Me
              </motion.a>
            </motion.div>

            {/* Social */}
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.9 }} className="flex items-center gap-4">
              <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Find me on:</span>
              {[
                { href: profile.contact.github, icon: Github, label: 'GitHub' },
                { href: profile.contact.linkedin, icon: Linkedin, label: 'LinkedIn' },
                { href: `mailto:${profile.contact.email}`, icon: Mail, label: 'Email' },
              ].map(social => (
                <motion.a key={social.label} href={social.href} target={social.href.startsWith('mailto') ? undefined : '_blank'} rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'} whileHover={{ scale: 1.15, y: -3 }} whileTap={{ scale: 0.9 }} className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200" style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }} aria-label={social.label}>
                  <social.icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Profile Photo */}
          <motion.div initial={{ opacity: 0, scale: 0.8, x: 50 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="flex justify-center items-center order-1 lg:order-2 relative">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} className="absolute w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full" style={{ background: 'conic-gradient(from 0deg, #38BDF8, #8B5CF6, transparent, #38BDF8)', opacity: 0.2 }} />
            <div className="absolute w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full" style={{ border: '1px solid rgba(56,189,248,0.2)' }} />

            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity }} className="relative z-10">
              <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden flex items-center justify-center" style={{ border: '3px solid rgba(56,189,248,0.4)', boxShadow: '0 0 50px rgba(56,189,248,0.3)', background: 'linear-gradient(135deg, rgba(56,189,248,0.12), rgba(139,92,246,0.12))' }}>
                {imgStage !== 'fallback' ? (
                  <img
                    src={imgStage === 'webp' ? '/images/profile/banti-joarder.webp' : '/images/profile/banti-joarder.jpeg'}
                    alt={profile.photo.alt}
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                    onError={() => setImgStage(prev => (prev === 'webp' ? 'jpeg' : 'fallback'))}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-4" aria-label={profile.photo.alt}>
                    <span className="text-5xl font-bold font-heading text-gradient">BJ</span>
                    <span className="text-xs mt-2 font-mono" style={{ color: 'var(--color-text-secondary)' }}>
                      {profile.name}
                    </span>
                  </div>
                )}
              </div>
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 1 }} className="absolute -bottom-2 -right-4 px-3 py-2 rounded-xl text-xs font-medium text-white shadow-lg" style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)' }}>
                🎓 B.Tech ECE
              </motion.div>
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }} className="absolute -top-2 -left-4 px-3 py-2 rounded-xl text-xs font-medium text-white shadow-lg" style={{ background: 'linear-gradient(135deg, #8B5CF6, #38BDF8)' }}>
                🤖 AI Developer
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="flex justify-center mt-4">
          <motion.button onClick={() => handleScrollTo('about')} animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="flex flex-col items-center gap-2 cursor-pointer" style={{ color: 'var(--color-text-muted)', background: 'none', border: 'none' }} aria-label="Scroll down">
            <span className="text-xs">Scroll Down</span>
            <ChevronDown size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
