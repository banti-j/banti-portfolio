// src/pages/NotFound.tsx
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'var(--color-bg)' }}
    >
      <div className="text-center max-w-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1
            className="text-8xl font-bold font-mono mb-4"
            style={{
              background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            404
          </h1>
          <h2 className="text-2xl font-heading font-semibold mb-4" style={{ color: 'var(--color-text)' }}>
            Page Not Found
          </h2>
          <p className="mb-8" style={{ color: 'var(--color-text-secondary)' }}>
            Looks like this page doesn't exist. Let's get you back to the portfolio.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <motion.a
              href="/"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-white"
              style={{ background: 'linear-gradient(135deg, #38BDF8, #8B5CF6)' }}
            >
              <Home size={16} />
              Go Home
            </motion.a>
            <motion.button
              onClick={() => window.history.back()}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200"
              style={{
                background: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-secondary)',
              }}
            >
              <ArrowLeft size={16} />
              Go Back
            </motion.button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
