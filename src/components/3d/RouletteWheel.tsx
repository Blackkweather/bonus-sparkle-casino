import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder } from '@react-three/drei';
import * as THREE from 'three';

interface RouletteWheelProps {
  position: [number, number, number];
  scale?: number;
}

export function RouletteWheel({ position, scale = 1 }: RouletteWheelProps) {
  const wheelRef = useRef<THREE.Group>(null);
  const ballRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (wheelRef.current) {
      // Spin the wheel
      wheelRef.current.rotation.y += 0.02;
    }

    if (ballRef.current) {
      // Ball orbiting
      const time = state.clock.elapsedTime;
      const radius = 0.8;
      ballRef.current.position.x = Math.cos(time * 2) * radius;
      ballRef.current.position.z = Math.sin(time * 2) * radius;
      ballRef.current.position.y = Math.sin(time * 4) * 0.1;
    }
  });

  return (
    <group position={position} scale={scale}>
      <group ref={wheelRef} rotation={[Math.PI / 2, 0, 0]}>
        {/* Outer rim */}
        <Cylinder args={[1.2, 1.2, 0.3, 32]}>
          <meshStandardMaterial 
            color="#d4af37" 
            metalness={0.8} 
            roughness={0.2}
          />
        </Cylinder>

        {/* Inner wheel base */}
        <Cylinder args={[1, 1, 0.25, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#1a1a2e" 
            metalness={0.6} 
            roughness={0.4}
          />
        </Cylinder>

        {/* Red sections */}
        {Array.from({ length: 18 }, (_, i) => {
          const angle = (i * 2 * Math.PI) / 18;
          return (
            <mesh key={`red-${i}`} position={[Math.cos(angle) * 0.7, 0, Math.sin(angle) * 0.7]} rotation={[0, angle, 0]}>
              <boxGeometry args={[0.2, 0.3, 0.3]} />
              <meshStandardMaterial color="#ef4444" />
            </mesh>
          );
        })}

        {/* Black sections (offset) */}
        {Array.from({ length: 18 }, (_, i) => {
          const angle = (i * 2 * Math.PI) / 18 + Math.PI / 18;
          return (
            <mesh key={`black-${i}`} position={[Math.cos(angle) * 0.7, 0, Math.sin(angle) * 0.7]} rotation={[0, angle, 0]}>
              <boxGeometry args={[0.2, 0.3, 0.3]} />
              <meshStandardMaterial color="#1a1a2e" />
            </mesh>
          );
        })}

        {/* Center spinner */}
        <Cylinder args={[0.3, 0.3, 0.35, 16]}>
          <meshStandardMaterial 
            color="#d4af37" 
            metalness={0.9} 
            roughness={0.1}
            emissive="#d4af37"
            emissiveIntensity={0.2}
          />
        </Cylinder>
      </group>

      {/* Ball */}
      <mesh ref={ballRef} position={[0.8, 0, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color="#ffffff" 
          metalness={0.9} 
          roughness={0.1}
        />
      </mesh>

      {/* Support stand */}
      <Cylinder args={[0.15, 0.15, 0.8, 16]} position={[0, -0.5, 0]}>
        <meshStandardMaterial 
          color="#1a1a2e" 
          metalness={0.7} 
          roughness={0.3}
        />
      </Cylinder>
    </group>
  );
}
