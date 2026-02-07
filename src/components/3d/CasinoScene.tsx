import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Stars, Environment, Sparkles as DreiSparkles } from '@react-three/drei';
import { PokerChip } from './PokerChip';
import { FloatingCard } from './FloatingCard';
import { GoldCoins } from './GoldCoins';
import { SlotMachine } from './SlotMachine';
import { Dice } from './Dice';
import { RouletteWheel } from './RouletteWheel';

function Scene() {
  return (
    <>
      {/* Enhanced Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#8b5cf6" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#f59e0b" />
      <pointLight position={[0, -10, 5]} intensity={0.6} color="#10b981" />
      <spotLight 
        position={[0, 15, 0]} 
        angle={0.4} 
        penumbra={1} 
        intensity={1.2}
        color="#ffffff"
        castShadow
      />
      <spotLight 
        position={[-10, 5, 5]} 
        angle={0.3} 
        penumbra={1} 
        intensity={0.8}
        color="#8b5cf6"
      />

      {/* Stars background */}
      <Stars radius={150} depth={60} count={3000} factor={5} saturation={0} fade speed={1} />

      {/* Magical sparkles */}
      <DreiSparkles 
        count={50} 
        scale={10} 
        size={2} 
        speed={0.3} 
        color="#f59e0b"
        opacity={0.6}
      />

      {/* Main Slot Machine - Center */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
        <SlotMachine position={[0, 0, -4]} scale={0.8} />
      </Float>

      {/* Roulette Wheel - Right */}
      <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.2}>
        <RouletteWheel position={[5, -1, -5]} scale={0.6} />
      </Float>

      {/* Floating Poker Chips - Enhanced */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <PokerChip position={[-5, 2, -2]} color="#f59e0b" rotation={1.5} floatSpeed={0.8} />
      </Float>
      
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <PokerChip position={[6, 2, -1]} color="#ef4444" rotation={-1} floatSpeed={1.2} />
      </Float>
      
      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={1.2}>
        <PokerChip position={[-4, -2, -3]} color="#8b5cf6" rotation={0.8} floatSpeed={1} />
      </Float>
      
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.9}>
        <PokerChip position={[4, -1, -2]} color="#10b981" rotation={-1.2} floatSpeed={0.9} />
      </Float>

      <Float speed={2.2} rotationIntensity={0.4} floatIntensity={1}>
        <PokerChip position={[-6, 0, -4]} color="#d4af37" rotation={1} floatSpeed={1.1} />
      </Float>

      {/* Floating Dice */}
      <Dice position={[-6, 1, -3]} color="#ffffff" speed={0.8} />
      <Dice position={[6, -2, -3]} color="#ef4444" speed={1.2} />
      <Dice position={[-2, 3, -5]} color="#8b5cf6" speed={1} />

      {/* Floating Cards - Enhanced */}
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
        <FloatingCard position={[-7, 0, -1]} suit="♠" value="A" rotationOffset={0} />
      </Float>
      
      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.7}>
        <FloatingCard position={[7, -1, -2]} suit="♥" value="K" rotationOffset={2} />
      </Float>

      <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.65}>
        <FloatingCard position={[-5, -2, -2]} suit="♦" value="Q" rotationOffset={1} />
      </Float>

      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.75}>
        <FloatingCard position={[5, 1, -3]} suit="♣" value="J" rotationOffset={3} />
      </Float>

      {/* Gold Coins Falling - More coins */}
      <GoldCoins count={20} />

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
