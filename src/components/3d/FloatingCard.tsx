import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';

interface FloatingCardProps {
  position: [number, number, number];
  suit: '♠' | '♥' | '♦' | '♣';
  value: string;
  rotationOffset?: number;
}

export function FloatingCard({ position, suit, value, rotationOffset = 0 }: FloatingCardProps) {
  const groupRef = useRef<THREE.Group>(null);
  const initialY = position[1];

  const suitColor = suit === '♥' || suit === '♦' ? '#ef4444' : '#1a1a2e';

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating
      groupRef.current.position.y = initialY + Math.sin(state.clock.elapsedTime * 0.8 + rotationOffset) * 0.3;
      
      // Slight rotation
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3 + rotationOffset) * 0.2;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.4 + rotationOffset) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Card body */}
      <RoundedBox args={[1.4, 2, 0.05]} radius={0.08} smoothness={4}>
        <meshStandardMaterial 
          color="#ffffff" 
          metalness={0.1} 
          roughness={0.3}
        />
      </RoundedBox>
      
      {/* Suit symbol - top left */}
      <Text
        position={[-0.45, 0.7, 0.03]}
        fontSize={0.3}
        color={suitColor}
        anchorX="center"
        anchorY="middle"
      >
        {suit}
      </Text>
      
      {/* Value - top left */}
      <Text
        position={[-0.45, 0.4, 0.03]}
        fontSize={0.25}
        color={suitColor}
        anchorX="center"
        anchorY="middle"
        font="/fonts/Inter-Bold.woff"
      >
        {value}
      </Text>
      
      {/* Center suit - larger */}
      <Text
        position={[0, 0, 0.03]}
        fontSize={0.6}
        color={suitColor}
        anchorX="center"
        anchorY="middle"
      >
        {suit}
      </Text>
      
      {/* Bottom right (inverted) */}
      <Text
        position={[0.45, -0.7, 0.03]}
        fontSize={0.3}
        color={suitColor}
        anchorX="center"
        anchorY="middle"
        rotation={[0, 0, Math.PI]}
      >
        {suit}
      </Text>
      
      <Text
        position={[0.45, -0.4, 0.03]}
        fontSize={0.25}
        color={suitColor}
        anchorX="center"
        anchorY="middle"
        rotation={[0, 0, Math.PI]}
        font="/fonts/Inter-Bold.woff"
      >
        {value}
      </Text>
    </group>
  );
}
