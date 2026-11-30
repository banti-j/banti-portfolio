// src/components/common/ResumeModal.tsx
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, ExternalLink, AlertCircle } from 'lucide-react';
import { profile } from '../../data/profile';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [pdfExists, setPdfExists] = useState<boolean | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    fetch(profile.resume.publicPath, { method: 'HEAD' })
      .then(res => {
        if (!active) return;
        const ct = res.headers.get('content-type') || '';
        setPdfExists(res.ok && ct.includes('pdf'));
      })
      .catch(() => {
        if (active) setPdfExists(false);
      });
    return () => { active = false; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl overflow-hidden flex flex-col max-h-[90vh]"
            style={{
              background: 'var(--color-card)',
              border: '1px solid var(--color-border)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-4 border-b"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div className="flex items-center gap-3">
                <FileText size={20} style={{ color: '#38BDF8' }} />
                <div>
                  <h2 id="resume-modal-title" className="font-heading font-semibold text-base" style={{ color: 'var(--color-text)' }}>
                    {profile.name} — Resume
                  </h2>
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {profile.resume.publicFilename}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {pdfExists && (
                  <>
                    <a
                      href={profile.resume.publicPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                      style={{
                        background: 'var(--color-bg-secondary)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      <ExternalLink size={13} />
                      Open Tab
                    </a>
                    <a
                      href={profile.resume.publicPath}
                      download={profile.resume.publicFilename}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white"
                      style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)' }}
                    >
                      <Download size={13} />
                      Download
                    </a>
                  </>
                )}
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg transition-colors"
                  style={{ color: 'var(--color-text-secondary)', background: 'var(--color-bg-secondary)' }}
                  aria-label="Close resume preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-auto p-4 sm:p-6 min-h-[400px] flex flex-col">
              {pdfExists === null && (
                <div className="flex-1 flex items-center justify-center text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Checking resume file...
                </div>
              )}

              {pdfExists === true && (
                <div className="flex-1 flex flex-col gap-3">
                  <iframe
                    src={`${profile.resume.publicPath}#view=FitH`}
                    title="Banti Joarder Resume PDF Preview"
                    className="w-full h-[65vh] rounded-xl border"
                    style={{ borderColor: 'var(--color-border)' }}
                  />
                  <p className="text-xs text-center sm:hidden" style={{ color: 'var(--color-text-muted)' }}>
                    On mobile browsers, tap Download above if inline PDF preview is unsupported.
                  </p>
                </div>
              )}

              {pdfExists === false && (
                <div className="flex-1 flex flex-col items-center justify-center text-center max-w-md mx-auto py-8 gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)' }}
                  >
                    <AlertCircle size={24} style={{ color: '#F59E0B' }} />
                  </div>
                  <h3 className="font-heading font-semibold text-base" style={{ color: 'var(--color-text)' }}>
                    Public Resume PDF Not Yet Placed
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                    For privacy protection, the unredacted resume is not published automatically. Place a privacy-reviewed copy at{' '}
                    <code className="px-1.5 py-0.5 rounded text-xs" style={{ background: 'var(--color-bg-secondary)' }}>
                      public/documents/Banti_Joarder_Resume.pdf
                    </code>{' '}
                    to enable live preview and download.
                  </p>
                  <a
                    href={`mailto:${profile.contact.email}?subject=Resume%20Request`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white"
                    style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)' }}
                  >
                    Request Resume via Email
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
