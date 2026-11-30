'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const techStack = [
  { name: 'React', color: '#61DAFB' },
  { name: 'Spring Boot', color: '#91CC64' },
  { name: 'MySQL', color: '#80B6D9' },
  { name: 'Docker', color: '#62B9FF' },
  { name: 'AWS', color: '#FFB454' },
  { name: 'GitHub Actions', color: '#89B4FF' },
  { name: 'Figma', color: '#F9A8D4' },
];

const highlights = [
  { value: '1st place', label: 'Problem Lab 1.0 · Team Java Beans' },
  { value: 'Finalist', label: 'DesignSprint Design Challenge' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-cyan/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-cyan font-mono text-lg">01.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-lightest-slate">
            About Me
          </h2>
          <div className="flex-1 h-px bg-space-lighter max-w-xs" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-5 gap-12"
        >
          {/* Text Content */}
          <div className="md:col-span-3 space-y-6">
            <motion.p variants={itemVariants} className="text-slate leading-relaxed">
              I&apos;m <span className="text-cyan">Pasindu Elapatha</span>, a software
              engineer based in Ambalangoda, Sri Lanka. I work part-time at{' '}
              <span className="text-cyan">LankaX Solutions</span> while studying
              software engineering at NSBM Green University.
            </motion.p>

            <motion.p variants={itemVariants} className="text-slate leading-relaxed">
              At Media Defined, I helped maintain an enterprise learning management
              system, investigating software issues and working on fixes. On a team
              project, I also helped build an inventory system that tracks stock
              as it moves between warehouses.
            </motion.p>

            <motion.p variants={itemVariants} className="text-slate leading-relaxed">
              For a team project on Sri Lanka&apos;s University Grants Commission
              website, I used <span className="text-cyan">Figma</span> to redesign
              the navigation so students could find admissions and scholarship
              information more easily.
            </motion.p>

            {/* Tech Stack */}
            <motion.div variants={itemVariants}>
              <p className="text-lightest-slate font-semibold mb-4">
                Tools I use
              </p>
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech) => (
                  <motion.div
                    key={tech.name}
                    whileHover={{
                      scale: 1.1,
                      boxShadow: `0 0 20px ${tech.color}30`,
                    }}
                    className="group relative px-4 py-2 glass rounded-lg cursor-default transition-all duration-300"
                  >
                    <span
                      className="text-sm font-mono"
                      style={{ color: tech.color }}
                    >
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Stats / Education Card */}
          <motion.div variants={itemVariants} className="md:col-span-2 space-y-6">
            {/* Education Card */}
            <div className="glass rounded-xl p-6 border-gradient">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-cyan"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 14l9-5-9-5-9 5 9 5z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lightest-slate font-semibold text-lg">Education</h3>
                  <p className="text-cyan font-mono text-sm mt-1">
                    NSBM Green University
                  </p>
                  <p className="text-slate text-sm mt-1">BSc (Hons) in Software Engineering</p>
                  <p className="text-slate text-sm mt-1">Mar 2023 – Dec 2026 (expected)</p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass rounded-xl p-4 text-center cursor-default group"
                >
                  <motion.p
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                    className="text-3xl font-bold gradient-text"
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-slate text-xs mt-1 font-mono">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Certifications */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lightest-slate font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Certifications
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-cyan mt-1">&#9654;</span>
                  <div>
                    <p className="text-lightest-slate text-sm font-medium">
                      Flutter Based Mobile Application Development
                    </p>
                    <p className="text-slate text-xs font-mono">
                      NSBM Green University · April 2025
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-purple mt-1">&#9654;</span>
                  <div>
                    <p className="text-lightest-slate text-sm font-medium">
                      Java Programming Intermediate
                    </p>
                    <p className="text-slate text-xs font-mono">
                      Sololearn · January 2025
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
