import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRoute, useLocation } from 'wouter';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowLeft, ArrowRight, Heart, ShoppingBag, Eye, RotateCcw, ZoomIn, Sparkles, Play, Pause } from 'lucide-react';
import CatalogNavigation from '@/components/catalog/CatalogNavigation';
import { trpc } from '@/lib/trpc';

// 3D Diamond component
function Diamond3D({ color = '#ffffff', isHovered = false }: { color?: string; isHovered?: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={isHovered ? 1.1 : 1}>
        <octahedronGeometry args={[1, 2]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0}
          metalness={0.1}
          transmission={0.9}
          thickness={0.5}
          envMapIntensity={2}
          clearcoat={1}
          clearcoatRoughness={0}
        />
      </mesh>
      {/* Inner glow */}
      <mesh scale={0.8}>
        <octahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </mesh>
    </Float>
  );
}

// Ring 3D component
function Ring3D({ metalColor = '#d4a5b1', gemColor = '#ffffff' }: { metalColor?: string; gemColor?: string }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
      <group ref={groupRef}>
        {/* Ring band */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1, 0.15, 32, 100]} />
          <meshStandardMaterial
            color={metalColor}
            roughness={0.1}
            metalness={1}
            envMapIntensity={1.5}
          />
        </mesh>
        {/* Gem */}
        <mesh position={[0, 0.5, 0]} scale={0.4}>
          <octahedronGeometry args={[1, 2]} />
          <meshPhysicalMaterial
            color={gemColor}
            roughness={0}
            metalness={0.1}
            transmission={0.8}
            thickness={0.3}
            envMapIntensity={2}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Collection mapping with model images
const collectionMap: Record<string, { 
  id: number; 
  name: string; 
  nameEn: string; 
  color: string; 
  description: string;
  modelImage: string;
  jewelryImages: string[];
}> = {
  'ask-ve-sans': { 
    id: 1, 
    name: 'Aşk ve Şans', 
    nameEn: 'Love & Luck', 
    color: '#50C878', 
    description: 'Yeşil kuvars ve zümrüt taşlarıyla şansı ve aşkı simgeler.',
    modelImage: '/images/grok_image_phsx5r.jpg',
    jewelryImages: ['/images/grok_image_xkd3po3.jpg', '/images/grok_image_qceoqt.jpg']
  },
  'dogaya-donus': { 
    id: 2, 
    name: 'Doğaya Dönüş', 
    nameEn: 'Return to Nature', 
    color: '#228B22', 
    description: 'Doğanın huzurunu yansıtan organik tasarımlar.',
    modelImage: '/images/grok_image_v6548b.jpg',
    jewelryImages: ['/images/grok_image_6sr3nw.jpg', '/images/grok_image_xjjyecs.jpg']
  },
  'tutkunun-rengi': { 
    id: 3, 
    name: 'Tutkunun Rengi', 
    nameEn: 'Color of Passion', 
    color: '#DC143C', 
    description: 'Yakut ve kırmızı taşlarla tutkunun ateşi.',
    modelImage: '/images/grok_image_xxd2674.jpg',
    jewelryImages: ['/images/grok_image_do4o8h.jpg', '/images/grok_image_a5ntdl.jpg']
  },
  'gunesin-sicakligi': { 
    id: 4, 
    name: 'Güneşin Sıcaklığı', 
    nameEn: 'Warmth of Sun', 
    color: '#FFD700', 
    description: 'Altın ve sitrin taşlarıyla güneşin enerjisi.',
    modelImage: '/images/grok_image_dj28wd.jpg',
    jewelryImages: ['/images/grok_image_hg3xvv.jpg', '/images/grok_image_xnn8ix2.jpg']
  },
  'suyun-sesi': { 
    id: 5, 
    name: 'Suyun Sesi', 
    nameEn: 'Sound of Water', 
    color: '#00CED1', 
    description: 'Akuamarin ve turkuaz ile suyun sakinliği.',
    modelImage: '/images/grok_image_xc5x3um.jpg',
    jewelryImages: ['/images/grok_image_x5o2g8c.jpg', '/images/grok_image_mdnldf.jpg']
  },
  'zamansiz-ask': { 
    id: 6, 
    name: 'Zamansız Aşk', 
    nameEn: 'Timeless Love', 
    color: '#E6E6FA', 
    description: 'Pırlanta ve beyaz taşlarla sonsuz aşk.',
    modelImage: '/images/grok_image_xx61imp.jpg',
    jewelryImages: ['/images/grok_image_xq7e825-1.jpg', '/images/grok_image_t1oe7n.jpg']
  },
  'hayata-renk-kat': { 
    id: 7, 
    name: 'Hayata Renk Kat', 
    nameEn: 'Add Color to Life', 
    color: '#FF69B4', 
    description: 'Çok renkli taşlarla hayatın canlılığı.',
    modelImage: '/images/grok_image_xx259s5.jpg',
    jewelryImages: ['/images/grok_image_phsx5r.jpg', '/images/grok_image_xkd3po3.jpg']
  },
  'sevginin-koruyucu-gucu': { 
    id: 8, 
    name: 'Sevginin Koruyucu Gücü', 
    nameEn: 'Protective Power', 
    color: '#9370DB', 
    description: 'Ametist ve mor taşlarla koruyucu enerji.',
    modelImage: '/images/grok_image_qceoqt.jpg',
    jewelryImages: ['/images/grok_image_v6548b.jpg', '/images/grok_image_6sr3nw.jpg']
  },
};

