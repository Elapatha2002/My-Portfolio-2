'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isLoading && (
        <motion.div
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-space flex flex-col items-center justify-center"
        >
          {/* Animated Logo */}
          <motion.div
            animate={{
              rotateY: [0, 360],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="mb-8"
            style={{ perspective: 1000 }}
          >
            <div className="text-5xl font-bold font-mono">
              {/* <span className="text-cyan">{'<'}</span> */}
              <span className="gradient-text">PE</span>
              {/* <span className="text-cyan">{' />'}</span> */}
            </div>
          </motion.div>

          {/* Progress Bar */}
          <div className="w-64 h-1 bg-space-light rounded-full overflow-hidden mb-4">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              className="h-full bg-gradient-to-r from-cyan via-purple to-pink rounded-full"
            />
          </div>

          {/* Percentage */}
          <motion.p className="text-cyan font-mono text-sm">
            {Math.min(Math.round(progress), 100)}%
          </motion.p>

          {/* Loading text */}
          <motion.p
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-slate text-xs font-mono mt-4"
          >
            Initializing portfolio experience...
          </motion.p>

          {/* Background particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                opacity: 0,
              }}
              animate={{
                y: [null, -100],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              className="absolute w-1 h-1 bg-cyan/30 rounded-full"
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
