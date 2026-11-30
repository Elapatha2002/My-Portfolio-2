'use client';

import { useRef, useMemo, Suspense, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, Text3D, Center, MeshDistortMaterial } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

const AUDIO_URL = 'https://assets.mixkit.co/music/184/184.mp3';

function ParticleField({ count = 2000 }) {
  const mesh = useRef<THREE.Points>(null);
  const { mouse } = useThree();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color('#64ffda');
    const purple = new THREE.Color('#a78bfa');
    const pink = new THREE.Color('#f472b6');
    const palette = [cyan, purple, pink];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;

      const color = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.02;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.03;
    mesh.current.position.x = mouse.x * 0.3;
    mesh.current.position.y = mouse.y * 0.3;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} scale={1.8} position={[2.5, 0, 0]}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#64ffda"
          wireframe
          distort={0.3}
          speed={2}
          roughness={0}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

function FloatingTorus() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.2;
  });

  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
      <mesh ref={meshRef} scale={1} position={[-3, 1, -2]}>
        <torusGeometry args={[1, 0.3, 16, 32]} />
        <meshStandardMaterial
          color="#a78bfa"
          wireframe
          emissive="#a78bfa"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

function FloatingOctahedron() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.3;
  });

  return (
    <Float speed={3} rotationIntensity={1.5} floatIntensity={1.5}>
      <mesh ref={meshRef} scale={0.6} position={[-2, -2, -1]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#f472b6"
          wireframe
          emissive="#f472b6"
          emissiveIntensity={0.4}
        />
      </mesh>
    </Float>
  );
}

function OrbitingRing({ radius = 3, speed = 0.5, yOffset = 0 }) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.elapsedTime * speed;
    ringRef.current.position.y = yOffset + Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
  });

  return (
    <mesh ref={ringRef} position={[0, yOffset, 0]}>
      <torusGeometry args={[radius, 0.01, 8, 64]} />
      <meshBasicMaterial color="#64ffda" transparent opacity={0.3} />
    </mesh>
  );
}

function VideoBackground({ started }: { started: boolean }) {
  const [texture, setTexture] = useState<THREE.VideoTexture | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = document.createElement('video');
    video.src = '/myvideo.mp4';
    video.crossOrigin = 'anonymous';
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    videoRef.current = video;

    const tex = new THREE.VideoTexture(video);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    setTexture(tex);

    return () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      tex.dispose();
    };
  }, []);

  useEffect(() => {
    if (started && videoRef.current) {
      videoRef.current.play().catch((e) => console.warn('Video play failed:', e));
    }
  }, [started]);

  if (!texture) return null;

  return (
    <mesh position={[0, 0, -5]}>
      <planeGeometry args={[28, 15.75]} />
      <meshBasicMaterial map={texture} transparent opacity={0.35} toneMapped={false} />
    </mesh>
  );
}

function BackgroundAudio({ started }: { started: boolean }) {
  const { camera } = useThree();
  const audioRef = useRef<THREE.Audio | null>(null);
  const listenerRef = useRef<THREE.AudioListener | null>(null);
  const startedRef = useRef(started);

  useEffect(() => {
    startedRef.current = started;
  }, [started]);

  useEffect(() => {
    const listener = new THREE.AudioListener();
    camera.add(listener);
    listenerRef.current = listener;

    const audio = new THREE.Audio(listener);
    audioRef.current = audio;

    const loader = new THREE.AudioLoader();
    loader.load(
      AUDIO_URL,
      (buffer) => {
        if (!audioRef.current) return;
        audio.setBuffer(buffer);
        audio.setLoop(true);
        audio.setVolume(0.3);
        if (startedRef.current) {
          listener.context.resume().then(() => {
            if (audioRef.current && !audioRef.current.isPlaying) {
              audioRef.current.play();
            }
          });
        }
      },
      undefined,
      (err) => console.warn('Audio load error:', err)
    );

    return () => {
      if (audio.isPlaying) audio.stop();
      audio.disconnect();
      camera.remove(listener);
    };
  }, [camera]);

  useEffect(() => {
    if (started && audioRef.current?.buffer && !audioRef.current.isPlaying) {
      const ctx = listenerRef.current?.context;
      if (ctx) {
        ctx.resume().then(() => {
          if (audioRef.current && !audioRef.current.isPlaying) {
            audioRef.current.play();
          }
        });
      }
    }
  }, [started]);

  return null;
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#64ffda" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#a78bfa" />
      <Stars
        radius={50}
        depth={50}
        count={1500}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
      <ParticleField />
      <AnimatedSphere />
      <FloatingTorus />
      <FloatingOctahedron />
      <OrbitingRing radius={4} speed={0.3} yOffset={0} />
      <OrbitingRing radius={5} speed={-0.2} yOffset={0.5} />
      <OrbitingRing radius={3.5} speed={0.4} yOffset={-0.5} />
    </>
  );
}

