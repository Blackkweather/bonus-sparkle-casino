'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createSoccerBallTexture,
  createBasketballTexture,
  createTennisBallTexture,
  createDiceTextures,
} from './realisticTextures';

const PARTICLE_COUNT = 200;

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.06;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#FDE68A"
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

const CURSOR_STRENGTH = 0;
const SMOOTH_TIME = 0.48;

/** Scale 0..1: object grows in when entering its segment, shrinks when leaving. Center only. */
function getScaleForStage(index: number, stage: number): number {
  if (stage < index - 1) return 0;
  if (stage < index) return stage - (index - 1);
  if (stage <= index + 1) return index + 1 - stage;
  return 0;
}

function MorphingObject({
  stage,
  mouseRef,
}: {
  stage: number;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const cursorRotRef = useRef({ x: 0, y: 0 });

  const textures = useMemo(() => {
    if (typeof document === 'undefined') return null;
    return {
      soccer: createSoccerBallTexture(),
      basketball: createBasketballTexture(),
      tennis: createTennisBallTexture(),
      diceFaces: createDiceTextures(),
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const { x: mx, y: my } = mouseRef.current;
    const targetX = my * CURSOR_STRENGTH;
    const targetY = mx * CURSOR_STRENGTH;
    const t = Math.min(1, delta / SMOOTH_TIME);
    cursorRotRef.current.x += (targetX - cursorRotRef.current.x) * t;
    cursorRotRef.current.y += (targetY - cursorRotRef.current.y) * t;
    const autoY = state.clock.elapsedTime * 0.45;
    groupRef.current.rotation.x = cursorRotRef.current.x;
    groupRef.current.rotation.y = autoY + cursorRotRef.current.y;
  });

  const s0 = getScaleForStage(0, stage);
  const s1 = getScaleForStage(1, stage);
  const s2 = getScaleForStage(2, stage);
  const s3 = getScaleForStage(3, stage);

  if (!textures) {
    return (
      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshStandardMaterial color="#8B5CF6" />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Stage 0: Soccer ball */}
      <group scale={s0}>
        <mesh>
          <sphereGeometry args={[1.2, 64, 64]} />
          <meshStandardMaterial map={textures.soccer} metalness={0.15} roughness={0.65} transparent opacity={s0} depthWrite={s0 > 0.5} />
        </mesh>
      </group>

      {/* Stage 1: Basketball */}
      <group scale={s1}>
        <mesh>
          <sphereGeometry args={[1.2, 64, 64]} />
          <meshStandardMaterial
            map={textures.basketball}
            metalness={0.08}
            roughness={0.82}
            transparent
            opacity={s1}
            depthWrite={s1 > 0.5}
          />
        </mesh>
      </group>

      {/* Stage 2: Tennis ball */}
      <group scale={s2}>
        <mesh>
          <sphereGeometry args={[1.2, 64, 64]} />
          <meshStandardMaterial map={textures.tennis} metalness={0.05} roughness={0.9} transparent opacity={s2} depthWrite={s2 > 0.5} />
        </mesh>
      </group>

      {/* Stage 3: Dice */}
      <group scale={s3}>
        <mesh>
          <boxGeometry args={[1.4, 1.4, 1.4]} />
          <meshStandardMaterial
            color="#f5f5f5"
            metalness={0.2}
            roughness={0.65}
            transparent
            opacity={s3}
            depthWrite={s3 > 0.5}
          />
        </mesh>
        {[
          { pos: [0.701, 0, 0] as [number, number, number], rot: [0, Math.PI / 2, 0] as [number, number, number] },
          { pos: [-0.701, 0, 0], rot: [0, -Math.PI / 2, 0] },
          { pos: [0, 0.701, 0], rot: [-Math.PI / 2, 0, 0] },
          { pos: [0, -0.701, 0], rot: [Math.PI / 2, 0, 0] },
          { pos: [0, 0, 0.701], rot: [0, 0, 0] },
          { pos: [0, 0, -0.701], rot: [0, Math.PI, 0] },
        ].map(({ pos, rot }, i) => (
          <mesh key={i} position={pos} rotation={rot}>
            <planeGeometry args={[1.38, 1.38]} />
            <meshStandardMaterial
              map={textures.diceFaces[i]}
              metalness={0.2}
              roughness={0.65}
              transparent
              opacity={s3}
              depthWrite={s3 > 0.5}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

interface MorphingSceneProps {
  morphStage: number;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

export function MorphingScene({ morphStage, mouseRef }: MorphingSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.4,
      }}
      className="absolute inset-0"
    >
      <ambientLight intensity={0.75} />
      <hemisphereLight args={['#a78bfa', '#0f172a', 0.6]} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[8, 8, 6]} intensity={2} color="#FDE68A" />
      <pointLight position={[-6, -6, 6]} intensity={1.2} color="#a78bfa" />
      <pointLight position={[0, 0, 8]} intensity={0.8} color="#ffffff" />
      <Particles />
      <MorphingObject stage={morphStage} mouseRef={mouseRef} />
    </Canvas>
  );
}
