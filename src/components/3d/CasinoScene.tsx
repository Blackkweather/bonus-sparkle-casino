import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Stars, Environment } from '@react-three/drei';
import { PokerChip } from './PokerChip';
import { FloatingCard } from './FloatingCard';
import { GoldCoins } from './GoldCoins';

function Scene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#f59e0b" />
      <spotLight 
        position={[0, 10, 0]} 
        angle={0.3} 
        penumbra={1} 
        intensity={0.8}
        color="#ffffff"
      />

      {/* Stars background */}
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />

      {/* Floating Poker Chips */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <PokerChip position={[-4, 1, -2]} color="#f59e0b" rotation={1.5} floatSpeed={0.8} />
      </Float>
      
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <PokerChip position={[4, 2, -1]} color="#ef4444" rotation={-1} floatSpeed={1.2} />
      </Float>
      
      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={1.2}>
        <PokerChip position={[-3, -1, -3]} color="#8b5cf6" rotation={0.8} floatSpeed={1} />
      </Float>
      
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.9}>
        <PokerChip position={[3, 0, -2]} color="#10b981" rotation={-1.2} floatSpeed={0.9} />
      </Float>

      {/* Floating Cards */}
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
        <FloatingCard position={[-5, 0.5, -1]} suit="♠" value="A" rotationOffset={0} />
      </Float>
      
      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.7}>
        <FloatingCard position={[5, -0.5, -2]} suit="♥" value="K" rotationOffset={2} />
      </Float>

      {/* Gold Coins Falling */}
      <GoldCoins count={12} />

      {/* Environment for reflections */}
      <Environment preset="night" />
    </>
  );
}

export function CasinoScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
