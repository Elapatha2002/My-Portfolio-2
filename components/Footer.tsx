'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-space-lighter/30">
      <div className="max-w-6xl mx-auto px-6">
        {/* Side social links (desktop) */}
        <div className="hidden md:flex flex-col items-center gap-4 fixed bottom-0 left-8 z-40">
          <motion.a
            href="https://www.linkedin.com/in/pasinduelapatha/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, color: '#64ffda' }}
            className="text-slate transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </motion.a>
          <motion.a
            href="mailto:pasinduelapatha02@gmail.com"
            whileHover={{ y: -3, color: '#64ffda' }}
            className="text-slate transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </motion.a>
          <div className="w-px h-20 bg-slate/30" />
        </div>

        {/* Side email (desktop) */}
        <div className="hidden md:flex flex-col items-center gap-4 fixed bottom-0 right-8 z-40">
          <motion.a
            href="mailto:pasinduelapatha02@gmail.com"
            whileHover={{ y: -3, color: '#64ffda' }}
            className="text-slate text-xs font-mono transition-colors"
            style={{ writingMode: 'vertical-rl' }}
          >
            pasinduelapatha02@gmail.com
          </motion.a>
          <div className="w-px h-20 bg-slate/30" />
        </div>

        {/* Footer content */}
        <div className="text-center text-slate text-xs font-mono">
          <p>Portfolio of Pasindu Elapatha</p>
          <p className="mt-1 text-[10px] text-slate/60">
            Built with Next.js, Three.js &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
