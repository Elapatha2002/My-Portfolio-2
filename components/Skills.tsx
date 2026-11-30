'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface Skill {
  name: string;
  level: number;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: '🎨',
    color: '#64ffda',
    skills: [
      { name: 'React', level: 85, color: '#61DAFB' },
      { name: 'Next.js', level: 80, color: '#ffffff' },
      { name: 'Flutter', level: 80, color: '#02569B' },
      { name: 'HTML/CSS', level: 95, color: '#E34F26' },
      { name: 'Bootstrap', level: 90, color: '#7952B3' },
      { name: 'Tailwind CSS', level: 85, color: '#06B6D4' },
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    color: '#a78bfa',
    skills: [
      { name: '.NET Core', level: 85, color: '#512BD4' },
      { name: 'PHP', level: 80, color: '#777BB4' },
      { name: 'Node.js', level: 75, color: '#339933' },
      { name: 'FastAPI', level: 70, color: '#009688' },
    ],
  },
  {
    title: 'Languages',
    icon: '💻',
    color: '#f472b6',
    skills: [
      { name: 'C#', level: 90, color: '#239120' },
      { name: 'JavaScript', level: 85, color: '#F7DF1E' },
      { name: 'TypeScript', level: 80, color: '#3178C6' },
      { name: 'Dart', level: 80, color: '#0175C2' },
      { name: 'Python', level: 75, color: '#3776AB' },
      { name: 'Java', level: 70, color: '#ED8B00' },
    ],
  },
  {
    title: 'Database & Tools',
    icon: '🗄️',
    color: '#fbbf24',
    skills: [
      { name: 'MySQL', level: 85, color: '#4479A1' },
      { name: 'Git', level: 85, color: '#F05032' },
      { name: 'Figma', level: 75, color: '#F24E1E' },
      { name: 'VS Code', level: 95, color: '#007ACC' },
      { name: 'Photoshop', level: 70, color: '#31A8FF' },
      { name: 'InDesign', level: 65, color: '#FF3366' },
    ],
  },
];

function SkillBar({
  skill,
  index,
  isInView,
}: {
  skill: Skill;
  index: number;
  isInView: boolean;
}) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-lightest-slate font-mono group-hover:text-cyan transition-colors">
          {skill.name}
        </span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 + index * 0.1 }}
          className="text-xs text-slate font-mono"
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="h-2 bg-space-light rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{
            duration: 1,
            delay: 0.3 + index * 0.1,
            ease: 'easeOut',
          }}
          className="h-full rounded-full relative"
          style={{
            background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`,
          }}
        >
          <div
            className="absolute inset-0 rounded-full opacity-50"
            style={{
              boxShadow: `0 0 10px ${skill.color}40`,
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

function HexSkill({ skill, index, isInView }: { skill: Skill; index: number; isInView: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: -180 }}
      animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
      transition={{
        delay: 0.1 + index * 0.05,
        type: 'spring',
        stiffness: 200,
        damping: 15,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative"
    >
      <motion.div
        animate={
          isHovered
            ? { scale: 1.15, rotateY: 180, z: 50 }
            : { scale: 1, rotateY: 0, z: 0 }
        }
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="w-20 h-20 md:w-24 md:h-24 relative cursor-pointer"
        style={{ perspective: 1000 }}
      >
        {/* Hexagon shape using CSS clip-path */}
        <div
          className="w-full h-full flex items-center justify-center glass transition-all duration-300"
          style={{
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            boxShadow: isHovered ? `0 0 25px ${skill.color}40` : 'none',
            borderColor: isHovered ? skill.color : 'transparent',
          }}
        >
          <div className="text-center">
            <p
              className="text-xs font-mono font-bold"
              style={{ color: skill.color }}
            >
              {skill.name}
            </p>
            {isHovered && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[10px] text-slate mt-0.5"
              >
                {skill.level}%
              </motion.p>
            )}
          </div>
        </div>

        {/* Glow effect on hover */}
        {isHovered && (
          <div
            className="absolute inset-0 opacity-20 blur-md"
            style={{
              clipPath:
                'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
              backgroundColor: skill.color,
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="section-padding relative" ref={ref}>
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-cyan font-mono text-lg">02.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-lightest-slate">
            Skills & Technologies
          </h2>
          <div className="flex-1 h-px bg-space-lighter max-w-xs" />
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {skillCategories.map((category, index) => (
            <motion.button
              key={category.title}
              onClick={() => setActiveCategory(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-xl font-mono text-sm transition-all duration-300 ${
                activeCategory === index
                  ? 'glass glow-cyan text-cyan'
                  : 'glass text-slate hover:text-lightest-slate'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.title}
            </motion.button>
          ))}
        </motion.div>

        {/* Hexagonal Grid View */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {skillCategories[activeCategory].skills.map((skill, index) => (
              <HexSkill
                key={skill.name}
                skill={skill}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </motion.div>

        {/* Detailed Bars View */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + catIndex * 0.15, duration: 0.6 }}
              className="glass rounded-xl p-6"
            >
              <h3
                className="text-lg font-semibold mb-6 flex items-center gap-2"
                style={{ color: category.color }}
              >
                <span>{category.icon}</span>
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    index={skillIndex}
                    isInView={isInView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
