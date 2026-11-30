// src/components/common/SectionHeading.tsx
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tag?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  tag,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      {tag && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4"
          style={{
            background: 'rgba(56,189,248,0.1)',
            border: '1px solid rgba(56,189,248,0.2)',
            color: '#38BDF8',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#38BDF8' }}
          />
          {tag}
        </motion.span>
      )}

      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-4"
        style={{ color: 'var(--color-text)' }}
      >
        {title.split(' ').map((word, i, arr) =>
          i === arr.length - 1 ? (
            <span key={i} className="text-gradient"> {word}</span>
          ) : (
            <span key={i}>{word} </span>
          )
        )}
      </h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base md:text-lg max-w-2xl leading-relaxed"
          style={{
            color: 'var(--color-text-secondary)',
            margin: align === 'center' ? '0 auto' : undefined,
          }}
        >
          {subtitle}
        </motion.p>
      )}

      {/* Decorative line */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: align === 'center' ? '80px' : '60px' }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="h-1 rounded-full mt-5"
        style={{
          background: 'linear-gradient(90deg, #38BDF8, #8B5CF6)',
          margin: align === 'center' ? '20px auto 0' : '20px 0 0',
        }}
      />
    </motion.div>
  );
}
