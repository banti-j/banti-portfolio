// src/components/sections/About.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Brain, Database, Cloud, GraduationCap, Layers } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { profile } from '../../data/profile';

const interests = [
  {
    icon: Brain,
    title: 'AI & LLM Applications',
    desc: 'RAG systems, OCR pipelines, and LLM-based document processing tools.',
    color: '#38BDF8',
  },
  {
    icon: Code2,
    title: 'Full-Stack Development',
    desc: 'Python + FastAPI backends with React / Next.js frontends.',
    color: '#8B5CF6',
  },
  {
    icon: Database,
    title: 'Vector & Database Systems',
    desc: 'ChromaDB for vector search, SQL databases, and persistent storage.',
    color: '#06B6D4',
  },
  {
    icon: Cloud,
    title: 'Oracle Fusion Cloud',
    desc: 'SCM, OCI, and enterprise cloud application development.',
    color: '#F80000',
  },
  {
    icon: GraduationCap,
    title: 'Electronics & Signal Processing',
    desc: 'ECE background with expertise in digital image processing and watermarking.',
    color: '#10B981',
  },
  {
    icon: Layers,
    title: 'System Architecture',
    desc: 'Designing scalable APIs, microservices, and pipeline architectures.',
    color: '#F59E0B',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
  const [imgStage, setImgStage] = useState<'webp' | 'jpeg' | 'fallback'>('webp');
  return (
    <section
      id="about"
      className="section-padding"
      style={{ background: 'var(--color-bg-secondary)' }}
      aria-label="About Banti Joarder"
    >
      <div className="section-container">
        <SectionHeading
          title="About Me"
          subtitle="Building AI-powered applications and exploring the intersection of technology and practical problem-solving."
          tag="Who I Am"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div
              className="p-6 rounded-2xl"
              style={{
                background: 'var(--color-card)',
                border: '1px solid var(--color-border)',
              }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden"
                  style={{ border: '2px solid rgba(56,189,248,0.3)', background: 'rgba(56,189,248,0.08)' }}
                >
                  {imgStage !== 'fallback' ? (
                    <img
                      src={imgStage === 'webp' ? '/images/profile/banti-joarder.webp' : '/images/profile/banti-joarder.jpeg'}
                      alt={profile.photo.alt}
                      className="w-full h-full object-cover object-top"
                      onError={() => setImgStage(prev => (prev === 'webp' ? 'jpeg' : 'fallback'))}
                    />
                  ) : (
                    <span className="font-heading font-bold text-sm text-gradient">BJ</span>
                  )}
                </div>
                <div>
                  <p className="font-semibold font-heading" style={{ color: 'var(--color-text)' }}>
                    {profile.name}
                  </p>
                  <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    {profile.headline}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                <p>
                  I'm an <strong style={{ color: 'var(--color-text)' }}>Electronics & Communication Engineering</strong> graduate from RCC Institute of Information Technology, Kolkata (CGPA: 8.29), with a focused passion for building AI-powered applications.
                </p>
                <p>
                  My hands-on project experience includes <strong style={{ color: '#38BDF8' }}>Retrieval-Augmented Generation (RAG) systems</strong>, OCR + LLM document-processing pipelines, and responsive full-stack applications using <strong style={{ color: 'var(--color-text)' }}>Python, FastAPI, React and Next.js</strong>.
                </p>
                <p>
                  I hold <strong style={{ color: '#F80000' }}>Oracle Cloud Infrastructure</strong> and <strong style={{ color: '#F80000' }}>Oracle Fusion Cloud SCM</strong> certifications, demonstrating enterprise-level cloud expertise alongside my AI and development skills.
                </p>
                <p>
                  I'm a <strong style={{ color: 'var(--color-text)' }}>quick learner, collaborative team player</strong>, and enthusiastic about applying technology to solve real-world problems and continuously expanding my engineering capabilities.
                </p>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-4">
              {profile.highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="p-4 rounded-xl text-center"
                  style={{
                    background: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <span
                    className="block text-2xl font-bold font-mono"
                    style={{ color: '#38BDF8' }}
                  >
                    {h.value}
                  </span>
                  <span className="text-xs mt-1 block" style={{ color: 'var(--color-text-secondary)' }}>
                    {h.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Interest cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {interests.map(interest => (
              <motion.div
                key={interest.title}
                variants={cardVariants}
                whileHover={{ y: -4, boxShadow: `0 8px 30px ${interest.color}20` }}
                className="p-5 rounded-xl transition-all duration-300 cursor-default"
                style={{
                  background: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                  style={{
                    background: `${interest.color}15`,
                    border: `1px solid ${interest.color}30`,
                  }}
                >
                  <interest.icon size={20} style={{ color: interest.color }} />
                </div>
                <h3
                  className="font-semibold text-sm font-heading mb-1.5"
                  style={{ color: 'var(--color-text)' }}
                >
                  {interest.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {interest.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
