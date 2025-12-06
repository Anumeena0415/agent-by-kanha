'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import Button from './Button';

// 3D Animated Sphere Component
function AnimatedSphere() {
  return (
    <Sphere args={[1, 100, 200]} scale={2}>
      <MeshDistortMaterial
        color="#14b8a6"
        attach="material"
        distort={0.5}
        speed={2}
        roughness={0.1}
        metalness={0.8}
      />
    </Sphere>
  );
}

// 3D Scene for the modal
function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />
      <Suspense fallback={null}>
        <AnimatedSphere />
      </Suspense>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
      />
    </Canvas>
  );
}

// Fallback for mobile or when 3D is not supported
function Fallback3D() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-900/30 to-slate-900 relative overflow-hidden rounded-2xl">
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="w-48 h-48 rounded-full bg-gradient-to-br from-primary-500/30 to-primary-700/30 blur-3xl"
        />
      </div>
      <div className="relative z-10 w-32 h-32 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-2xl shadow-primary-500/50">
        <svg
          className="w-16 h-16 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      </div>
    </div>
  );
}

export default function ComingSoonModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasSeenModal, setHasSeenModal] = useState(false);

  useEffect(() => {
    // Check if user has already seen the modal
    const seen = localStorage.getItem('comingSoonModalSeen');
    if (!seen) {
      // Show modal after a brief delay
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setHasSeenModal(true);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('comingSoonModalSeen', 'true');
    setHasSeenModal(true);
  };

  // Don't render if already seen
  if (hasSeenModal && !isOpen) {
    return null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotateY: 15 }}
              transition={{
                duration: 0.6,
                type: 'spring',
                stiffness: 100,
                damping: 15,
              }}
              className="relative w-full max-w-4xl"
              style={{ perspective: '1000px' }}
            >
              {/* 3D Background Element */}
              <div className="absolute -inset-4 opacity-20 blur-3xl">
                <div className="w-full h-full bg-gradient-to-br from-primary-500/30 via-primary-600/20 to-primary-700/30 rounded-3xl" />
              </div>

              {/* Main Modal Card */}
              <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl border border-primary-700/30 overflow-hidden">
                {/* Animated gradient border */}
                <div className="absolute inset-0 rounded-3xl p-[2px] bg-gradient-to-r from-primary-500 via-primary-400 to-primary-600 opacity-50">
                  <div className="w-full h-full bg-slate-900 rounded-3xl" />
                </div>

                <div className="relative p-8 md:p-12">
                  {/* Close Button */}
                  <button
                    onClick={handleClose}
                    className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-lg p-2 z-10"
                    aria-label="Close modal"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    {/* Left: 3D Animation */}
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="hidden lg:block h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-primary-900/20 to-slate-900 border border-primary-700/20"
                    >
                      <Suspense fallback={<Fallback3D />}>
                        <Scene3D />
                      </Suspense>
                    </motion.div>

                    {/* Mobile: Fallback Animation */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="lg:hidden h-[300px] rounded-2xl overflow-hidden"
                    >
                      <Fallback3D />
                    </motion.div>

                    {/* Right: Content */}
                    <div className="space-y-6 text-center lg:text-left">
                      {/* Icon/Badge */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex justify-center lg:justify-start"
                      >
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/50">
                          <svg
                            className="w-10 h-10 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 10V3L4 14h7v7l9-11h-7z"
                            />
                          </svg>
                        </div>
                      </motion.div>

                      {/* Title */}
                      <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
                      >
                        <span className="block">Coming</span>
                        <span
                          className="block bg-gradient-to-r from-primary-400 via-primary-300 to-primary-500 bg-clip-text text-transparent"
                          style={{
                            backgroundSize: '200% auto',
                            animation: 'gradient-shift 3s ease infinite',
                          }}
                        >
                          Soon
                        </span>
                      </motion.h1>

                      {/* Subtitle */}
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="text-xl md:text-2xl text-gray-300 font-medium"
                      >
                        Something Amazing is on the Way
                      </motion.p>

                      {/* Description */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="space-y-4 text-gray-400"
                      >
                        <p className="text-lg leading-relaxed">
                          We're crafting an exceptional experience that will transform how you interact with our platform.
                          Stay tuned for groundbreaking features and innovations.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                            <span className="text-sm">Innovative Features</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" style={{ animationDelay: '0.5s' }} />
                            <span className="text-sm">Enhanced Experience</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" style={{ animationDelay: '1s' }} />
                            <span className="text-sm">Coming 2024</span>
                          </div>
                        </div>
                      </motion.div>

                      {/* CTA Button */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                        className="pt-4"
                      >
                        <Button
                          onClick={handleClose}
                          variant="primary"
                          size="lg"
                          className="w-full sm:w-auto group relative overflow-hidden"
                        >
                          <span className="relative z-10">Explore What's Available</span>
                          <motion.span
                            className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-500"
                            initial={{ x: '-100%' }}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                          />
                        </Button>
                      </motion.div>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden rounded-3xl">
                    <div className="absolute top-1/4 -left-20 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 -right-20 w-40 h-40 bg-primary-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

