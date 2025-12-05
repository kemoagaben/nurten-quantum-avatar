import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { ArrowLeft, Check, Sparkles, RotateCcw } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// 3D Ring with customizable materials
function CustomRing({ metalColor, gemColor }: { metalColor: string; gemColor: string }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={groupRef}>
        {/* Ring band */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1, 0.2, 32, 100]} />
          <meshStandardMaterial
            color={metalColor}
            roughness={0.1}
            metalness={1}
            envMapIntensity={1.5}
          />
        </mesh>
        
        {/* Main gem */}
        <mesh position={[0, 0.6, 0]} scale={0.5}>
          <octahedronGeometry args={[1, 2]} />
          <meshPhysicalMaterial
            color={gemColor}
            roughness={0}
            metalness={0.1}
            transmission={0.8}
            thickness={0.3}
            envMapIntensity={2}
            clearcoat={1}
          />
        </mesh>
        
        {/* Side gems */}
        {[-0.5, 0.5].map((x, i) => (
          <mesh key={i} position={[x, 0.35, 0]} scale={0.2}>
            <octahedronGeometry args={[1, 1]} />
            <meshPhysicalMaterial
              color={gemColor}
              roughness={0}
              metalness={0.1}
              transmission={0.7}
              thickness={0.2}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

// Metal options
const metals = [
  { id: 'rose', name: 'Rose Gold', nameTr: 'Rose Altın', color: '#d4a5b1', karat: '18K' },
  { id: 'yellow', name: 'Yellow Gold', nameTr: 'Sarı Altın', color: '#eecf5d', karat: '18K' },
  { id: 'white', name: 'White Gold', nameTr: 'Beyaz Altın', color: '#e6e6e6', karat: '18K' },
  { id: 'platinum', name: 'Platinum', nameTr: 'Platin', color: '#a0a0a0', karat: '950' }
];

// Gem options
const gems = [
  { id: 'diamond', name: 'Diamond', nameTr: 'Pırlanta', color: '#ffffff', priceMultiplier: 1 },
  { id: 'ruby', name: 'Ruby', nameTr: 'Yakut', color: '#DC143C', priceMultiplier: 0.8 },
  { id: 'emerald', name: 'Emerald', nameTr: 'Zümrüt', color: '#50C878', priceMultiplier: 0.7 },
  { id: 'sapphire', name: 'Sapphire', nameTr: 'Safir', color: '#0066CC', priceMultiplier: 0.75 },
  { id: 'aquamarine', name: 'Aquamarine', nameTr: 'Akuamarin', color: '#00CED1', priceMultiplier: 0.5 },
  { id: 'amethyst', name: 'Amethyst', nameTr: 'Ametist', color: '#9370DB', priceMultiplier: 0.4 }
];

// Ring sizes
const ringSizes = ['48', '50', '52', '54', '56', '58', '60'];

export default function CustomizationStudio() {
  const [, setLocation] = useLocation();
  const [metal, setMetal] = useState('rose');
  const [gem, setGem] = useState('diamond');
  const [engraving, setEngraving] = useState('');
  const [ringSize, setRingSize] = useState('54');
  const [carat, setCarat] = useState(1);

  const selectedMetal = metals.find(m => m.id === metal)!;
  const selectedGem = gems.find(g => g.id === gem)!;
  
  // Calculate price
  const basePrice = 2500;
  const caratPrice = carat * 3000;
  const totalPrice = Math.round((basePrice + caratPrice) * selectedGem.priceMultiplier);

  return (
    <div className="w-full h-screen bg-[#050505] text-white overflow-hidden flex">
      {/* Left Panel - Controls */}
      <div className="w-[420px] backdrop-blur-md bg-black/40 h-full p-10 z-10 border-r border-white/10 flex flex-col overflow-y-auto">
        <div className="mb-10">
          <Link href="/catalog/portal">
            <button className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-50 hover:opacity-100 mb-8 transition-opacity">
              <ArrowLeft size={14} /> Koleksiyona Dön
            </button>
          </Link>
          <h1 className="text-4xl font-serif mb-2">Hikayenizi Tasarlayın</h1>
          <p className="text-white/50 italic">Sizin kadar benzersiz bir parça yaratın.</p>
        </div>

        <div className="space-y-8 flex-1 pr-2">
          
          {/* Metal Selection */}
          <section>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4">Metal Seçimi</h3>
            <div className="grid grid-cols-2 gap-3">
              {metals.map((m) => (
                <button 
                  key={m.id}
                  onClick={() => setMetal(m.id)}
                  className={`p-4 border transition-all duration-300 text-left group relative overflow-hidden rounded-lg ${metal === m.id ? 'border-[#d4a5b1] bg-white/5' : 'border-white/10 hover:border-white/30'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full border border-white/20" style={{ backgroundColor: m.color }} />
                    <div>
                      <span className="text-sm uppercase tracking-wider block">{m.nameTr}</span>
                      <span className="text-[10px] text-white/40">{m.karat}</span>
                    </div>
                  </div>
                  {metal === m.id && <div className="absolute top-2 right-2"><Check size={12} className="text-[#d4a5b1]" /></div>}
                </button>
              ))}
            </div>
          </section>

          {/* Gem Selection */}
          <section>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4">Taş Seçimi</h3>
            <div className="grid grid-cols-3 gap-3">
              {gems.map((g) => (
                <button 
                  key={g.id}
                  onClick={() => setGem(g.id)}
                  className={`p-3 border transition-all duration-300 text-center group relative overflow-hidden rounded-lg ${gem === g.id ? 'border-[#d4a5b1] bg-white/5' : 'border-white/10 hover:border-white/30'}`}
                >
                  <div 
                    className="w-6 h-6 mx-auto rounded-full mb-2 border border-white/20" 
                    style={{ backgroundColor: g.color, boxShadow: `0 0 15px ${g.color}40` }} 
                  />
                  <span className="text-[11px] uppercase tracking-wider block">{g.nameTr}</span>
                  {gem === g.id && <div className="absolute top-1 right-1"><Check size={10} className="text-[#d4a5b1]" /></div>}
                </button>
              ))}
            </div>
          </section>

          {/* Carat Selection */}
          <section>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4">Karat: {carat.toFixed(2)}</h3>
            <input 
              type="range"
              min="0.5"
              max="3"
              step="0.25"
              value={carat}
              onChange={(e) => setCarat(parseFloat(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#d4a5b1]"
            />
            <div className="flex justify-between text-[10px] text-white/30 mt-2">
              <span>0.50 ct</span>
              <span>3.00 ct</span>
            </div>
          </section>

          {/* Ring Size */}
          <section>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4">Yüzük Ölçüsü</h3>
            <div className="flex gap-2 flex-wrap">
              {ringSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setRingSize(size)}
                  className={`w-10 h-10 rounded-full border text-sm transition-all ${ringSize === size ? 'border-[#d4a5b1] bg-[#d4a5b1]/20 text-white' : 'border-white/20 text-white/50 hover:border-white/40'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </section>

          {/* Engraving */}
          <section>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4">Gravür (Opsiyonel)</h3>
            <input 
              type="text" 
              value={engraving}
              onChange={(e) => setEngraving(e.target.value)}
              placeholder="Mesajınızı yazın..." 
              className="w-full bg-transparent border-b border-white/20 py-2 font-serif text-xl focus:outline-none focus:border-[#d4a5b1] placeholder:text-white/20"
              maxLength={20}
            />
            <div className="text-right text-[10px] text-white/30 mt-2">{engraving.length}/20</div>
          </section>

        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-white/10 mt-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs uppercase tracking-widest text-white/50">Tahmini Toplam</span>
            <span className="text-2xl font-serif">€{totalPrice.toLocaleString()}</span>
          </div>
          <button 
            onClick={() => setLocation('/checkout')}
            className="w-full py-4 bg-[#d4a5b1] text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-all rounded-lg flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Siparişi İncele
          </button>
        </div>
      </div>

      {/* Right Panel - Live Preview */}
      <div className="flex-1 bg-[#080808] relative">
        <Canvas shadows camera={{ position: [0, 0, 4], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <pointLight position={[-5, 5, 5]} intensity={0.5} color={selectedGem.color} />
          
          <CustomRing metalColor={selectedMetal.color} gemColor={selectedGem.color} />
          
          <OrbitControls 
            enableZoom={true} 
            enablePan={false}
            minDistance={2}
            maxDistance={6}
            autoRotate
            autoRotateSpeed={0.5}
          />
          <Environment preset="studio" />
        </Canvas>

        {/* Preview Label */}
        <div className="absolute top-12 right-12">
          <h2 className="font-serif text-6xl text-white/5 select-none uppercase tracking-widest">Preview</h2>
        </div>
        
        {/* Engraving Preview */}
        {engraving && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 backdrop-blur-md bg-black/30 px-8 py-4 rounded-lg border border-white/10"
          >
            <p className="font-serif text-2xl text-[#d4a5b1] italic">"{engraving}"</p>
          </motion.div>
        )}

        {/* Reset Button */}
        <button 
          onClick={() => {
            setMetal('rose');
            setGem('diamond');
            setEngraving('');
            setCarat(1);
            setRingSize('54');
          }}
          className="absolute bottom-8 right-8 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <RotateCcw className="w-5 h-5 text-white/60" />
        </button>

        {/* Specs Display */}
        <div className="absolute bottom-8 left-8 space-y-2">
          <div className="flex items-center gap-3 text-sm">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedMetal.color }} />
            <span className="text-white/60">{selectedMetal.nameTr} {selectedMetal.karat}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedGem.color }} />
            <span className="text-white/60">{selectedGem.nameTr} {carat.toFixed(2)} ct</span>
          </div>
          <div className="text-white/40 text-xs">
            Ölçü: {ringSize}
          </div>
        </div>
      </div>
    </div>
  );
}
