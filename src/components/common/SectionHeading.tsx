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
  align = 'left',
  tag,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45 }}
      className={`mb-12 md:mb-14 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      {tag && (
        <span
          className="inline-block font-mono text-xs uppercase tracking-[0.16em] mb-3 font-medium"
          style={{ color: 'var(--color-accent)' }}
        >
          {tag}
        </span>
      )}

      <h2
        className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold font-heading mb-3 tracking-tight"
        style={{ color: 'var(--color-text)' }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className="text-base md:text-lg max-w-2xl leading-relaxed"
          style={{
            color: 'var(--color-text-secondary)',
            margin: align === 'center' ? '0 auto' : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
