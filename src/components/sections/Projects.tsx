// src/components/sections/Projects.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Star, Code2, Brain, Layers, BookOpen, Globe, ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { projects, projectCategories, type ProjectCategory } from '../../data/projects';

function CategoryIcon({ cat, color }: { cat: string; color: string }) {
  switch (cat) {
    case 'AI & Generative AI': return <Brain size={20} style={{ color }} />;
    case 'Full-Stack': return <Layers size={20} style={{ color }} />;
    case 'Java': return <Code2 size={20} style={{ color }} />;
    case 'Web Development': return <Globe size={20} style={{ color }} />;
    case 'Academic Research': return <BookOpen size={20} style={{ color }} />;
    default: return <Star size={20} style={{ color }} />;
  }
}

function TechBadge({ tech }: { tech: string }) {
  return (
    <span
      className="px-2 py-0.5 rounded-md text-[10px] font-medium"
      style={{
        background: 'rgba(56,189,248,0.08)',
        border: '1px solid rgba(56,189,248,0.15)',
        color: 'var(--color-text-secondary)',
      }}
    >
      {tech}
    </span>
  );
}

function ProjectCard({ project, featured = false, index = 0 }: { project: typeof projects[0]; featured?: boolean; index?: number }) {
  const categoryColors: Record<string, string> = {
    'AI & Generative AI': '#38BDF8',
    'Full-Stack': '#0EA5E9',
    'Java': '#ED8B00',
    'Web Development': '#10B981',
    'Academic Research': '#F59E0B',
  };

  const primaryCat = project.category[0];
  const color = categoryColors[primaryCat] || '#38BDF8';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className={`relative p-6 rounded-2xl flex flex-col gap-4 h-full overflow-hidden ${featured ? 'md:col-span-1' : ''}`}
      style={{
        background: 'var(--color-card)',
        border: '1px solid var(--color-border)',
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = `${color}60`;
        (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 36px rgba(0,0,0,0.22)`;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      {/* Crisp top accent rule on featured cards */}
      {featured && (
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{ background: color }}
        />
      )}

      {/* Featured badge / index */}
      {project.featured && (
        <span
          className="absolute top-5 right-5 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium"
          style={{
            background: `${color}15`,
            border: `1px solid ${color}35`,
            color,
          }}
        >
          0{index + 1} · FEATURED
        </span>
      )}

      {/* Top: Icon + category */}
      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}15`, border: `1px solid ${color}30` }}
        >
          <CategoryIcon cat={primaryCat} color={color} />
        </div>
        <div className="flex flex-wrap gap-1 pt-1">
          {project.category.map(cat => (
            <span
              key={cat}
              className="text-[10px] font-medium px-2 py-0.5 rounded-full"
              style={{
                background: `${categoryColors[cat] || '#38BDF8'}15`,
                color: categoryColors[cat] || '#38BDF8',
                border: `1px solid ${categoryColors[cat] || '#38BDF8'}30`,
              }}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      {/* Title */}
      <div>
        <h3
          className="font-bold text-base font-heading leading-snug mb-2"
          style={{ color: 'var(--color-text)' }}
        >
          {project.title}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {project.shortDescription}
        </p>
      </div>

      {/* Features (featured only) */}
      {project.featured && project.features && (
        <ul className="flex flex-col gap-1.5">
          {project.features.slice(0, 4).map(f => (
            <li
              key={f}
              className="flex items-start gap-2 text-xs"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <span style={{ color }}>✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.tech.slice(0, 6).map(t => (
          <TechBadge key={t} tech={t} />
        ))}
        {project.tech.length > 6 && (
          <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
            +{project.tech.length - 6} more
          </span>
        )}
      </div>

      {/* Highlights for featured projects */}
      {project.featured && project.highlights && (
        <div className="flex flex-col gap-1">
          {project.highlights.map(h => (
            <div
              key={h}
              className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg"
              style={{
                background: `${color}08`,
                border: `1px solid ${color}15`,
              }}
            >
              <span style={{ color }}>→</span>
              <span style={{ color: 'var(--color-text-secondary)' }}>{h}</span>
            </div>
          ))}
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-2 pt-1">
        <Link
          to={`/projects/${project.id}`}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white transition-all duration-200 flex-1 justify-center hover:opacity-90"
          style={{
            background: 'var(--color-accent)',
          }}
          aria-label={`View details for ${project.title}`}
        >
          <span>Case Study</span>
          <ArrowRight size={13} />
        </Link>
        {project.github && (
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 justify-center"
            style={{
              background: 'var(--color-bg-secondary)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)',
            }}
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={13} />
            GitHub
          </motion.a>
        )}
        {project.liveDemo && (
          <motion.a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-white transition-all duration-200 justify-center"
            style={{
              background: `linear-gradient(135deg, ${color}, ${color}80)`,
            }}
            aria-label={`View ${project.title} live demo`}
          >
            <ExternalLink size={13} />
            Live Demo
          </motion.a>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Projects');

  const filtered = activeCategory === 'All Projects'
    ? projects
    : projects.filter(p => p.category.includes(activeCategory as Exclude<ProjectCategory, 'All Projects'>));

  const featured = filtered.filter(p => p.featured);
  const additional = filtered.filter(p => !p.featured);

  return (
    <section
      id="projects"
      className="section-padding"
      style={{ background: 'var(--color-bg)' }}
      aria-label="Projects"
    >
      <div className="section-container">
        <SectionHeading
          title="My Projects"
          subtitle="AI-powered applications, full-stack systems, and academic research — built with real-world tools and verified technology stacks."
          tag="What I've Built"
        />

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" role="group" aria-label="Filter projects by category">
          {projectCategories.map(cat => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: activeCategory === cat
                  ? 'var(--color-accent)'
                  : 'var(--color-card)',
                color: activeCategory === cat ? 'white' : 'var(--color-text-secondary)',
                border: activeCategory === cat ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              }}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Featured projects */}
        <AnimatePresence mode="popLayout">
          {featured.length > 0 && (
            <motion.div layout className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <Star size={16} style={{ color: '#38BDF8' }} className="fill-current" />
                <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: '#38BDF8' }}>
                  Featured Projects
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {featured.map((project, idx) => (
                  <ProjectCard key={project.id} project={project} featured index={idx} />
                ))}
              </div>
            </motion.div>
          )}

          {/* Additional projects */}
          {additional.length > 0 && (
            <motion.div layout>
              <div className="flex items-center gap-3 mb-6">
                <Code2 size={16} style={{ color: 'var(--color-text-secondary)' }} />
                <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>
                  More Projects
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {additional.map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </motion.div>
          )}

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <p style={{ color: 'var(--color-text-secondary)' }}>
                No projects found for this category.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* GitHub link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="https://github.com/banti-j"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200"
            style={{
              background: 'var(--color-card)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)',
            }}
          >
            <Github size={18} />
            View all repositories on GitHub
            <ExternalLink size={14} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
