// src/pages/ProjectDetails.tsx
import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink, CheckCircle2, Layers, Cpu, Sparkles, ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (project) {
      document.title = `${project.title} | Banti Joarder`;
    } else {
      document.title = 'Project Not Found | Banti Joarder';
    }
    return () => {
      document.title = 'Banti Joarder | AI & Full-Stack Developer';
    };
  }, [project]);

  if (!project) {
    return (
      <main className="min-h-screen pt-28 pb-20 px-4 flex flex-col items-center justify-center text-center" style={{ background: 'var(--color-bg)' }}>
        <h1 className="text-3xl font-bold font-heading mb-4" style={{ color: 'var(--color-text)' }}>
          Project Not Found
        </h1>
        <p className="text-sm mb-6" style={{ color: 'var(--color-text-secondary)' }}>
          The requested project case study could not be found.
        </p>
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white"
          style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)' }}
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>
      </main>
    );
  }

  return (
    <main id="main-content" className="min-h-screen pt-24 pb-20" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <button
          onClick={() => navigate('/#projects')}
          className="inline-flex items-center gap-2 text-sm font-medium mb-8 transition-colors hover:text-sky-400"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <ArrowLeft size={16} />
          Back to Projects
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <div className="flex flex-wrap gap-2 mb-4">
            {project.category.map(cat => (
              <span
                key={cat}
                className="text-xs font-medium px-3 py-1 rounded-full"
                style={{
                  background: 'rgba(56,189,248,0.1)',
                  border: '1px solid rgba(56,189,248,0.25)',
                  color: '#38BDF8',
                }}
              >
                {cat}
              </span>
            ))}
            <span
              className="text-xs font-medium px-3 py-1 rounded-full uppercase"
              style={{
                background: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              {project.status}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4" style={{ color: 'var(--color-text)' }}>
            {project.title}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed mb-6" style={{ color: 'var(--color-text-secondary)' }}>
            {project.fullDescription}
          </p>

          <div className="flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white"
                style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)' }}
              >
                <Github size={16} />
                View Source on GitHub
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium"
                style={{
                  background: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        </motion.div>

        {/* Architecture Flow Diagram */}
        {project.architecture && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="p-6 rounded-2xl mb-8"
            style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
            aria-label="System Architecture"
          >
            <div className="flex items-center gap-2 mb-3">
              <Layers size={18} style={{ color: '#38BDF8' }} />
              <h2 className="font-heading font-semibold text-lg" style={{ color: 'var(--color-text)' }}>
                System Architecture &amp; Workflow
              </h2>
            </div>
            <p className="text-sm mb-5" style={{ color: 'var(--color-text-secondary)' }}>
              {project.architecture.description}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {project.architecture.steps.map((step, idx) => (
                <div key={step} className="flex items-center gap-2">
                  <div
                    className="px-3 py-2 rounded-xl text-xs font-medium"
                    style={{
                      background: 'var(--color-bg-secondary)',
                      border: '1px solid rgba(56,189,248,0.25)',
                      color: 'var(--color-text)',
                    }}
                  >
                    <span className="font-mono mr-1.5" style={{ color: '#38BDF8' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {step}
                  </div>
                  {idx < project.architecture!.steps.length - 1 && (
                    <ArrowRight size={14} style={{ color: '#38BDF8' }} className="hidden sm:block" />
                  )}
                </div>
              ))}
            </div>
          </motion.section>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Features */}
          <section
            className="p-6 rounded-2xl"
            style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
            aria-label="Key Features"
          >
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 size={18} style={{ color: '#10B981' }} />
              <h2 className="font-heading font-semibold text-lg" style={{ color: 'var(--color-text)' }}>
                Verified Features
              </h2>
            </div>
            <ul className="flex flex-col gap-2.5">
              {project.features.map(f => (
                <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  <span style={{ color: '#10B981' }}>•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack & Highlights */}
          <div className="flex flex-col gap-6">
            <section
              className="p-6 rounded-2xl"
              style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
              aria-label="Technology Stack"
            >
              <div className="flex items-center gap-2 mb-4">
                <Cpu size={18} style={{ color: '#8B5CF6' }} />
                <h2 className="font-heading font-semibold text-lg" style={{ color: 'var(--color-text)' }}>
                  Technology Stack
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium"
                    style={{
                      background: 'rgba(139,92,246,0.1)',
                      border: '1px solid rgba(139,92,246,0.25)',
                      color: 'var(--color-text)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </section>

            {project.highlights && project.highlights.length > 0 && (
              <section
                className="p-6 rounded-2xl"
                style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
                aria-label="Key Highlights"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles size={18} style={{ color: '#38BDF8' }} />
                  <h2 className="font-heading font-semibold text-lg" style={{ color: 'var(--color-text)' }}>
                    Key Highlights
                  </h2>
                </div>
                <ul className="flex flex-col gap-2">
                  {project.highlights.map(h => (
                    <li key={h} className="text-sm flex items-start gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                      <span style={{ color: '#38BDF8' }}>→</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
