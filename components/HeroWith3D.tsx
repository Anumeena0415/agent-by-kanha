'use client';

import { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Html } from '@react-three/drei';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from './Button';
import Modal from './Modal';
import markersData from '@/data/markers.json';
import type { Marker } from '@/types';

// 3D Model Loader Component
function Model({ url }: { url: string }) {
  try {
    const gltf = useGLTF(url, true);
    return <primitive object={gltf.scene} scale={1} position={[0, 0, 0]} />;
  } catch (error) {
    // Fallback to a simple box if model fails to load
    return (
      <mesh>
        <boxGeometry args={[4, 0.2, 4]} />
        <meshStandardMaterial color="#0f766e" />
      </mesh>
    );
  }
}

// 3D Scene Component
function LandModel({ onMarkerClick }: { onMarkerClick: (marker: Marker) => void }) {
  const [hasError, setHasError] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    // Check WebGL support
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported || hasError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-background-light rounded-2xl">
        <div className="text-center p-8">
          <svg
            className="w-32 h-32 mx-auto mb-4 text-primary-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
            />
          </svg>
          <p className="text-gray-400 text-sm">
            {!webglSupported
              ? 'WebGL not supported. Please use a modern browser.'
              : '3D model loading...'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Render markers */}
      {markersData.markers.map((marker) => (
        <MarkerPoint
          key={marker.id}
          marker={marker}
          onClick={() => onMarkerClick(marker)}
        />
      ))}

      {/* Render land model or placeholder */}
      <Model url="/models/land-demo.glb" />

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />
    </>
  );
}

// Marker Point Component
function MarkerPoint({ marker, onClick }: { marker: Marker; onClick: () => void }) {
  return (
    <group position={marker.position}>
      <mesh onClick={onClick} onPointerOver={(e) => (e.stopPropagation(), (e.target as any).scale.setScalar(1.2))} onPointerOut={(e) => ((e.target as any).scale.setScalar(1))}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.5} />
      </mesh>
      <Html distanceFactor={5} position={[0, 0.5, 0]}>
        <div className="bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none">
          {marker.title}
        </div>
      </Html>
    </group>
  );
}

// Loading Fallback
function LoadingFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-background-light rounded-2xl">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-400 mx-auto mb-4"></div>
        <p className="text-gray-400 text-sm">Loading 3D model...</p>
      </div>
    </div>
  );
}

// Main Hero Component
export default function HeroWith3D() {
  const [selectedMarker, setSelectedMarker] = useState<Marker | null>(null);

  return (
    <>
      <section className="min-h-screen flex items-center pt-20 pb-12 relative overflow-hidden bg-montfort-overlay">
        {/* Sophisticated animated background elements - Montfort style */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary-700/8 rounded-full blur-[120px] animate-subtle-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary-500/6 rounded-full blur-[100px] animate-subtle-glow" style={{ animationDelay: '2s', animationDuration: '8s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-400/4 rounded-full blur-[150px] animate-float-slow" style={{ animationDuration: '20s' }} />
          
          {/* Subtle grid pattern */}
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px'
            }}
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 sm:space-y-8"
            >
              <div className="space-y-4 sm:space-y-6">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight"
                >
                  Scale Your Real Estate{' '}
                  <motion.span
                    className="text-primary-400 inline-block"
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    style={{
                      background: 'linear-gradient(90deg, #0f766e, #14b8a6, #0f766e)',
                      backgroundSize: '200% auto',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Business
                  </motion.span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="text-lg sm:text-xl md:text-2xl text-gray-300/90 leading-relaxed px-2 sm:px-0 max-w-2xl font-light"
                >
                  Partner with Vlands and unlock premium land investment opportunities. Earn competitive commissions, close deals faster, and build trust with verified properties.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-base sm:text-lg text-primary-400/90 font-medium px-2 sm:px-0 tracking-wide"
                >
                  Scale your income. Close deals faster.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="/why-partner#commission">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto">
                    View Commission Structure
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: 3D Canvas */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="w-full h-[600px] rounded-2xl overflow-hidden bg-background-light border border-background-lighter">
                <Suspense fallback={<LoadingFallback />}>
                  <Canvas camera={{ position: [0, 5, 5], fov: 50 }}>
                    <LandModel onMarkerClick={setSelectedMarker} />
                    <OrbitControls
                      enablePan={false}
                      minDistance={3}
                      maxDistance={10}
                      minPolarAngle={Math.PI / 4}
                      maxPolarAngle={Math.PI / 2}
                    />
                  </Canvas>
                </Suspense>
              </div>
            </motion.div>

            {/* Mobile: Static Image Fallback */}
            <div className="lg:hidden">
              <div className="w-full h-64 rounded-2xl bg-background-light border border-background-lighter flex items-center justify-center">
                <div className="text-center p-8">
                  <svg
                    className="w-24 h-24 mx-auto mb-4 text-primary-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                  <p className="text-gray-400">Interactive 3D model available on desktop</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marker Info Modal */}
      {selectedMarker && (
        <Modal
          isOpen={!!selectedMarker}
          onClose={() => setSelectedMarker(null)}
          title={selectedMarker.title}
        >
          <div className="space-y-4">
            <p className="text-gray-600">{selectedMarker.description}</p>
            <div className="pt-4 border-t border-gray-200">
              <span className="inline-block px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
                {selectedMarker.type === 'title' 
                  ? 'Title Verified' 
                  : selectedMarker.type === 'uds' 
                  ? 'UDS Secured' 
                  : selectedMarker.type === 'development'
                  ? 'Future Development Zone'
                  : selectedMarker.type === 'corridor'
                  ? 'High-Growth Corridor'
                  : selectedMarker.title}
              </span>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

