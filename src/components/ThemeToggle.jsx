import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      style={{
        position: 'relative',
        width: '44px',
        height: '28px',
        borderRadius: '100px',
        border: '1px solid var(--border)',
        backgroundColor: 'var(--bg-secondary)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        padding: '2px',
        transition: 'background-color 0.4s ease, border-color 0.4s ease',
      }}
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        style={{
          width: '22px',
          height: '22px',
          borderRadius: '50%',
          backgroundColor: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginLeft: theme === 'dark' ? 'auto' : '0',
        }}
      >
        <motion.div
          key={theme}
          initial={{ rotate: -30, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {theme === 'light' ? (
            <Sun size={12} color="var(--bg-primary)" strokeWidth={2.5} />
          ) : (
            <Moon size={12} color="var(--bg-primary)" strokeWidth={2.5} />
          )}
        </motion.div>
      </motion.div>
    </button>
  );
}
