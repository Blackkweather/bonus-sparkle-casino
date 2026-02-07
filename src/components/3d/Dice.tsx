import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface DiceProps {
  position: [number, number, number];
  color?: string;
  speed?: number;
}

export function Dice({ position, color = '#ffffff', speed = 1 }: DiceProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = position[1];

  useFrame((state) => {
    if (meshRef.current) {
      // Tumbling rotation
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.015 * speed;
      meshRef.current.rotation.z += 0.008 * speed;
      
      // Floating motion
      meshRef.current.position.y = initialY + Math.sin(state.clock.elapsedTime * speed) * 0.3;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <RoundedBox args={[0.6, 0.6, 0.6]} radius={0.05} smoothness={4}>
          <meshStandardMaterial 
            color={color} 
            metalness={0.3} 
            roughness={0.7}
          />
        </RoundedBox>
        
        {/* Dots on dice - simplified representation */}
        {/* Face 1 - one dot */}
        <mesh position={[0, 0, 0.31]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        
        {/* Face 2 - two dots */}
        <mesh position={[0.31, 0.1, 0.1]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <mesh position={[0.31, -0.1, -0.1]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>

        {/* Face 3 - three dots */}
        <mesh position={[-0.31, 0.1, 0.1]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <mesh position={[-0.31, 0, 0]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <mesh position={[-0.31, -0.1, -0.1]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
      </mesh>
    </group>
  );
}
