// src/components/sections/Contact.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Github, Linkedin, Copy, CheckCircle2, Send, Loader2, AlertCircle } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { profile } from '../../data/profile';

// Validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters').max(200),
  message: z.string().min(20, 'Message must be at least 20 characters').max(2000),
  honeypot: z.string().max(0, 'Bot detected'), // spam protection
});

type ContactFormData = z.infer<typeof contactSchema>;

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [copySuccess, setCopySuccess] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2500);
    } catch {
      // Fallback
      const el = document.createElement('textarea');
      el.value = profile.contact.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2500);
    }
  };

  const onSubmit = async (data: ContactFormData) => {
    // Spam check
    if (data.honeypot) return;

    setFormStatus('loading');

    try {
      // Netlify Forms submission
      const formData = new FormData();
      formData.append('form-name', 'contact');
      formData.append('name', data.name);
      formData.append('email', data.email);
      formData.append('subject', data.subject);
      formData.append('message', data.message);

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });

      if (response.ok) {
        setFormStatus('success');
        reset();
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="section-padding"
      style={{ background: 'var(--color-bg-secondary)' }}
      aria-label="Contact Banti Joarder"
    >
      <div className="section-container">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project in mind or want to discuss AI, full-stack development, or Oracle Cloud? I'd love to hear from you."
          tag="Contact Me"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6"
          >
            <div
              className="p-6 rounded-2xl"
              style={{
                background: 'var(--color-card)',
                border: '1px solid var(--color-border)',
              }}
            >
              <h3 className="font-heading font-semibold mb-5" style={{ color: 'var(--color-text)' }}>
                Let's Connect
              </h3>

              <div className="flex flex-col gap-4">
                {/* Email */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)' }}
                  >
                    <Mail size={18} style={{ color: '#38BDF8' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs mb-0.5" style={{ color: 'var(--color-text-muted)' }}>Email</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <a
                        href={`mailto:${profile.contact.email}`}
                        className="text-sm truncate transition-colors duration-200 hover:text-sky-400"
                        style={{ color: 'var(--color-text)' }}
                      >
                        {profile.contact.email}
                      </a>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={copyEmail}
                        className="flex-shrink-0 p-1.5 rounded-lg transition-all duration-200"
                        style={{
                          background: copySuccess ? 'rgba(16,185,129,0.1)' : 'var(--color-bg-secondary)',
                          border: `1px solid ${copySuccess ? 'rgba(16,185,129,0.3)' : 'var(--color-border)'}`,
                          color: copySuccess ? '#10B981' : 'var(--color-text-muted)',
                        }}
                        aria-label={copySuccess ? 'Email copied!' : 'Copy email address'}
                      >
                        {copySuccess ? <CheckCircle2 size={13} /> : <Copy size={13} />}
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* GitHub */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)' }}
                  >
                    <Github size={18} style={{ color: 'var(--color-text-secondary)' }} />
                  </div>
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: 'var(--color-text-muted)' }}>GitHub</p>
                    <a
                      href={profile.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm transition-colors duration-200 hover:text-sky-400"
                      style={{ color: 'var(--color-text)' }}
                    >
                      github.com/{profile.contact.githubUsername}
                    </a>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(10,102,194,0.1)', border: '1px solid rgba(10,102,194,0.2)' }}
                  >
                    <Linkedin size={18} style={{ color: '#0A66C2' }} />
                  </div>
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: 'var(--color-text-muted)' }}>LinkedIn</p>
                    <a
                      href={profile.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm transition-colors duration-200 hover:text-sky-400"
                      style={{ color: 'var(--color-text)' }}
                    >
                      Banti Joarder
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick actions */}
              <div className="mt-6 flex flex-col gap-2">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-white transition-all duration-200"
                  style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)' }}
                >
                  <Mail size={15} />
                  Send Direct Email
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                  style={{
                    background: 'var(--color-bg)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  <Linkedin size={15} />
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            {/* Additional note */}
            <div
              className="p-4 rounded-xl text-sm"
              style={{
                background: 'rgba(56,189,248,0.04)',
                border: '1px solid rgba(56,189,248,0.12)',
                color: 'var(--color-text-secondary)',
              }}
            >
              💬 I'm open to discussing AI projects, full-stack development opportunities, Oracle Cloud implementations, 
              and software development collaborations.
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="honeypot"
              onSubmit={handleSubmit(onSubmit)}
              className="p-6 rounded-2xl flex flex-col gap-5"
              style={{
                background: 'var(--color-card)',
                border: '1px solid var(--color-border)',
              }}
              noValidate
            >
              {/* Netlify hidden input */}
              <input type="hidden" name="form-name" value="contact" />

              {/* Honeypot - hidden from real users */}
              <div style={{ display: 'none' }} aria-hidden="true">
                <label>
                  Don't fill this out if you're human:
                  <input {...register('honeypot')} tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <h3 className="font-heading font-semibold" style={{ color: 'var(--color-text)' }}>
                Send a Message
              </h3>

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  {...register('name')}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                  style={{
                    background: 'var(--color-bg)',
                    border: errors.name ? '1px solid #EF4444' : '1px solid var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                  placeholder="Your full name"
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-xs text-red-400 flex items-center gap-1" role="alert">
                    <AlertCircle size={11} />
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  {...register('email')}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                  style={{
                    background: 'var(--color-bg)',
                    border: errors.email ? '1px solid #EF4444' : '1px solid var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                  placeholder="your@email.com"
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-xs text-red-400 flex items-center gap-1" role="alert">
                    <AlertCircle size={11} />
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  Subject *
                </label>
                <input
                  id="subject"
                  type="text"
                  {...register('subject')}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                  style={{
                    background: 'var(--color-bg)',
                    border: errors.subject ? '1px solid #EF4444' : '1px solid var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                  placeholder="Project inquiry / Collaboration / etc."
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  aria-invalid={!!errors.subject}
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1 text-xs text-red-400 flex items-center gap-1" role="alert">
                    <AlertCircle size={11} />
                    {errors.subject.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  {...register('message')}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none"
                  style={{
                    background: 'var(--color-bg)',
                    border: errors.message ? '1px solid #EF4444' : '1px solid var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                  placeholder="Tell me about your project, opportunity, or question..."
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-xs text-red-400 flex items-center gap-1" role="alert">
                    <AlertCircle size={11} />
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Success / Error messages */}
              {formStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl flex items-center gap-3 text-sm"
                  style={{
                    background: 'rgba(16,185,129,0.1)',
                    border: '1px solid rgba(16,185,129,0.3)',
                    color: '#10B981',
                  }}
                  role="status"
                >
                  <CheckCircle2 size={18} />
                  Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}

              {formStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl flex items-center gap-3 text-sm"
                  style={{
                    background: 'rgba(239,68,68,0.08)',
                    border: '1px solid rgba(239,68,68,0.3)',
                    color: '#EF4444',
                  }}
                  role="alert"
                >
                  <AlertCircle size={18} />
                  Failed to send. Please try emailing directly at{' '}
                  <a href={`mailto:${profile.contact.email}`} className="underline">
                    {profile.contact.email}
                  </a>
                </motion.div>
              )}

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={formStatus === 'loading' || formStatus === 'success'}
                whileHover={formStatus === 'idle' ? { scale: 1.02, y: -1 } : {}}
                whileTap={formStatus === 'idle' ? { scale: 0.98 } : {}}
                className="flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-white transition-all duration-200"
                style={{
                  background: formStatus === 'success'
                    ? '#10B981'
                    : 'linear-gradient(135deg, #38BDF8, #8B5CF6)',
                  opacity: formStatus === 'loading' ? 0.8 : 1,
                  cursor: formStatus === 'loading' || formStatus === 'success' ? 'not-allowed' : 'pointer',
                  boxShadow: '0 4px 15px rgba(56,189,248,0.3)',
                }}
                aria-disabled={formStatus === 'loading' || formStatus === 'success'}
              >
                {formStatus === 'loading' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : formStatus === 'success' ? (
                  <>
                    <CheckCircle2 size={16} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </motion.button>

              <p className="text-xs text-center" style={{ color: 'var(--color-text-muted)' }}>
                Your message will be received via Netlify Forms.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
