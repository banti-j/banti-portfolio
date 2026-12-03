// src/components/sections/Experience.tsx
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, Building2, Trophy, Users } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { experiences, hackathons } from '../../data/experience';

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding"
      style={{ background: 'var(--color-bg-secondary)' }}
      aria-label="Work Experience and Hackathon"
    >
      <div className="section-container">
        <SectionHeading
          title="Work Experience"
          subtitle="Verified professional experience in manufacturing and quality control environments, alongside national hackathon leadership."
          tag="Career Journey"
        />

        {/* Reference-inspired clean editorial timeline */}
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-10">
          {/* Continuous vertical rail */}
          <div
            className="absolute left-[17px] sm:left-[21px] top-4 bottom-8 w-[2px]"
            style={{ background: 'linear-gradient(to bottom, #38BDF8, #8B5CF6, transparent)' }}
            aria-hidden="true"
          />

          <div className="flex flex-col space-y-10 sm:space-y-12">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, delay: index * 0.12 }}
                className="relative group"
              >
                {/* Circular icon node on the timeline rail */}
                <div
                  className="absolute -left-6 sm:-left-10 top-1 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 z-10 group-hover:scale-110"
                  style={{
                    background: 'var(--color-card)',
                    border: '2px solid #38BDF8',
                    color: '#38BDF8',
                    boxShadow: '0 0 15px rgba(56,189,248,0.25)',
                  }}
                >
                  <Building2 size={16} />
                </div>

                {/* Editorial Card */}
                <div
                  className="ml-6 sm:ml-8 p-6 rounded-2xl transition-all duration-300 group-hover:-translate-y-1"
                  style={{
                    background: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  {/* Company + Location Pill */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-sm font-semibold" style={{ color: 'var(--color-accent)' }}>
                      {exp.company}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full"
                      style={{
                        background: 'var(--color-bg-secondary)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      <MapPin size={12} />
                      {exp.location}
                    </span>
                  </div>

                  {/* Role Title */}
                  <h3
                    className="text-xl sm:text-2xl font-bold font-heading mb-2"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {exp.role}
                  </h3>

                  {/* Date & Type Row */}
                  <div className="flex flex-wrap items-center gap-4 text-xs mb-4 font-mono" style={{ color: 'var(--color-text-secondary)' }}>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} style={{ color: 'var(--color-accent)' }} />
                      {exp.startDate} – {exp.endDate} ({exp.duration})
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase size={13} style={{ color: 'var(--color-text-muted)' }} />
                      {exp.type}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                    {exp.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Hackathon & Leadership */}
        <div className="max-w-4xl mx-auto mt-14">
          <div className="flex items-center gap-2.5 mb-5">
            <Trophy size={16} style={{ color: 'var(--color-accent)' }} />
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] font-semibold" style={{ color: 'var(--color-accent)' }}>
              Hackathon &amp; Leadership
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            {hackathons.map(hack => (
              <motion.article
                key={hack.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45 }}
                className="p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: 'var(--color-card)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-sm font-semibold" style={{ color: 'var(--color-accent)' }}>
                    {hack.organization} · {hack.problemStatement}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-mono"
                    style={{
                      background: 'var(--color-bg-secondary)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    <Users size={12} />
                    {hack.role} · {hack.team}
                  </span>
                </div>

                <h4 className="text-xl font-bold font-heading mb-3" style={{ color: 'var(--color-text)' }}>
                  {hack.event}
                </h4>

                <ul className="flex flex-col gap-2">
                  {hack.highlights.map(item => (
                    <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                      <span style={{ color: 'var(--color-accent)' }}>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Clarification note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 max-w-2xl mx-auto p-5 rounded-xl text-center"
          style={{
            background: 'rgba(56,189,248,0.05)',
            border: '1px solid rgba(56,189,248,0.15)',
          }}
        >
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            My formal employment history is in manufacturing and quality control; my software engineering capabilities are demonstrated through{' '}
            <a href="#projects" className="underline" style={{ color: 'var(--color-accent)' }}>
              AI and full-stack projects
            </a>
            {' '}and{' '}
            <a href="#certifications" className="underline" style={{ color: 'var(--color-accent)' }}>
              Oracle Cloud certifications
            </a>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
