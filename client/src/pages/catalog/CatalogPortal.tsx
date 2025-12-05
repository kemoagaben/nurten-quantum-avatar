import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { Diamond, Sparkles, Heart, Sun, Droplets, Infinity, Palette, Shield } from 'lucide-react';

// Rotating portal ring
function PortalRing() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={meshRef}>
        <torusGeometry args={[2, 0.1, 16, 100]} />
        <meshStandardMaterial
          color="#d4a5b1"
          emissive="#d4a5b1"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
      {/* Inner ring */}
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[1.5, 0.05, 16, 100]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={0.2}
          roughness={0.1}
          metalness={1}
          transparent
          opacity={0.5}
        />
      </mesh>
    </Float>
  );
}

// Collection data
const collections = [
  { id: 1, name: 'Aşk ve Şans', nameEn: 'Love & Luck', icon: Diamond, color: '#50C878', slug: 'ask-ve-sans' },
  { id: 2, name: 'Doğaya Dönüş', nameEn: 'Return to Nature', icon: Sparkles, color: '#228B22', slug: 'dogaya-donus' },
  { id: 3, name: 'Tutkunun Rengi', nameEn: 'Color of Passion', icon: Heart, color: '#DC143C', slug: 'tutkunun-rengi' },
  { id: 4, name: 'Güneşin Sıcaklığı', nameEn: 'Warmth of Sun', icon: Sun, color: '#FFD700', slug: 'gunesin-sicakligi' },
  { id: 5, name: 'Suyun Sesi', nameEn: 'Sound of Water', icon: Droplets, color: '#00CED1', slug: 'suyun-sesi' },
  { id: 6, name: 'Zamansız Aşk', nameEn: 'Timeless Love', icon: Infinity, color: '#E6E6FA', slug: 'zamansiz-ask' },
  { id: 7, name: 'Hayata Renk Kat', nameEn: 'Add Color to Life', icon: Palette, color: '#FF69B4', slug: 'hayata-renk-kat' },
  { id: 8, name: 'Sevginin Koruyucu Gücü', nameEn: 'Protective Power', icon: Shield, color: '#9370DB', slug: 'sevginin-koruyucu-gucu' },
];

export default function CatalogPortal() {
  const [, setLocation] = useLocation();
  const [hoveredSet, setHoveredSet] = useState<number | null>(null);

  return (
    <div className="relative w-full h-screen bg-[#050505] overflow-hidden flex items-center justify-center">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a0b0e] via-[#050505] to-[#050505]" />

      {/* 3D Portal */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#d4a5b1" />
          <PortalRing />
          <Environment preset="city" />
        </Canvas>
      </div>

      {/* Center Content */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 flex items-center justify-center"
      >
        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <h2 className="text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-b from-[#d4a5b1] to-[#8e5e68] tracking-[0.2em] uppercase">
              Select Set
            </h2>
            {hoveredSet && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-white/60 text-sm"
              >
                {collections[hoveredSet - 1]?.name}
              </motion.p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Orbiting Sets */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {collections.map((collection, index) => {
          const angle = (index * 360) / 8;
          const Icon = collection.icon;
          
          return (
            <div 
              key={collection.id}
              className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <motion.button
                whileHover={{ scale: 1.2 }}
                onHoverStart={() => setHoveredSet(collection.id)}
                onHoverEnd={() => setHoveredSet(null)}
                onClick={() => setLocation(`/catalog/set/${collection.slug}`)}
                className="pointer-events-auto cursor-pointer group relative"
                style={{ transform: `translateY(-280px) rotate(-${angle}deg)` }}
              >
                <div 
                  className="w-16 h-16 rounded-full border border-white/20 backdrop-blur-sm bg-white/5 flex items-center justify-center group-hover:border-[#d4a5b1] group-hover:shadow-[0_0_30px_rgba(212,165,177,0.3)] transition-all duration-500"
                  style={{ 
                    boxShadow: hoveredSet === collection.id ? `0 0 30px ${collection.color}40` : undefined 
                  }}
                >
                  <Icon 
                    className="w-6 h-6 text-white/70 group-hover:text-white transition-colors" 
                    style={{ color: hoveredSet === collection.id ? collection.color : undefined }}
                  />
                </div>
                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-4 text-[10px] uppercase tracking-[0.15em] text-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 whitespace-nowrap">
                  {collection.nameEn}
                </span>
              </motion.button>
            </div>
          );
        })}
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-8">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          onClick={() => setLocation('/catalog')}
          className="text-white/40 text-xs tracking-widest uppercase hover:text-white/80 transition-colors"
        >
          ← Back
        </motion.button>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          onClick={() => setLocation('/catalog/customize')}
          className="text-white/40 text-xs tracking-widest uppercase hover:text-white/80 transition-colors"
        >
          Customize →
        </motion.button>
      </div>

      {/* AI Assistant Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => setLocation('/asistan')}
        className="absolute bottom-8 right-8 z-30 w-14 h-14 rounded-full border border-[#d4a5b1]/30 backdrop-blur-sm bg-[#d4a5b1]/10 flex items-center justify-center hover:bg-[#d4a5b1]/20 transition-all group"
      >
        <span className="text-2xl">✨</span>
        <span className="absolute right-full mr-4 text-xs text-white/40 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          AI Assistant
        </span>
      </motion.button>
    </div>
  );
}
