'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const achievements = [
  {
    icon: '🏆',
    title: 'Problem Lab 1.0 · First place',
    description: 'Team Java Beans · NSBM Green University',
    color: '#64ffda',
  },
  {
    icon: '🎨',
    title: 'Figma Course',
    description: 'DP Education IT Campus · June 2025',
    color: '#a78bfa',
  },
  {
    icon: '📱',
    title: 'Flutter Based Mobile Application Development',
    description: 'NSBM Green University · April 2025',
    color: '#f472b6',
  },
  {
    icon: '🏅',
    title: 'DesignSprint · Final round',
    description: 'CompuVate Association · March 2025',
    color: '#64ffda',
  },
  {
    icon: '🎨',
    title: 'User Interface Design Challenge',
    description: 'Zone24x7 · March 2025',
    color: '#a78bfa',
  },
  {
    icon: '💻',
    title: 'Java Programming Intermediate',
    description: 'Sololearn · January 2025',
    color: '#f472b6',
  },
  {
    icon: '🏅',
    title: 'DesignSprint · Round one participation',
    description: 'CompuVate Association · January 2025',
    color: '#64ffda',
  },
  {
    icon: '🧩',
    title: 'IEEEXtreme Programming Competition',
    description: 'IEEE · October 2024',
    color: '#a78bfa',
  },
  {
    icon: '💻',
    title: 'Introduction to Programming Using C#',
    description: 'Sololearn · October 2024',
    color: '#f472b6',
  },
  {
    icon: '💻',
    title: 'Introduction to Programming Using Java',
    description: 'Sololearn · January 2024',
    color: '#64ffda',
  },
  {
    icon: '💻',
    title: 'Introduction to Programming Using C',
    description: 'Sololearn · July 2023',
    color: '#a78bfa',
  },
];

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-space-light/30" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-lightest-slate mb-4">
            Achievements & Certifications
          </h2>
          <p className="text-slate max-w-md mx-auto">
            <a href="https://www.linkedin.com/in/pasinduelapatha/details/certifications/"
              className="text-cyan hover:underline">
              View credentials on LinkedIn
            </a>
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 30, rotateX: 15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{
                delay: 0.1 + index * 0.1,
                duration: 0.6,
                ease: 'easeOut',
              }}
              whileHover={{
                scale: 1.05,
                y: -10,
                rotateY: 5,
              }}
              className="glass rounded-xl p-6 cursor-default group"
              style={{ perspective: 1000 }}
            >
              <div className="flex items-start gap-4">
                <motion.span
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                  className="text-3xl"
                >
                  {achievement.icon}
                </motion.span>
                <div>
                  <h3
                    className="font-semibold text-sm mb-1 transition-colors duration-300"
                    style={{ color: achievement.color }}
                  >
                    {achievement.title}
                  </h3>
                  <p className="text-slate text-xs leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  boxShadow: `inset 0 0 30px ${achievement.color}10, 0 0 20px ${achievement.color}08`,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
