import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import * as THREE from 'three';

// Diamond Dust particle effect
function DiamondDust() {
  const ref = useRef<THREE.Points>(null);
  const [sphere] = useState(() => {
    const positions = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      const r = 1.5 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#fff"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

// Floating diamonds
function FloatingDiamonds() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 2 + Math.random() * 0.5;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              Math.sin(i * 0.5) * 0.5,
              Math.sin(angle) * radius
            ]}
            scale={0.05 + Math.random() * 0.05}
          >
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#d4a5b1"
              emissiveIntensity={0.5}
              roughness={0}
              metalness={1}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function CatalogIntro() {
  const [, setLocation] = useLocation();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen bg-[#050505] overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <DiamondDust />
          <FloatingDiamonds />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#d4a5b1" />
        </Canvas>
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#050505_70%)] z-5" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mb-8"
          >
            <div className="w-24 h-24 mx-auto rounded-full border-2 border-[#d4a5b1]/30 flex items-center justify-center backdrop-blur-sm bg-white/5">
              <span className="text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#d4a5b1] to-[#8e5e68]">N</span>
            </div>
          </motion.div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 tracking-widest uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
            Nurten 2026
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg md:text-xl text-rose-100/80 tracking-[0.3em] uppercase">
            World's Most Advanced Digital Diamond Catalog
          </p>

          {/* Quantum Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="flex items-center justify-center gap-4 text-xs text-white/40 tracking-widest uppercase"
          >
            <span>Quantum AI</span>
            <span className="w-1 h-1 rounded-full bg-[#d4a5b1]" />
            <span>8K WebGPU</span>
            <span className="w-1 h-1 rounded-full bg-[#d4a5b1]" />
            <span>Femto-Sync</span>
          </motion.div>
        </motion.div>

        {/* Enter Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          whileHover={{ scale: 1.05, borderColor: "rgba(212, 165, 177, 0.8)" }}
          onClick={() => setLocation('/catalog/portal')}
          className="mt-16 px-12 py-4 border border-white/20 text-white tracking-widest uppercase text-sm backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all duration-500 pointer-events-auto cursor-pointer"
        >
          Enter Experience
        </motion.button>

        {/* Skip to Shop */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          onClick={() => setLocation('/koleksiyonlar')}
          className="mt-4 text-white/30 text-xs tracking-widest uppercase hover:text-white/60 transition-colors pointer-events-auto cursor-pointer"
        >
          Skip to Collections →
        </motion.button>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent z-5" />
    </div>
  );
}
