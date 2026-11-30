'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  type: 'work' | 'education';
  color: string;
  description: string[];
  technologies?: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: 'Software Engineer',
    company: 'LankaX Solutions',
    location: 'Western Province, Sri Lanka',
    period: 'Feb 2026 – Present',
    type: 'work',
    color: '#64ffda',
    description: ['Part-time, remote role.'],
  },
  {
    title: 'Trainee Software Engineer',
    company: 'Media Defined, Inc',
    location: 'Moratuwa, Sri Lanka · Hybrid',
    period: 'Feb 2026 – Sep 2026',
    type: 'work',
    color: '#a78bfa',
    description: ['Investigated and resolved issues in an enterprise learning management system.'],
    technologies: ['ASP.NET', 'C#'],
  },
  {
    title: 'Software Engineer Intern',
    company: 'Media Defined, Inc',
    location: 'Hybrid',
    period: 'Aug 2025 – Feb 2026',
    type: 'work',
    color: '#64ffda',
    description: ['Helped the engineering team develop, maintain, and troubleshoot enterprise applications.'],
    technologies: ['ASP.NET', 'C#'],
  },
  {
    title: 'BSc (Hons) in Software Engineering',
    company: 'NSBM Green University',
    location: 'Sri Lanka',
    period: 'Mar 2023 – Dec 2026 (expected)',
    type: 'education',
    color: '#f472b6',
    description: ['Activities included swimming and athletics.'],
  },
  {
    title: 'English Certificate Course',
    company: 'British Council Sri Lanka',
    location: 'Sri Lanka',
    period: 'Jan 2023 – Mar 2023',
    type: 'education',
    color: '#a78bfa',
    description: [],
  },
  {
    title: 'G.C.E. Advanced Level',
    company: 'Dharmasoka College',
    location: 'Ambalangoda, Sri Lanka',
    period: '2019 – 2021',
    type: 'education',
    color: '#f472b6',
    description: ['Physical Science stream.'],
  },
  {
    title: 'G.C.E. Ordinary Level',
    company: 'Dharmasoka College',
    location: 'Ambalangoda, Sri Lanka',
    period: '2017 – 2018',
    type: 'education',
    color: '#a78bfa',
    description: [],
  },
];

function TimelineCard({
  experience,
  index,
  isInView,
  isActive,
  onClick,
}: {
  experience: ExperienceItem;
  index: number;
  isInView: boolean;
  isActive: boolean;
  onClick: () => void;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
      className={`flex items-center gap-8 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      } flex-col md:flex-row`}
    >
      {/* Content Card */}
      <motion.div
        onClick={experience.description.length > 0 ? onClick : undefined}
        whileHover={{ scale: 1.02, y: -5 }}
        className={`flex-1 glass rounded-xl p-6 transition-all duration-300 ${experience.description.length ? 'cursor-pointer' : ''} ${
          isActive ? 'glow-cyan' : ''
        }`}
        style={{
          borderLeft: isActive ? `3px solid ${experience.color}` : '3px solid transparent',
        }}
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-lightest-slate">
              {experience.title}
            </h3>
            <p className="font-mono text-sm" style={{ color: experience.color }}>
              @ {experience.company}
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-mono ${
              experience.type === 'work'
                ? 'bg-cyan/10 text-cyan'
                : 'bg-pink/10 text-pink'
            }`}
          >
            {experience.type === 'work' ? 'Work' : 'Education'}
          </span>
        </div>

        <p className="text-slate text-xs font-mono mb-4 flex items-center gap-2">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          {experience.period}
          <span className="mx-1">|</span>
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          {experience.location}
        </p>

        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ul className="space-y-2 mb-4">
                {experience.description.map((desc, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="text-slate text-sm flex items-start gap-2"
                  >
                    <span className="text-cyan mt-1 flex-shrink-0">▹</span>
                    {desc}
                  </motion.li>
                ))}
              </ul>

              {experience.technologies && (
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-mono bg-space-light rounded text-slate"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {!isActive && experience.description.length > 0 && (
          <p className="text-slate text-sm">
            {experience.description[0]}
          </p>
        )}
      </motion.div>

      {/* Timeline Node */}
      <div className="relative flex-shrink-0 hidden md:block">
        <motion.div
          animate={
            isActive
              ? { scale: [1, 1.3, 1], boxShadow: `0 0 20px ${experience.color}60` }
              : { scale: 1 }
          }
          transition={{ duration: 0.5 }}
          className="w-5 h-5 rounded-full border-2 z-10 relative"
          style={{
            borderColor: experience.color,
            backgroundColor: isActive ? experience.color : '#0a192f',
          }}
        />
      </div>

      {/* Spacer for alternating layout */}
      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="experience" className="section-padding relative" ref={ref}>
      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-pink/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-cyan/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-cyan font-mono text-lg">03.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-lightest-slate">
            Experience & Education
          </h2>
          <div className="flex-1 h-px bg-space-lighter max-w-xs" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-space-lighter hidden md:block">
            <motion.div
              initial={{ height: '0%' }}
              animate={isInView ? { height: '100%' } : {}}
              transition={{ duration: 2, ease: 'easeInOut' }}
              className="w-full bg-gradient-to-b from-cyan via-purple to-pink"
            />
          </div>

          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <TimelineCard
                key={index}
                experience={exp}
                index={index}
                isInView={isInView}
                isActive={activeIndex === index}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
