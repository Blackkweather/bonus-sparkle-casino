import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface SlotMachineProps {
  position: [number, number, number];
  scale?: number;
}

export function SlotMachine({ position, scale = 1 }: SlotMachineProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reel1 = useRef<THREE.Mesh>(null);
  const reel2 = useRef<THREE.Mesh>(null);
  const reel3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }

    // Spin the reels at different speeds
    if (reel1.current) reel1.current.rotation.x += 0.05;
    if (reel2.current) reel2.current.rotation.x += 0.08;
    if (reel3.current) reel3.current.rotation.x += 0.06;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Main body */}
      <RoundedBox args={[2, 3, 1]} radius={0.1}>
        <meshStandardMaterial 
          color="#8b5cf6" 
          metalness={0.7} 
          roughness={0.3}
          emissive="#8b5cf6"
          emissiveIntensity={0.2}
        />
      </RoundedBox>

      {/* Screen */}
      <Box args={[1.8, 1.2, 0.05]} position={[0, 0.4, 0.51]}>
        <meshStandardMaterial 
          color="#1a1a2e" 
          metalness={0.9} 
          roughness={0.1}
        />
      </Box>

      {/* Reels */}
      <mesh ref={reel1} position={[-0.5, 0.4, 0.52]}>
        <cylinderGeometry args={[0.2, 0.2, 1, 16]} />
        <meshStandardMaterial 
          color="#f59e0b" 
          metalness={0.5} 
          roughness={0.5}
        />
      </mesh>

      <mesh ref={reel2} position={[0, 0.4, 0.52]}>
        <cylinderGeometry args={[0.2, 0.2, 1, 16]} />
        <meshStandardMaterial 
          color="#ef4444" 
          metalness={0.5} 
          roughness={0.5}
        />
      </mesh>

      <mesh ref={reel3} position={[0.5, 0.4, 0.52]}>
        <cylinderGeometry args={[0.2, 0.2, 1, 16]} />
        <meshStandardMaterial 
          color="#10b981" 
          metalness={0.5} 
          roughness={0.5}
        />
      </mesh>

      {/* Lever */}
      <group position={[1.2, 0, 0]}>
        <Box args={[0.1, 0.8, 0.1]} position={[0, -0.4, 0]}>
          <meshStandardMaterial color="#ef4444" metalness={0.6} roughness={0.4} />
        </Box>
        <mesh position={[0, 0.1, 0]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial 
            color="#ef4444" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#ef4444"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>

      {/* Coin slot */}
      <Box args={[0.4, 0.05, 0.05]} position={[0, -0.8, 0.51]}>
        <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
      </Box>

      {/* Payout tray */}
      <Box args={[1.2, 0.1, 0.3]} position={[0, -1.3, 0.4]}>
        <meshStandardMaterial 
          color="#f59e0b" 
          metalness={0.8} 
          roughness={0.2}
        />
      </Box>

      {/* Decorative lights */}
      <mesh position={[-0.7, 1.2, 0.51]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color="#f59e0b" 
          emissive="#f59e0b"
          emissiveIntensity={0.8}
        />
      </mesh>
      <mesh position={[0, 1.2, 0.51]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color="#ef4444" 
          emissive="#ef4444"
          emissiveIntensity={0.8}
        />
      </mesh>
      <mesh position={[0.7, 1.2, 0.51]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color="#10b981" 
          emissive="#10b981"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}
