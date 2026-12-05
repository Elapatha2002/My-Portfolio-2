'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Navigation from '@/components/Navigation';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Achievements from '@/components/Achievements';
import Footer from '@/components/Footer';
import CursorGlow from '@/components/CursorGlow';
import LoadingScreen from '@/components/LoadingScreen';

// Dynamically import the 3D Hero to avoid SSR issues with Three.js
const Hero3D = dynamic(() => import('@/components/Hero3D'), {
  ssr: false,
  loading: () => (
    <section className="min-h-screen flex items-center justify-center bg-space">
      <div className="text-cyan font-mono animate-pulse">Loading 3D Scene...</div>
    </section>
  ),
});

export default function Home() {
  const [introReady, setIntroReady] = useState(false);

  useEffect(() => {
    // Smooth scroll polyfill and Lenis-like behavior
    const handleAnchorClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.hash) {
        const el = document.querySelector(target.hash);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', handleAnchorClick);
    });

    // Console easter egg
    console.log(
      '%c🚀 Pasindu Elapatha - Portfolio',
      'color: #64ffda; font-size: 20px; font-weight: bold;'
    );
    console.log(
      '%cBuilt with Next.js, Three.js & Framer Motion',
      'color: #a78bfa; font-size: 12px;'
    );
    console.log(
      '%c👋 Interested in working together? Email: pasinduelapatha02@gmail.com',
      'color: #f472b6; font-size: 12px;'
    );

    return () => {
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.removeEventListener('click', handleAnchorClick);
      });
    };
  }, []);

  return (
    <>
      <LoadingScreen onComplete={() => setIntroReady(true)} />
      <CursorGlow />
      <Navigation />

      <main className="relative">
        {/* Noise overlay for texture */}
        <div className="noise-overlay" />

        <Hero3D introReady={introReady} />

        {/* Divider */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-space-lighter to-transparent" />
        </div>

        <About />

        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-space-lighter to-transparent" />
        </div>

        <Skills />

        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-space-lighter to-transparent" />
        </div>

        <Experience />

        <Achievements />

        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-space-lighter to-transparent" />
        </div>

        <Projects />

        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-space-lighter to-transparent" />
        </div>

        <Contact />
      </main>

      <Footer />
    </>
  );
}
