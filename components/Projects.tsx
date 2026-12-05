'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

interface Project {
  title: string;
  year: string;
  description: string;
  longDescription: string;
  highlights?: string[];
  technologies: string[];
  color: string;
  github?: string;
  live?: string;
  category: string;
}

const projects: Project[] = [
  {
    title: 'Explainable AI-Based Fingerprint Spoof Detection System',
    year: '2026',
    description:
      'An explainable AI web prototype developed for my BSc (Hons) Software Engineering thesis at NSBM Green University that detects fingerprint spoofing and highlights image regions influencing each prediction.',
    longDescription:
      'Built from dataset preparation and benchmarking across six CNN architectures (65,267 LivDet 2009–2015 images) to an interactive prototype with visual explanations and traceable case records.',
    highlights: [
      'Classifies fingerprint images as genuine or spoofed using FSD-CBAM v2, a custom CNN with channel and spatial attention',
      'Visualizes model decisions with Grad-CAM++, SHAP, and LIME',
      'Supports image uploads and local capture with a Mantra MFS100 scanner',
      'Provides role-based access, saved case analyses, audit logs, and PDF reports',
      'Achieved 95.36% accuracy and 5.87% attack misclassification rate on the 29,840-image LivDet test split (73.33% false rejection of genuine SOCOFing prints in cross-sensor testing)',
    ],
    technologies: [
      'Python',
      'PyTorch',
      'Streamlit',
      'Supabase (PostgreSQL)',
      'scikit-learn',
      'Grad-CAM++',
      'SHAP',
      'LIME',
    ],
    color: '#38bdf8',
    category: 'AI / Computer Vision',
  },
  {
    title: 'Inventory Management System',
    year: 'March 2026',
    description: 'A warehouse dashboard for tracking stock, transfers, and purchase orders.',
    longDescription: 'Our team built the dashboard with React and backed it with Spring Boot microservices. We packaged the services with Docker and automated deployment to AWS.',
    technologies: ['React', 'Spring Boot', 'MySQL', 'Docker', 'AWS', 'GitHub Actions'],
    color: '#64ffda',
    category: 'Full-stack',
  },
  {
    title: 'Lanka Residencies – Villa Information Website',
    year: 'December 2025',
    description:
      'A responsive dark-themed static villa website designed to boost visibility for travelers and tourists with smooth animations and streamlined guest inquiries.',
    longDescription:
      'Focused on modern UI/UX, fast accessibility, and mobile-friendly interactions for exploring the villa and booking stays or tours.',
    highlights: [
      'Animated hero section with branding, villa motto, welcome section, and visual feature icons',
      'Photo gallery carousel and nearby attractions with distances and highlights',
      'Tour packages with pricing and booking features, plus car rental vehicle options',
      'Contact form with EmailJS submission and Google Maps location integration',
    ],
    technologies: ['EmailJS', 'Google Maps', 'Responsive UI'],
    color: '#f472b6',
    category: 'Website',
  },
  {
    title: 'Camping Gear Rental App',
    year: 'May 2025',
    description: 'A mobile app for renting equipment, finding campsites, and planning trips together.',
    longDescription: 'I led the group and built the community forum, including post search, photo uploads, and editing permissions. I also merged the modules and tested them together on Android.',
    technologies: ['Android', 'imgBB'],
    color: '#a78bfa',
    category: 'Mobile',
  },
  {
    title: 'UGC Sri Lanka Website Redesign',
    year: 'September – October 2024',
    description: 'A team design project exploring how students find university admissions information.',
    longDescription: 'I used our usability review to redesign the navigation, page layouts, and visual feedback in Figma.',
    technologies: ['Figma'],
    color: '#fbbf24',
    category: 'UI/UX',
  },
];

function ProjectCard({
  project,
  index,
  isInView,
}: {
  project: Project;
  index: number;
  isInView: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.15, duration: 0.6, ease: 'easeOut' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <motion.div
        animate={isHovered ? { y: -8 } : { y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="glass rounded-xl overflow-hidden cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          boxShadow: isHovered ? `0 20px 40px ${project.color}15` : 'none',
        }}
      >
        {/* Project Header */}
        <div className="relative p-6 pb-4">
          {/* Gradient accent bar */}
          <div
            className="absolute top-0 left-0 right-0 h-1 opacity-80"
            style={{
              background: `linear-gradient(90deg, ${project.color}, transparent)`,
            }}
          />

          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              {/* Folder icon */}
              <motion.div
                animate={isHovered ? { rotateY: 180 } : { rotateY: 0 }}
                transition={{ duration: 0.4 }}
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${project.color}15` }}
              >
                <svg
                  className="w-5 h-5"
                  style={{ color: project.color }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                  />
                </svg>
              </motion.div>

              <div>
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded"
                  style={{
                    color: project.color,
                    backgroundColor: `${project.color}15`,
                  }}
                >
                  {project.category}
                </span>
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-slate hover:text-cyan transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              )}
              <svg
                className="w-5 h-5 text-slate"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </div>
          </div>

          {/* Title & Year */}
          <h3 className="text-xl font-bold text-lightest-slate mb-1 group-hover:text-cyan transition-colors">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-slate mb-3">{project.year}</p>

          {/* Description */}
          <p className="text-slate text-sm leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Expanded Description */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="text-slate text-sm leading-relaxed mb-3">
                  {project.longDescription}
                </p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-1.5 mb-4 text-xs text-light-slate/90">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1 shrink-0 text-[10px]"
                          style={{ color: project.color }}
                        >
                          &#9654;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-3 py-1 text-xs font-mono rounded-full transition-all duration-200"
                style={{
                  color: project.color,
                  backgroundColor: `${project.color}10`,
                  border: `1px solid ${project.color}30`,
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Expand indicator */}
        <div className="px-6 py-3 border-t border-space-lighter/50 flex items-center justify-center">
          <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            className="text-slate text-xs font-mono flex items-center gap-1"
          >
            {isExpanded ? 'Show less' : 'Click for details'}
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </motion.span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="section-padding relative" ref={ref}>
      {/* Background decorations */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-pink/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-cyan font-mono text-lg">04.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-lightest-slate">
            Things I&apos;ve Built
          </h2>
          <div className="flex-1 h-px bg-space-lighter max-w-xs" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-slate max-w-2xl mb-12"
        >
          Selected projects in software engineering and interface design.
        </motion.p>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* More projects link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://www.linkedin.com/in/pasinduelapatha/details/projects/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-cyan text-cyan font-mono text-sm rounded-lg hover:bg-cyan/10 transition-all duration-300"
          >
            More projects on LinkedIn
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
