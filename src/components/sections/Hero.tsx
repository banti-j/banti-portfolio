// src/components/sections/Hero.tsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText, ArrowRight, ArrowDown, Sparkles } from 'lucide-react';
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
  const [imgStage, setImgStage] = useState<'webp' | 'png' | 'fallback'>('webp');

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center border-b pt-20 pb-12 overflow-hidden"
      style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
      aria-label="Hero section"
    >
      {/* Subtle architectural grid + ambient radial glow */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div
        className="absolute top-1/4 right-1/6 w-[520px] h-[520px] rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--color-accent), transparent 70%)' }}
      />

      <div className="section-container w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-7 flex flex-col gap-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em]"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-medium"
                style={{
                  background: 'var(--color-bg-secondary)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-accent)',
                }}
              >
                <Sparkles size={12} />
                {profile.title}
              </span>
              <span>·</span>
              <span>AI / Full-Stack / Oracle SCM</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-4xl sm:text-6xl lg:text-[4.5rem] font-bold font-heading tracking-tight leading-[1.03]"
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
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: 'var(--color-accent)' }}
              >
                Explore Projects
                <ArrowRight size={16} />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
                style={{
                  background: 'var(--color-card)',
                  borderColor: 'var(--color-accent)',
                  color: 'var(--color-accent)',
                }}
              >
                <FileText size={16} />
                Preview Resume
              </button>

              <a
                href="#contact"
                onClick={e => { e.preventDefault(); handleScrollTo('contact'); }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border transition-all duration-200 hover:-translate-y-0.5"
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
                  <span className="block text-2xl sm:text-[1.65rem] font-bold font-mono" style={{ color: 'var(--color-text)' }}>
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
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-all duration-200 hover:-translate-y-0.5"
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

          {/* Right: Studio Transparent Portrait Stage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] flex flex-col items-center">
              {/* Studio backdrop disc behind transparent cutout */}
              <div
                className="absolute bottom-8 w-72 h-72 sm:w-80 sm:h-80 rounded-full border pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 35%, rgba(56,189,248,0.18), rgba(56,189,248,0.03) 65%, transparent 100%)',
                  borderColor: 'var(--color-border)',
                }}
              />

              {/* Transparent Cutout Portrait */}
              <div className="relative z-10 w-full aspect-square flex items-end justify-center overflow-hidden">
                {imgStage !== 'fallback' ? (
                  <img
                    src={imgStage === 'webp' ? '/images/profile/banti-joarder.webp' : '/images/profile/banti-joarder.png'}
                    alt={profile.photo.alt}
                    className="w-full h-full object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)]"
                    loading="eager"
                    onError={() => setImgStage(prev => (prev === 'webp' ? 'png' : 'fallback'))}
                  />
                ) : (
                  <div className="w-64 h-64 rounded-full border flex flex-col items-center justify-center p-6 mb-6" style={{ borderColor: 'var(--color-border)', background: 'var(--color-card)' }} aria-label={profile.photo.alt}>
                    <span className="text-5xl font-bold font-heading" style={{ color: 'var(--color-accent)' }}>BJ</span>
                    <span className="text-xs mt-2 font-mono" style={{ color: 'var(--color-text-secondary)' }}>{profile.name}</span>
                  </div>
                )}

                {/* Subtle bottom fade so cutout blends seamlessly */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-14 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, var(--color-bg), transparent)',
                  }}
                />
              </div>

              {/* Grounded Studio Caption Bar */}
              <div
                className="relative z-20 -mt-2 w-full px-4 py-3 rounded-xl border flex items-center justify-between font-mono text-xs shadow-md"
                style={{
                  background: 'var(--color-card)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  B.Tech ECE · 8.29 CGPA
                </span>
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
