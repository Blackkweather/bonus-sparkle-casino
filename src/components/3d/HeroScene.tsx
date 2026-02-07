import { Suspense, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Stars, useProgress, Html } from '@react-three/drei';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { PremiumPokerChip } from './PremiumPokerChip';
import * as THREE from 'three';

// Performance detection hook
function usePerformanceLevel(): 'high' | 'medium' | 'low' {
  const [level, setLevel] = useState<'high' | 'medium' | 'low'>('high');

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setLevel('low');
      return;
    }

    // Check device capabilities
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const deviceMemory = (navigator as { deviceMemory?: number }).deviceMemory;
    const hardwareConcurrency = navigator.hardwareConcurrency;

    if (isMobile) {
      setLevel('medium');
    } else if (deviceMemory && deviceMemory < 4) {
      setLevel('medium');
    } else if (hardwareConcurrency && hardwareConcurrency < 4) {
      setLevel('medium');
    } else {
      setLevel('high');
    }
  }, []);

  return level;
}

// Loading component
function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-4 border-casino-purple border-t-transparent rounded-full animate-spin mb-4" />
        <span className="text-sm text-muted-foreground">
          {progress.toFixed(0)}%
        </span>
      </div>
    </Html>
  );
}

// Camera controller for subtle movement
function CameraController({ scrollProgress }: { scrollProgress: number }) {
  const { camera } = useThree();
  const targetPosition = useRef(new THREE.Vector3(0, 0, 12));

  useFrame(() => {
    // Subtle camera movement based on scroll
    targetPosition.current.y = -scrollProgress * 2;
    targetPosition.current.z = 12 - scrollProgress * 3;
    
    camera.position.lerp(targetPosition.current, 0.05);
    camera.lookAt(0, -scrollProgress, 0);
  });

  return null;
}

// Main 3D scene content
function SceneContent({
  scrollProgress,
  performanceLevel,
}: {
  scrollProgress: number;
  performanceLevel: 'high' | 'medium' | 'low';
}) {
  // Chip configurations based on performance level
  const chipConfigs = performanceLevel === 'low' 
    ? [
        { position: [0, 0, 0] as [number, number, number], color: 'gold' as const, scale: 1.2 },
      ]
    : performanceLevel === 'medium'
    ? [
        { position: [-2, 1, -1] as [number, number, number], color: 'gold' as const, scale: 1 },
        { position: [2.5, -0.5, 0] as [number, number, number], color: 'red' as const, scale: 0.9 },
        { position: [0, 0.5, 1] as [number, number, number], color: 'green' as const, scale: 0.8 },
      ]
    : [
        // High performance - full scene
        { position: [-3.5, 1.5, -2] as [number, number, number], color: 'gold' as const, scale: 1.1, rotationSpeed: 0.4 },
        { position: [3.5, 0.5, -1] as [number, number, number], color: 'red' as const, scale: 1, rotationSpeed: 0.6 },
        { position: [-2, -1, 0] as [number, number, number], color: 'green' as const, scale: 0.9, rotationSpeed: 0.5 },
        { position: [2, 2, -3] as [number, number, number], color: 'purple' as const, scale: 0.85, rotationSpeed: 0.7 },
        { position: [-4, -0.5, -2] as [number, number, number], color: 'gold' as const, scale: 0.7, rotationSpeed: 0.3 },
        { position: [4.5, -1.5, -1] as [number, number, number], color: 'green' as const, scale: 0.75, rotationSpeed: 0.45 },
      ];

  return (
    <>
      {/* Lighting setup */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1.5}
        color="#fff5e6"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-10, 5, -10]} intensity={0.8} color="#8b5cf6" />
      <pointLight position={[10, -5, 5]} intensity={0.6} color="#f59e0b" />
      <pointLight position={[0, 10, 0]} intensity={0.5} color="#ffffff" />
      
      {/* Subtle rim light */}
      <spotLight
        position={[0, -10, 5]}
        angle={0.5}
        penumbra={1}
        intensity={0.4}
        color="#10b981"
      />

      {/* Stars background - only on high performance */}
      {performanceLevel === 'high' && (
        <Stars
          radius={100}
          depth={50}
          count={1500}
          factor={4}
          saturation={0}
          fade
          speed={0.5}
        />
      )}

      {/* Camera controller */}
      <CameraController scrollProgress={scrollProgress} />

      {/* Poker chips with scroll-linked animation */}
      {chipConfigs.map((config, i) => (
        <Float
          key={i}
          speed={performanceLevel === 'low' ? 0.5 : 1.5}
          rotationIntensity={performanceLevel === 'low' ? 0.1 : 0.3}
          floatIntensity={performanceLevel === 'low' ? 0.2 : 0.5}
        >
          <PremiumPokerChip
            position={config.position}
            color={config.color}
            scale={config.scale}
            rotationSpeed={config.rotationSpeed || 0.5}
            scrollProgress={scrollProgress}
          />
        </Float>
      ))}

      {/* Environment for reflections */}
      <Environment preset="city" />
    </>
  );
}

// Main exported component
interface HeroSceneProps {
  className?: string;
}

export function HeroScene({ className }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const performanceLevel = usePerformanceLevel();
  
  // Scroll progress tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Smooth spring animation for scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Convert to value for Three.js
  const [scrollValue, setScrollValue] = useState(0);

  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (v) => {
      setScrollValue(v);
    });
    return unsubscribe;
  }, [smoothProgress]);

  // Don't render 3D if reduced motion is preferred
  if (performanceLevel === 'low') {
    // Return a simplified static version
    return (
      <div
        ref={containerRef}
        className={`absolute inset-0 -z-10 ${className}`}
      >
        <div className="absolute inset-0 bg-gradient-radial from-casino-purple/20 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <motion.div
      ref={containerRef}
      className={`absolute inset-0 -z-10 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Canvas
        camera={{ position: [0, 0, 12], fov: 50 }}
        dpr={performanceLevel === 'high' ? [1, 2] : [1, 1.5]}
        gl={{
          antialias: performanceLevel === 'high',
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
        shadows={performanceLevel === 'high'}
      >
        <Suspense fallback={<Loader />}>
          <SceneContent
            scrollProgress={scrollValue}
            performanceLevel={performanceLevel}
          />
        </Suspense>
      </Canvas>
    </motion.div>
  );
}

export default HeroScene;
