'use client';

import { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';

export default function AnimatedBackground() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [animationEnabled, setAnimationEnabled] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const secondaryVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Check for prefers-reduced-motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Load animation preference from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('animationEnabled');
    if (saved !== null) {
      setAnimationEnabled(saved === 'true');
    }
  }, []);

  // Calculate shouldAnimate based on current state
  const shouldAnimate = animationEnabled && !prefersReducedMotion;

  // Handle video loading
  useEffect(() => {
    if (!shouldAnimate) return;
    
    const video = videoRef.current;
    if (video) {
      const handleLoadedData = () => {
        setVideoLoaded(true);
      };
      const handleError = () => {
        // Fallback to gradient if video fails to load
        console.warn('Background video failed to load, using gradient fallback');
      };
      
      video.addEventListener('loadeddata', handleLoadedData);
      video.addEventListener('error', handleError);
      
      // Try to load the video
      video.load();
      
      return () => {
        video.removeEventListener('loadeddata', handleLoadedData);
        video.removeEventListener('error', handleError);
      };
    }
  }, [shouldAnimate]);

  return (
    <>
      {/* Full-screen animated background container */}
      <div
        className={cn(
          'fixed inset-0 w-full h-full z-0 overflow-hidden',
          'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950'
        )}
        aria-hidden="true"
      >
        {/* Base gradient background - fallback */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />

        {/* Primary video background - Montfort style */}
        {shouldAnimate && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className={cn(
              'absolute inset-0 w-full h-full object-cover',
              'opacity-30 transition-opacity duration-1000',
              videoLoaded ? 'opacity-30' : 'opacity-0'
            )}
            aria-hidden="true"
            preload="auto"
          >
            <source src="/videos/226795_tiny.mp4" type="video/mp4" />
          </video>
        )}

        {/* Secondary video background layer - subtle overlay */}
        {shouldAnimate && videoLoaded && (
          <video
            ref={secondaryVideoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-10"
            aria-hidden="true"
            preload="auto"
          >
            <source src="/videos/35573-407595474_tiny.mp4" type="video/mp4" />
          </video>
        )}

        {/* Animated gradient layers */}
        <div
          className={cn(
            'absolute inset-0 opacity-40',
            shouldAnimate && 'animate-gradient-shift'
          )}
          style={{
            background: 'radial-gradient(circle at 20% 30%, rgba(15, 118, 110, 0.2) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(20, 184, 166, 0.15) 0%, transparent 50%)',
            backgroundSize: '200% 200%',
          }}
        />

        {/* Parallax layer 1 - Slow moving particles/gradient */}
        <div
          className={cn(
            'absolute inset-0 opacity-30',
            shouldAnimate && 'animate-parallax-slow'
          )}
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(15, 118, 110, 0.1) 0%, transparent 70%)',
            backgroundSize: '150% 150%',
          }}
        />

        {/* Parallax layer 2 - Medium speed */}
        <div
          className={cn(
            'absolute inset-0 opacity-20',
            shouldAnimate && 'animate-parallax-medium'
          )}
          style={{
            background: 'radial-gradient(circle at 30% 60%, rgba(20, 184, 166, 0.08) 0%, transparent 60%)',
            backgroundSize: '180% 180%',
          }}
        />

        {/* Subtle grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Animated orbs/glows */}
        <div
          className={cn(
            'absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20',
            shouldAnimate && 'animate-float-orb-1'
          )}
          style={{
            background: 'radial-gradient(circle, rgba(15, 118, 110, 0.4) 0%, transparent 70%)',
          }}
        />
        <div
          className={cn(
            'absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-15',
            shouldAnimate && 'animate-float-orb-2'
          )}
          style={{
            background: 'radial-gradient(circle, rgba(20, 184, 166, 0.3) 0%, transparent 70%)',
          }}
        />
        <div
          className={cn(
            'absolute top-1/2 right-1/3 w-64 h-64 rounded-full blur-3xl opacity-10',
            shouldAnimate && 'animate-float-orb-3'
          )}
          style={{
            background: 'radial-gradient(circle, rgba(15, 118, 110, 0.3) 0%, transparent 70%)',
          }}
        />

        {/* Dark overlay for text readability - Montfort style with stronger overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        
        {/* Additional subtle overlay for content sections */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        
        {/* Professional color overlay - subtle teal/navy tint matching Montfort */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/40 via-transparent to-teal-950/20" />
      </div>
    </>
  );
}

