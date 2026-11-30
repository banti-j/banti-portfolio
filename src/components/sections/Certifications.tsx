// src/components/sections/Certifications.tsx
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Shield, AlertCircle } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { certifications } from '../../data/certifications';

function CertBadge({ category }: { category: string }) {
  const badges = {
    oracle: { label: 'Oracle', color: '#F80000', bg: 'rgba(248,0,0,0.08)' },
    java: { label: 'Java', color: '#ED8B00', bg: 'rgba(237,139,0,0.08)' },
    web: { label: 'Web Dev', color: '#10B981', bg: 'rgba(16,185,129,0.08)' },
  };
  const badge = badges[category as keyof typeof badges] || badges.web;

  return (
    <span
      className="text-[10px] font-medium px-2 py-0.5 rounded-full"
      style={{
        background: badge.bg,
        color: badge.color,
        border: `1px solid ${badge.color}30`,
      }}
    >
      {badge.label}
    </span>
  );
}

export default function Certifications() {
  const oracleCerts = certifications.filter(c => c.category === 'oracle');
  const otherCerts = certifications.filter(c => c.category !== 'oracle');

  return (
    <section
      id="certifications"
      className="section-padding"
      style={{ background: 'var(--color-bg-secondary)' }}
      aria-label="Certifications and Training"
    >
      <div className="section-container">
        <SectionHeading
          title="Certifications"
          subtitle="Verified professional certifications and completed training programs."
          tag="Credentials"
        />

        {/* Oracle Certifications - Featured */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <Shield size={16} style={{ color: '#F80000' }} />
            <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: '#F80000' }}>
              Oracle Certified
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {oracleCerts.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl transition-all duration-300"
                style={{
                  background: 'var(--color-card)',
                  border: '1px solid rgba(248,0,0,0.2)',
                  boxShadow: '0 4px 20px rgba(248,0,0,0.05)',
                }}
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-white text-sm"
                    style={{ background: 'linear-gradient(135deg, #F80000, #FF4444)' }}
                  >
                    OR
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <CertBadge category={cert.category} />
                      <span
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                        style={{
                          background: 'rgba(16,185,129,0.1)',
                          color: '#10B981',
                          border: '1px solid rgba(16,185,129,0.3)',
                        }}
                      >
                        ✓ Verified
                      </span>
                    </div>
                    <h3
                      className="font-semibold font-heading text-sm leading-snug"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                  {cert.description}
                </p>

                {/* Meta */}
                <div className="flex flex-wrap gap-3 mb-4 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                  <div className="flex items-center gap-1.5">
                    <Award size={12} style={{ color: '#F80000' }} />
                    <span>{cert.issuer}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    <span>Issued: {cert.issueDate}</span>
                  </div>
                  {cert.expiryDate && (
                    <div className="flex items-center gap-1.5">
                      <Calendar size={12} />
                      <span>Valid until: {cert.expiryDate}</span>
                    </div>
                  )}
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.skills.slice(0, 4).map(s => (
                    <span
                      key={s}
                      className="text-[10px] px-2 py-0.5 rounded-md"
                      style={{
                        background: 'rgba(248,0,0,0.06)',
                        border: '1px solid rgba(248,0,0,0.15)',
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Credential link */}
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium transition-colors duration-200"
                    style={{ color: '#F80000' }}
                  >
                    <ExternalLink size={12} />
                    View Credential
                  </a>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    <AlertCircle size={12} />
                    Credential link — verify from resume PDF
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>

        {/* Other certifications */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Award size={16} style={{ color: 'var(--color-text-secondary)' }} />
            <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>
              Training & Courses
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherCerts.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -3 }}
                className="p-5 rounded-xl transition-all duration-300"
                style={{
                  background: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: cert.category === 'java'
                        ? 'rgba(237,139,0,0.1)'
                        : 'rgba(16,185,129,0.1)',
                      border: `1px solid ${cert.category === 'java' ? 'rgba(237,139,0,0.3)' : 'rgba(16,185,129,0.3)'}`,
                    }}
                  >
                    <Award
                      size={16}
                      style={{ color: cert.category === 'java' ? '#ED8B00' : '#10B981' }}
                    />
                  </div>
                  <div>
                    <CertBadge category={cert.category} />
                    <h3
                      className="font-semibold text-sm font-heading mt-1 leading-snug"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.slice(0, 3).map(s => (
                    <span
                      key={s}
                      className="text-[10px] px-2 py-0.5 rounded-md"
                      style={{
                        background: 'var(--color-bg-secondary)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
