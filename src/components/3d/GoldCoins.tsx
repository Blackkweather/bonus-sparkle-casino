import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder } from '@react-three/drei';
import * as THREE from 'three';

interface CoinProps {
  position: [number, number, number];
  speed: number;
  delay: number;
}

function Coin({ position, speed, delay }: CoinProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const startY = 8;
  const endY = -8;

  useFrame((state) => {
    if (meshRef.current) {
      const time = (state.clock.elapsedTime + delay) * speed;
      const y = startY - ((time % 16) * 1);
      
      meshRef.current.position.y = y > endY ? y : startY;
      meshRef.current.rotation.y += 0.05;
      meshRef.current.rotation.x = Math.sin(time) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={[position[0], startY, position[2]]}>
      <Cylinder args={[0.2, 0.2, 0.05, 16]}>
        <meshStandardMaterial 
          color="#f59e0b" 
          metalness={0.9} 
          roughness={0.1}
          emissive="#f59e0b"
          emissiveIntensity={0.2}
        />
      </Cylinder>
    </mesh>
  );
}

export function GoldCoins({ count = 15 }: { count?: number }) {
  const coins = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 12,
        0,
        (Math.random() - 0.5) * 6 - 2,
      ] as [number, number, number],
      speed: 0.3 + Math.random() * 0.4,
      delay: Math.random() * 10,
    }));
  }, [count]);

  return (
    <group>
      {coins.map((coin, i) => (
        <Coin key={i} {...coin} />
      ))}
    </group>
  );
}
