import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder } from '@react-three/drei';
import * as THREE from 'three';

interface PokerChipProps {
  position: [number, number, number];
  color: string;
  rotation?: number;
  floatSpeed?: number;
  floatRange?: number;
}

export function PokerChip({ 
  position, 
  color, 
  rotation = 1, 
  floatSpeed = 1,
  floatRange = 0.5 
}: PokerChipProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = position[1];

  useFrame((state) => {
    if (meshRef.current) {
      // Rotate the chip
      meshRef.current.rotation.y += 0.01 * rotation;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      
      // Float up and down
      meshRef.current.position.y = initialY + Math.sin(state.clock.elapsedTime * floatSpeed) * floatRange;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        {/* Main chip body */}
        <Cylinder args={[0.8, 0.8, 0.15, 32]}>
          <meshStandardMaterial 
            color={color} 
            metalness={0.6} 
            roughness={0.3}
            emissive={color}
            emissiveIntensity={0.1}
          />
        </Cylinder>
        
        {/* Edge detail - white stripes */}
        <Cylinder args={[0.85, 0.85, 0.1, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#ffffff" 
            metalness={0.3} 
            roughness={0.5}
            transparent
            opacity={0.3}
          />
        </Cylinder>
        
        {/* Center circle */}
        <Cylinder args={[0.4, 0.4, 0.16, 32]}>
          <meshStandardMaterial 
            color="#1a1a2e" 
            metalness={0.8} 
            roughness={0.2}
          />
        </Cylinder>
      </mesh>
    </group>
  );
}
