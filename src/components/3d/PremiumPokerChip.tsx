import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Ring } from '@react-three/drei';
import * as THREE from 'three';

interface PremiumPokerChipProps {
  position: [number, number, number];
  color: 'gold' | 'red' | 'green' | 'purple';
  scale?: number;
  rotationSpeed?: number;
  scrollProgress?: number;
}

const colorMap = {
  gold: { primary: '#D4AF37', secondary: '#FFD700', accent: '#8B7355' },
  red: { primary: '#DC143C', secondary: '#FF4444', accent: '#8B0000' },
  green: { primary: '#10B981', secondary: '#34D399', accent: '#065F46' },
  purple: { primary: '#8B5CF6', secondary: '#A78BFA', accent: '#4C1D95' },
};

export function PremiumPokerChip({
  position,
  color,
  scale = 1,
  rotationSpeed = 0.5,
  scrollProgress = 0,
}: PremiumPokerChipProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Group>(null);
  const initialY = position[1];
  const colors = colorMap[color];

  // Create edge stripe pattern using geometry
  const edgeStripes = useMemo(() => {
    const stripes = [];
    const numStripes = 8;
    for (let i = 0; i < numStripes; i++) {
      const angle = (i / numStripes) * Math.PI * 2;
      stripes.push({
        angle,
        x: Math.cos(angle) * 0.82,
        z: Math.sin(angle) * 0.82,
      });
    }
    return stripes;
  }, []);

  useFrame((state) => {
    if (groupRef.current && meshRef.current) {
      // Continuous rotation
      meshRef.current.rotation.y += 0.003 * rotationSpeed;
      
      // Subtle tilt based on time
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.2) * 0.05;
      
      // Float animation
      const floatOffset = Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.3;
      
      // Scroll-linked parallax movement
      const scrollOffset = scrollProgress * 2;
      
      groupRef.current.position.y = initialY + floatOffset - scrollOffset;
      
      // Subtle scale pulse
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.02;
      groupRef.current.scale.setScalar(scale * pulse);
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <group ref={meshRef}>
        {/* Main chip body */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.9, 0.9, 0.12, 64]} />
          <meshStandardMaterial
            color={colors.primary}
            metalness={0.7}
            roughness={0.2}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* Top face inlay */}
        <mesh position={[0, 0.061, 0]}>
          <cylinderGeometry args={[0.65, 0.65, 0.01, 64]} />
          <meshStandardMaterial
            color={colors.accent}
            metalness={0.9}
            roughness={0.1}
            envMapIntensity={2}
          />
        </mesh>

        {/* Bottom face inlay */}
        <mesh position={[0, -0.061, 0]}>
          <cylinderGeometry args={[0.65, 0.65, 0.01, 64]} />
          <meshStandardMaterial
            color={colors.accent}
            metalness={0.9}
            roughness={0.1}
            envMapIntensity={2}
          />
        </mesh>

        {/* Center emblem - top */}
        <mesh position={[0, 0.07, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.01, 64]} />
          <meshStandardMaterial
            color={colors.secondary}
            metalness={0.95}
            roughness={0.05}
            emissive={colors.secondary}
            emissiveIntensity={0.15}
          />
        </mesh>

        {/* Inner decorative ring */}
        <Ring
          args={[0.45, 0.55, 64]}
          position={[0, 0.068, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <meshStandardMaterial
            color="#FFFFFF"
            metalness={0.8}
            roughness={0.2}
            transparent
            opacity={0.6}
          />
        </Ring>

        {/* Edge detail - white stripes */}
        {edgeStripes.map((stripe, i) => (
          <mesh
            key={i}
            position={[stripe.x, 0, stripe.z]}
            rotation={[0, -stripe.angle + Math.PI / 2, 0]}
          >
            <boxGeometry args={[0.18, 0.1, 0.04]} />
            <meshStandardMaterial
              color="#FFFFFF"
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        ))}

        {/* Outer edge bevel - top */}
        <mesh position={[0, 0.055, 0]}>
          <torusGeometry args={[0.88, 0.02, 16, 64]} />
          <meshStandardMaterial
            color="#FFFFFF"
            metalness={0.9}
            roughness={0.1}
            transparent
            opacity={0.4}
          />
        </mesh>

        {/* Outer edge bevel - bottom */}
        <mesh position={[0, -0.055, 0]}>
          <torusGeometry args={[0.88, 0.02, 16, 64]} />
          <meshStandardMaterial
            color="#000000"
            metalness={0.9}
            roughness={0.1}
            transparent
            opacity={0.3}
          />
        </mesh>
      </group>
    </group>
  );
}
