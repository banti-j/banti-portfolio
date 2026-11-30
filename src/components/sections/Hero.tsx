// src/components/sections/Hero.tsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText, ArrowRight, ArrowDown } from 'lucide-react';
import { profile } from '../../data/profile';

function RotatingTitle({ titles }: { titles: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = titles[currentIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting && displayedText === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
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
      }, isDeleting ? 45 : 75);
    }
    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentIndex, titles]);

  return (
    <span className="font-mono" style={{ color: 'var(--color-accent)' }}>
      {displayedText}
      <span
        className="inline-block w-[2px] h-5 ml-1 align-middle animate-pulse"
        style={{ background: 'var(--color-accent)' }}
      />
    </span>
  );
}

export default function Hero({ onOpenResume }: { onOpenResume?: () => void }) {
  const [imgStage, setImgStage] = useState<'webp' | 'jpeg' | 'fallback'>('webp');

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center border-b pt-20 pb-14"
      style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
      aria-label="Hero section"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="section-container w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-7 flex flex-col gap-6 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <span
                className="px-2.5 py-1 rounded-md border"
                style={{
                  background: 'var(--color-bg-secondary)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-accent)',
                }}
              >
                {profile.title}
              </span>
              <span>·</span>
              <span>Python / FastAPI / React / Oracle SCM</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-4xl sm:text-6xl lg:text-[4.25rem] font-bold font-heading tracking-tight leading-[1.05]"
              style={{ color: 'var(--color-text)' }}
            >
              {profile.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="text-xl sm:text-2xl font-medium min-h-[1.5em]"
              aria-label={`Focus area: ${profile.rotatingTitles[0]}`}
            >
              <RotatingTitle titles={profile.rotatingTitles} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="text-base sm:text-lg leading-relaxed max-w-xl"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {profile.tagline}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                onClick={e => { e.preventDefault(); handleScrollTo('projects'); }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                style={{ background: 'var(--color-accent)' }}
              >
                Explore Projects
                <ArrowRight size={16} />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border transition-colors duration-200 cursor-pointer hover:border-sky-400"
                style={{
                  background: 'var(--color-card)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                <FileText size={16} />
                Preview Resume
              </button>

              <a
                href="#contact"
                onClick={e => { e.preventDefault(); handleScrollTo('contact'); }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border transition-colors duration-200 hover:border-sky-400"
                style={{
                  background: 'transparent',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                <Mail size={16} />
                Contact
              </a>
            </motion.div>

            {/* Fact Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 mt-2 border-t"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {profile.highlights.map(h => (
                <div key={h.label}>
                  <span className="block text-xl sm:text-2xl font-bold font-mono" style={{ color: 'var(--color-text)' }}>
                    {h.value}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {h.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              {[
                { href: profile.contact.github, icon: Github, label: 'GitHub' },
                { href: profile.contact.linkedin, icon: Linkedin, label: 'LinkedIn' },
                { href: `mailto:${profile.contact.email}`, icon: Mail, label: 'Email' },
              ].map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors duration-200 hover:border-sky-400"
                  style={{
                    background: 'var(--color-card)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-secondary)',
                  }}
                  aria-label={social.label}
                >
                  <social.icon size={14} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Editorial Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div
              className="w-full max-w-[340px] sm:max-w-[370px] rounded-2xl overflow-hidden border shadow-xl"
              style={{
                background: 'var(--color-card)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="aspect-square w-full overflow-hidden relative" style={{ background: 'var(--color-bg-secondary)' }}>
                {imgStage !== 'fallback' ? (
                  <img
                    src={imgStage === 'webp' ? '/images/profile/banti-joarder.webp' : '/images/profile/banti-joarder.jpeg'}
                    alt={profile.photo.alt}
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                    onError={() => setImgStage(prev => (prev === 'webp' ? 'jpeg' : 'fallback'))}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6" aria-label={profile.photo.alt}>
                    <span className="text-5xl font-bold font-heading" style={{ color: 'var(--color-accent)' }}>BJ</span>
                    <span className="text-xs mt-2 font-mono" style={{ color: 'var(--color-text-secondary)' }}>{profile.name}</span>
                  </div>
                )}
              </div>

              <div
                className="px-4 py-3 border-t flex items-center justify-between font-mono text-xs"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
              >
                <span>B.Tech ECE · 8.29 CGPA</span>
                <span style={{ color: 'var(--color-accent)' }}>@banti-j</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Minimal scroll cue */}
        <div className="hidden md:flex justify-start mt-10">
          <button
            type="button"
            onClick={() => handleScrollTo('about')}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider cursor-pointer transition-colors hover:text-sky-400"
            style={{ color: 'var(--color-text-muted)' }}
            aria-label="Scroll to About section"
          >
            <ArrowDown size={14} />
            <span>Scroll to explore</span>
          </button>
        </div>
      </div>
    </section>
  );
}
