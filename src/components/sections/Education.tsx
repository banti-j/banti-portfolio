// src/components/sections/Education.tsx
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { educationItems } from '../../data/education';

export default function Education() {
  return (
    <section
      id="education"
      className="section-padding"
      style={{ background: 'var(--color-bg)' }}
      aria-label="Education"
    >
      <div className="section-container">
        <SectionHeading
          title="Education"
          subtitle="Academic background in Electronics & Communication Engineering with a focus on AI and software development."
          tag="Academic Journey"
        />

        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          {educationItems.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl transition-all duration-300"
              style={{
                background: 'var(--color-card)',
                border: `1px solid ${edu.level === 'undergraduate' ? 'rgba(56,189,248,0.3)' : 'var(--color-border)'}`,
                boxShadow: edu.level === 'undergraduate' ? '0 4px 20px rgba(56,189,248,0.08)' : 'none',
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: edu.level === 'undergraduate'
                      ? 'linear-gradient(135deg, rgba(56,189,248,0.2), rgba(139,92,246,0.2))'
                      : 'rgba(56,189,248,0.08)',
                    border: `1px solid ${edu.level === 'undergraduate' ? 'rgba(56,189,248,0.3)' : 'rgba(56,189,248,0.15)'}`,
                  }}
                >
                  <GraduationCap
                    size={22}
                    style={{ color: edu.level === 'undergraduate' ? '#38BDF8' : 'var(--color-text-secondary)' }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      {edu.level === 'undergraduate' && (
                        <span
                          className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full mb-2"
                          style={{
                            background: 'rgba(56,189,248,0.1)',
                            border: '1px solid rgba(56,189,248,0.3)',
                            color: '#38BDF8',
                          }}
                        >
                          <Award size={9} />
                          Primary Qualification
                        </span>
                      )}
                      <h3
                        className="font-bold font-heading"
                        style={{
                          color: 'var(--color-text)',
                          fontSize: edu.level === 'undergraduate' ? '1.1rem' : '1rem',
                        }}
                      >
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium mt-0.5" style={{ color: '#38BDF8' }}>
                        {edu.field}
                      </p>
                    </div>

                    {/* Result badge */}
                    <div
                      className="flex-shrink-0 px-4 py-2 rounded-xl text-center"
                      style={{
                        background: edu.level === 'undergraduate'
                          ? 'linear-gradient(135deg, rgba(56,189,248,0.1), rgba(139,92,246,0.1))'
                          : 'var(--color-bg-secondary)',
                        border: '1px solid var(--color-border)',
                      }}
                    >
                      <span
                        className="block text-lg font-bold font-mono"
                        style={{ color: edu.level === 'undergraduate' ? '#38BDF8' : 'var(--color-text)' }}
                      >
                        {edu.result}{edu.resultType === 'cgpa' ? '' : '%'}
                      </span>
                      <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                        {edu.resultType === 'cgpa' ? 'CGPA' : 'Percentage'}
                      </span>
                    </div>
                  </div>

                  {/* Institution and date */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                      <MapPin size={13} />
                      <span>{edu.institution}, {edu.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                      <Calendar size={13} />
                      <span>{edu.startYear} – {edu.endYear}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  {edu.highlights && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {edu.highlights.map(h => (
                        <span
                          key={h}
                          className="text-xs px-2.5 py-1 rounded-lg"
                          style={{
                            background: 'var(--color-bg-secondary)',
                            border: '1px solid var(--color-border)',
                            color: 'var(--color-text-secondary)',
                          }}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