const codeSnippets = [
  'const app = express();',
  'class UserService { }',
  'async function deploy() {}',
  'SELECT * FROM skills;',
  'git push origin main',
  '<Component {...props} />',
];

export default function Hero3D() {
  const [started, setStarted] = useState(false);

  const handleStart = useCallback(() => {
    setStarted(true);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Click to Start Overlay */}
      <AnimatePresence>
        {!started && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={handleStart}
            className="absolute inset-0 z-50 flex items-center justify-center cursor-pointer"
            style={{ background: 'rgba(10, 25, 47, 0.85)', backdropFilter: 'blur(4px)' }}
          >
            <div className="text-center">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-20 h-20 mx-auto mb-6 rounded-full border-2 border-cyan/60 flex items-center justify-center"
              >
                <svg
                  className="w-8 h-8 text-cyan ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.div>
              <p className="text-cyan font-mono text-lg mb-2">Click to Start</p>
              <p className="text-slate text-sm font-mono">Experience with sound</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 60 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <Scene />
            <VideoBackground started={started} />
            <BackgroundAudio started={started} />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-space/30 via-transparent to-space z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-space/50 via-transparent to-space/50 z-[1]" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center md:text-left">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-cyan font-mono text-sm md:text-base mb-4"
            >
              {/* Hi, my name is */}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
            >
              <span className="text-lightest-slate">Pasindu</span>
              <br />
              <span className="gradient-text">Elapatha.</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-2xl md:text-4xl lg:text-5xl font-bold text-slate mb-6"
            >
              I build things for the web.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-slate text-base md:text-lg max-w-lg mb-8 leading-relaxed"
            >
              I&apos;m a software engineer based in Ambalangoda, Sri Lanka. I work
              part-time at <span className="text-cyan">LankaX Solutions</span> while
              studying software engineering at NSBM Green University.
            </motion.p>

            {/* Floating code snippets */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="hidden lg:flex flex-wrap gap-2 mb-8"
            >
              {codeSnippets.map((snippet, i) => (
                <motion.span
                  key={i}
                  animate={{
                    y: [0, -5, 0],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="px-3 py-1 text-xs font-mono text-cyan/60 bg-space-light/50 rounded-full border border-cyan/10"
                >
                  {snippet}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex gap-4 justify-center md:justify-start"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group relative px-8 py-3 border border-cyan text-cyan font-mono text-sm rounded-lg overflow-hidden transition-all duration-300 hover:bg-cyan/10"
              >
                <span className="relative z-10">View My Work</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-3 bg-cyan/10 text-cyan font-mono text-sm rounded-lg border border-cyan/20 hover:bg-cyan/20 transition-all duration-300"
              >
                Get In Touch
              </a>
            </motion.div>
          </div>

          {/* Profile Image with 3D effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8, type: 'spring' }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="relative group">
              {/* Glow ring */}
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan via-purple to-pink rounded-full opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500 animate-pulse-slow" />

              {/* Orbiting dots */}
              <div className="absolute inset-0 animate-spin-slow">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-2 h-2 bg-cyan rounded-full" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 w-2 h-2 bg-purple rounded-full" />
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-2 h-2 bg-pink rounded-full" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-2 h-2 bg-cyan rounded-full" />
              </div>

              {/* Image container */}
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-cyan/30 group-hover:border-cyan/60 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan/20 via-transparent to-purple/20 z-10" />
                <Image
                  src="/myImage.png"
                  alt="Pasindu Elapatha"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  priority
                />
              </div>

              {/* Status badge */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass px-4 py-1.5 rounded-full text-xs font-mono text-cyan whitespace-nowrap"
              >
                <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                Available for hire
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 cursor-pointer"
            onClick={() =>
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            <span className="text-slate text-xs font-mono">Scroll to explore</span>
            <div className="w-5 h-8 border-2 border-slate/50 rounded-full flex justify-center pt-1">
              <motion.div
                animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-1 bg-cyan rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