export default function CatalogSet() {
  const [match, params] = useRoute('/catalog/set/:slug');
  const [, setLocation] = useLocation();
  const slug = params?.slug || 'ask-ve-sans';
  const collection = collectionMap[slug] || collectionMap['ask-ve-sans'];
  
  const [selectedProduct, setSelectedProduct] = useState(0);
  const [viewMode, setViewMode] = useState<'model' | 'product'>('model');
  const [isARMode, setIsARMode] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Fetch products for this collection
  const { data: products } = trpc.product.byCollection.useQuery({ collectionId: collection.id });

  const currentProduct = products?.[selectedProduct];

  return (
    <div className="w-full h-screen bg-[#050505] text-white overflow-hidden flex">
      {/* Left Navigation */}
      <CatalogNavigation currentSlug={slug} />

      {/* Main Content - Split View */}
      <div className="flex-1 flex relative ml-24">
        
        {/* Left Panel - Model/Ambient View */}
        <motion.div 
          className="relative w-1/2 h-full overflow-hidden border-r border-white/5"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Background gradient */}
          <div 
            className="absolute inset-0 opacity-30"
            style={{ 
              background: `radial-gradient(circle at 30% 50%, ${collection.color}40 0%, transparent 50%)` 
            }}
          />
          
          {/* Model Image with Ken Burns Effect */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={slug}
              className="absolute inset-0"
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ 
                scale: isPlaying ? [1, 1.05, 1] : 1, 
                opacity: 1 
              }}
              exit={{ opacity: 0 }}
              transition={{ 
                scale: { duration: 20, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 0.5 }
              }}
            >
              <img 
                src={collection.modelImage}
                alt={collection.name}
                className="w-full h-full object-cover"
                onLoad={() => setImageLoaded(true)}
              />
              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              
              {/* Sparkle effects */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 3,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          
          {/* Collection Info */}
          <div className="absolute bottom-0 left-0 p-12 bg-gradient-to-t from-black via-black/80 to-transparent w-full">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <h2 className="text-5xl font-serif mb-4" style={{ color: collection.color }}>
                {collection.name}
              </h2>
              <p className="text-xl text-white/70 max-w-md italic font-light">
                "{collection.description}"
              </p>
            </motion.div>
          </div>
          
          {/* Play/Pause Button */}
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute top-8 right-8 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors backdrop-blur-sm"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          
          {/* View Mode Toggle */}
          <button 
            onClick={() => setViewMode(viewMode === 'model' ? 'product' : 'model')}
            className="absolute top-1/2 left-8 -translate-y-1/2 -rotate-90 origin-left text-xs tracking-[0.3em] uppercase text-white/30 hover:text-[#d4a5b1] transition-colors"
          >
            MOTION PORTRAIT
          </button>
        </motion.div>

        {/* Right Panel - Product View */}
        <motion.div 
          className="relative w-1/2 h-full bg-[#080808]"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Product Specs */}
          <div className="absolute top-12 right-12 z-20 flex gap-8">
            <div className="text-right">
              <h3 className="text-xs text-white/40 tracking-widest uppercase">Carat</h3>
              <p className="text-2xl font-serif">2.45</p>
            </div>
            <div className="text-right">
              <h3 className="text-xs text-white/40 tracking-widest uppercase">Clarity</h3>
              <p className="text-2xl font-serif">VVS1</p>
            </div>
            <div className="text-right">
              <h3 className="text-xs text-white/40 tracking-widest uppercase">Cut</h3>
              <p className="text-2xl font-serif">Ideal</p>
            </div>
          </div>

          {/* 3D Viewer */}
          <div className="w-full h-[65%] relative cursor-move">
            <Canvas shadows camera={{ position: [0, 0, 4], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
              <pointLight position={[-10, -10, -10]} intensity={0.5} color={collection.color} />
              
              <Ring3D metalColor="#d4a5b1" gemColor={collection.color} />
              
              <OrbitControls 
                enableZoom={true} 
                enablePan={false}
                minDistance={2}
                maxDistance={8}
              />
              <Environment preset="studio" />
            </Canvas>

            {/* 3D Controls */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4">
              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
                <RotateCcw className="w-4 h-4 text-white/60" />
              </button>
              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
                <ZoomIn className="w-4 h-4 text-white/60" />
              </button>
              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Eye className="w-4 h-4 text-white/60" />
              </button>
            </div>
          </div>

          {/* Product Info & Actions */}
          <div className="absolute bottom-0 left-0 w-full p-12 bg-gradient-to-t from-black to-transparent">
            <div className="flex justify-between items-end">
              <div>
                <h1 className="text-3xl font-serif mb-2">
                  {currentProduct?.name || 'Solitaire Supreme'}
                </h1>
                <p className="text-rose-200/60 text-sm tracking-widest">
                  €{currentProduct?.priceEur ? (currentProduct.priceEur / 100).toLocaleString() : '12,500'}
                </p>
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => setIsARMode(true)}
                  className="px-6 py-3 border border-white/20 hover:bg-white/10 uppercase tracking-widest text-xs transition-all flex items-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  AR Try-On
                </button>
                <button className="px-6 py-3 border border-white/20 hover:bg-white/10 transition-all">
                  <Heart className="w-4 h-4" />
                </button>
                <button className="px-6 py-3 bg-[#d4a5b1] text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-all flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          {/* Product Navigation */}
          {products && products.length > 1 && (
            <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4">
              <button 
                onClick={() => setSelectedProduct(prev => prev > 0 ? prev - 1 : products.length - 1)}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setSelectedProduct(prev => prev < products.length - 1 ? prev + 1 : 0)}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* AR Mode Overlay */}
      {isARMode && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
        >
          <div className="text-center">
            <div className="w-64 h-64 mx-auto rounded-full border-2 border-dashed border-[#d4a5b1]/50 flex items-center justify-center mb-8">
              <p className="text-white/40">Camera Preview</p>
            </div>
            <p className="text-white/60 mb-8">AR Try-On feature coming soon</p>
            <button 
              onClick={() => setIsARMode(false)}
              className="px-8 py-3 border border-white/20 text-white hover:bg-white/10 transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
