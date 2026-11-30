// src/components/sections/Skills.tsx
import { useState, createElement } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiPython, SiJavascript, SiTypescript, SiC, SiGo,
  SiFastapi, SiPydantic, SiSqlalchemy, SiNodedotjs,
  SiReact, SiNextdotjs, SiTailwindcss, SiHtml5, SiCss,
  SiMysql, SiPostgresql, SiMongodb, SiSqlite,
  SiDocker, SiGit, SiGithub,
  SiLangchain, SiOpencv, SiApachegroovy, SiGooglegemini,
} from 'react-icons/si';
import { FaJava, FaBrain, FaDatabase, FaServer, FaCloud, FaAws } from 'react-icons/fa';
import { skills, skillCategories, type SkillCategory } from '../../data/skills';
import SectionHeading from '../common/SectionHeading';

// Verified icon map — all exports confirmed against react-icons@5.7.0
const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  'SiPython': SiPython,
  'FaJava': FaJava,
  'SiJavascript': SiJavascript,
  'SiTypescript': SiTypescript,
  'SiC': SiC,
  'SiGo': SiGo,
  'SiMysql': SiMysql,
  'SiFastapi': SiFastapi,
  'SiPydantic': SiPydantic,
  'SiSqlalchemy': SiSqlalchemy,
  'SiNodedotjs': SiNodedotjs,
  'SiReact': SiReact,
  'SiNextdotjs': SiNextdotjs,
  'SiTailwindcss': SiTailwindcss,
  'SiHtml5': SiHtml5,
  'SiCss3': SiCss,       // SiCss3 -> SiCss in v5
  'SiPostgresql': SiPostgresql,
  'SiMongodb': SiMongodb,
  'SiSqlite': SiSqlite,
  'SiOracle': FaDatabase,  // No SiOracle in v5 — use FaDatabase fallback
  'SiAmazonwebservices': FaAws, // No SiAmazonwebservices — use FaAws
  'SiDocker': SiDocker,
  'SiGit': SiGit,
  'SiGithub': SiGithub,
  'SiMatlab': FaDatabase, // No SiMatlab — use fallback
  'SiLangchain': SiLangchain,
  'SiOpencv': SiOpencv,
  'SiApachegroovy': SiApachegroovy,
  'SiGooglegemini': SiGooglegemini,
  // Custom fallbacks
  'SiBrain': FaBrain,
  'SiOcr': FaBrain,
  'SiVector': FaDatabase,
  'SiEmbed': FaDatabase,
  'SiApi': FaServer,
  'SiChromadb': FaDatabase,
  'SiGoogle': FaCloud,
};

function SkillIcon({ name, size }: { name: string; size: number }) {
  return createElement(iconMap[name] || FaBrain, { size });
}

function SkillCard({ skill }: { skill: (typeof skills)[0] }) {

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ y: -4, scale: 1.03 }}
      transition={{ duration: 0.3 }}
      className="relative p-4 rounded-xl flex flex-col items-center gap-3 cursor-default group"
      style={{
        background: 'var(--color-card)',
        border: '1px solid var(--color-border)',
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = `${skill.color}40`;
        el.style.boxShadow = `0 8px 30px ${skill.color}15`;
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = 'var(--color-border)';
        el.style.boxShadow = 'none';
      }}
    >
      {skill.level === 'learning' && (
        <span
          className="absolute top-2 right-2 text-[9px] font-medium px-1.5 py-0.5 rounded-full"
          style={{
            background: 'rgba(245,158,11,0.15)',
            color: '#F59E0B',
            border: '1px solid rgba(245,158,11,0.3)',
          }}
        >
          Learning
        </span>
      )}
      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ color: skill.color }}>
        <SkillIcon name={skill.icon} size={28} />
      </div>
      <span className="text-xs font-medium text-center leading-tight" style={{ color: 'var(--color-text-secondary)' }}>
        {skill.name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');

  const filtered = activeCategory === 'All'
    ? skills
    : skills.filter(s => s.category === activeCategory);

  const deduped = filtered.filter((skill, idx, self) =>
    idx === self.findIndex(s => s.name === skill.name && s.category === skill.category)
  );

  return (
    <section
      id="skills"
      className="section-padding"
      style={{ background: 'var(--color-bg)' }}
      aria-label="Technical Skills"
    >
      <div className="section-container">
        <SectionHeading
          title="Technical Skills"
          subtitle="Technologies, tools and frameworks I work with across AI, full-stack development, and cloud."
          tag="My Toolkit"
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10" role="group" aria-label="Filter skills by category">
          {skillCategories.map(cat => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: activeCategory === cat
                  ? 'linear-gradient(135deg, #38BDF8, #8B5CF6)'
                  : 'var(--color-card)',
                color: activeCategory === cat ? 'white' : 'var(--color-text-secondary)',
                border: activeCategory === cat ? 'none' : '1px solid var(--color-border)',
                boxShadow: activeCategory === cat ? '0 4px 15px rgba(56,189,248,0.3)' : 'none',
              }}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <p className="text-center text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
          Showing {deduped.length} {activeCategory === 'All' ? 'technologies' : activeCategory + ' skills'}
        </p>

        <motion.div layout className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-8 gap-3">
          <AnimatePresence mode="popLayout">
            {deduped.map(skill => (
              <SkillCard key={`${skill.name}-${skill.category}`} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="flex justify-center gap-6 mt-8">
          {[
            { label: 'Proficient', color: '#10B981' },
            { label: 'Familiar', color: '#38BDF8' },
            { label: 'Learning', color: '#F59E0B' },
          ].map(l => (
            <div key={l.label} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />
              <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
