import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isSkippable, setIsSkippable] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 1800; // 1.8s total load

    const tick = () => {
      const elapsed = Date.now() - start;
      const raw = Math.min(elapsed / duration, 1);
      // Eased progress (ease-out-expo feel)
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(Math.round(eased * 100));

      if (raw < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(onComplete, 900);
        }, 200);
      }
    };

    requestAnimationFrame(tick);

    const skipTimer = setTimeout(() => setIsSkippable(true), 1000);
    return () => clearTimeout(skipTimer);
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (!isSkippable || isExiting) return;
    setProgress(100);
    setIsExiting(true);
    setTimeout(onComplete, 900);
  }, [isSkippable, isExiting, onComplete]);

  return (
    <AnimatePresence>
      {!isExiting ? (
        <motion.div
          className="preloader"
          onClick={handleSkip}
          style={{ cursor: isSkippable ? 'pointer' : 'default' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
        >
          {/* Top half curtain */}
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '50%',
              backgroundColor: 'var(--bg-primary)',
              zIndex: 2,
            }}
          />
          {/* Bottom half curtain */}
          <motion.div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50%',
              backgroundColor: 'var(--bg-primary)',
              zIndex: 2,
            }}
          />

          {/* Content */}
          <motion.div
            style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="preloader-brand">Elara Studio</div>
            <div className="preloader-counter" style={{ marginTop: '1.5rem' }}>
              {progress}
            </div>
            <div className="preloader-bar-track" style={{ marginTop: '1rem' }}>
              <div
                className="preloader-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            {isSkippable && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                style={{
                  marginTop: '2rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                Click to skip
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          className="preloader"
          style={{ pointerEvents: 'none' }}
          initial={{ opacity: 1 }}
        >
          {/* Top half slides up */}
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '50%',
              backgroundColor: 'var(--bg-primary)',
              zIndex: 100001,
            }}
            initial={{ y: 0 }}
            animate={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Bottom half slides down */}
          <motion.div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50%',
              backgroundColor: 'var(--bg-primary)',
              zIndex: 100001,
            }}
            initial={{ y: 0 }}
            animate={{ y: '100%' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
