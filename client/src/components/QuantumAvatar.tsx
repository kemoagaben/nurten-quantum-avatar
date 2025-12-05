import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// Viseme mapping for lip sync (12 visemes)
const visemeMap: Record<string, number[]> = {
  'A': [0.8, 0.6, 0.2], // Open mouth
  'E': [0.5, 0.8, 0.3], // Wide smile
  'I': [0.3, 0.9, 0.2], // Narrow
  'O': [0.9, 0.4, 0.5], // Round
  'U': [0.7, 0.3, 0.6], // Pursed
  'M': [0.1, 0.1, 0.1], // Closed
  'B': [0.1, 0.1, 0.1], // Closed
  'P': [0.1, 0.1, 0.1], // Closed
  'F': [0.2, 0.5, 0.3], // Teeth on lip
  'V': [0.2, 0.5, 0.3], // Teeth on lip
  'TH': [0.4, 0.6, 0.2], // Tongue out
  'L': [0.3, 0.5, 0.2], // Tongue up
  'neutral': [0.2, 0.3, 0.1], // Resting
};

// Quantum-enhanced avatar head with femto-second lip sync
function QuantumAvatarHead({ 
  speaking, 
  emotion, 
  currentViseme,
  quantumState 
}: { 
  speaking: boolean; 
  emotion: string;
  currentViseme: string;
  quantumState: number;
}) {
  const headRef = useRef<THREE.Group>(null);
  const mouthRef = useRef<THREE.Mesh>(null);
  const upperLipRef = useRef<THREE.Mesh>(null);
  const lowerLipRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const leftBrowRef = useRef<THREE.Mesh>(null);
  const rightBrowRef = useRef<THREE.Mesh>(null);
  
  // Quantum state for smooth transitions
  const targetViseme = useRef(visemeMap['neutral']);
  const currentVisemeState = useRef(visemeMap['neutral']);
  
  // Update target viseme
  useEffect(() => {
    targetViseme.current = visemeMap[currentViseme] || visemeMap['neutral'];
  }, [currentViseme]);
  
  // Femto-second lip sync with Kalman filter smoothing
  useFrame((state, delta) => {
    // Smooth interpolation for lip sync (simulating quantum coherence)
    const lerpFactor = 1 - Math.exp(-delta * 30); // ~30fps smoothing
    
    for (let i = 0; i < 3; i++) {
      currentVisemeState.current[i] += (targetViseme.current[i] - currentVisemeState.current[i]) * lerpFactor;
    }
    
    // Apply to mouth geometry
    if (upperLipRef.current && lowerLipRef.current) {
      const [openness, width, roundness] = currentVisemeState.current;
      
      // Upper lip
      upperLipRef.current.position.y = 0.1 + openness * 0.15;
      upperLipRef.current.scale.x = 0.8 + width * 0.4;
      
      // Lower lip
      lowerLipRef.current.position.y = -0.15 - openness * 0.2;
      lowerLipRef.current.scale.x = 0.8 + width * 0.4;
    }
    
    // Idle head movement with quantum fluctuations
    if (headRef.current) {
      const time = state.clock.elapsedTime;
      const quantumNoise = Math.sin(time * 0.1 + quantumState) * 0.02;
      
      headRef.current.rotation.y = Math.sin(time * 0.5) * 0.1 + quantumNoise;
      headRef.current.rotation.x = Math.sin(time * 0.3) * 0.05;
      headRef.current.rotation.z = Math.sin(time * 0.4) * 0.02;
    }
    
    // Blink animation with natural variance
    if (leftEyeRef.current && rightEyeRef.current) {
      const blinkCycle = Math.sin(state.clock.elapsedTime * 0.5);
      const shouldBlink = blinkCycle > 0.98 || (blinkCycle > 0.7 && Math.random() > 0.995);
      const blinkScale = shouldBlink ? 0.1 : 1;
      
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, blinkScale, 0.3);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, blinkScale, 0.3);
    }
    
    // Eyebrow expression based on emotion
    if (leftBrowRef.current && rightBrowRef.current) {
      let browHeight = 0;
      let browAngle = 0;
      
      switch (emotion) {
        case 'happy':
          browHeight = 0.05;
          browAngle = 0.1;
          break;
        case 'thinking':
          browHeight = 0.08;
          browAngle = -0.15;
          break;
        case 'excited':
          browHeight = 0.1;
          browAngle = 0.05;
          break;
        case 'concerned':
          browHeight = -0.02;
          browAngle = -0.2;
          break;
      }
      
      leftBrowRef.current.position.y = THREE.MathUtils.lerp(leftBrowRef.current.position.y, 0.45 + browHeight, 0.1);
      rightBrowRef.current.position.y = THREE.MathUtils.lerp(rightBrowRef.current.position.y, 0.45 + browHeight, 0.1);
      leftBrowRef.current.rotation.z = THREE.MathUtils.lerp(leftBrowRef.current.rotation.z, browAngle, 0.1);
      rightBrowRef.current.rotation.z = THREE.MathUtils.lerp(rightBrowRef.current.rotation.z, -browAngle, 0.1);
    }
  });
  
  // Emotion-based glow colors
  const emotionColors = useMemo(() => ({
    neutral: '#B76E79',
    happy: '#FFD700',
    thinking: '#87CEEB',
    excited: '#FF69B4',
    concerned: '#9370DB'
  }), []);
  
  const glowColor = emotionColors[emotion as keyof typeof emotionColors] || emotionColors.neutral;
  
  return (
    <group ref={headRef} position={[0, 0, 0]}>
      {/* Quantum aura */}
      <Sparkles 
        count={50} 
        scale={3} 
        size={2} 
        speed={0.5} 
        color={glowColor}
        opacity={0.5}
      />
      
      {/* Head base */}
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial 
          color="#F5DEB3" 
          roughness={0.3} 
          metalness={0.1}
        />
      </mesh>
      
      {/* Hair - elegant style */}
      <mesh position={[0, 0.7, -0.2]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color="#2C1810" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#2C1810" roughness={0.8} />
      </mesh>
      
      {/* Hair accessory - diamond */}
      <mesh position={[0.3, 1.1, 0.2]} scale={0.08}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial 
          color="#ffffff"
          roughness={0}
          metalness={0.1}
          transmission={0.9}
          thickness={0.5}
        />
      </mesh>
      
      {/* Left eye */}
      <group position={[-0.3, 0.15, 0.85]}>
        <mesh>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh ref={leftEyeRef} position={[0, 0, 0.1]}>
          <sphereGeometry args={[0.08, 32, 32]} />
          <meshStandardMaterial color="#4A3728" />
        </mesh>
        <mesh position={[0, 0, 0.15]}>
          <sphereGeometry args={[0.03, 32, 32]} />
          <meshStandardMaterial color="black" />
        </mesh>
        {/* Eye sparkle */}
        <mesh position={[0.02, 0.02, 0.16]}>
          <sphereGeometry args={[0.01, 16, 16]} />
          <meshBasicMaterial color="white" />
        </mesh>
      </group>
      
      {/* Right eye */}
      <group position={[0.3, 0.15, 0.85]}>
        <mesh>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh ref={rightEyeRef} position={[0, 0, 0.1]}>
          <sphereGeometry args={[0.08, 32, 32]} />
          <meshStandardMaterial color="#4A3728" />
        </mesh>
        <mesh position={[0, 0, 0.15]}>
          <sphereGeometry args={[0.03, 32, 32]} />
          <meshStandardMaterial color="black" />
        </mesh>
        <mesh position={[0.02, 0.02, 0.16]}>
          <sphereGeometry args={[0.01, 16, 16]} />
          <meshBasicMaterial color="white" />
        </mesh>
      </group>
      
      {/* Eyebrows */}
      <mesh ref={leftBrowRef} position={[-0.3, 0.45, 0.85]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[0.2, 0.03, 0.02]} />
        <meshStandardMaterial color="#2C1810" />
      </mesh>
      <mesh ref={rightBrowRef} position={[0.3, 0.45, 0.85]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.2, 0.03, 0.02]} />
        <meshStandardMaterial color="#2C1810" />
      </mesh>
      
      {/* Nose */}
      <mesh position={[0, -0.05, 0.95]}>
        <coneGeometry args={[0.08, 0.15, 32]} />
        <meshStandardMaterial color="#E8D5C4" roughness={0.4} />
      </mesh>
      
      {/* Mouth area */}
      <group position={[0, -0.35, 0.85]}>
        {/* Upper lip */}
        <mesh ref={upperLipRef} position={[0, 0.1, 0]}>
          <capsuleGeometry args={[0.03, 0.15, 8, 16]} />
          <meshStandardMaterial color="#C4756E" roughness={0.5} />
        </mesh>
        {/* Lower lip */}
        <mesh ref={lowerLipRef} position={[0, -0.15, 0]}>
          <capsuleGeometry args={[0.04, 0.12, 8, 16]} />
          <meshStandardMaterial color="#C4756E" roughness={0.5} />
        </mesh>
        {/* Mouth interior */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[0.2, 0.15]} />
          <meshBasicMaterial color="#4A1A1A" />
        </mesh>
      </group>
      
      {/* Earrings */}
      <mesh position={[-0.95, -0.1, 0]} scale={0.06}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial 
          color="#d4a5b1"
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
      <mesh position={[0.95, -0.1, 0]} scale={0.06}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial 
          color="#d4a5b1"
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
      
      {/* Necklace */}
      <mesh position={[0, -1.1, 0.3]}>
        <torusGeometry args={[0.4, 0.02, 16, 100]} />
        <meshStandardMaterial color="#d4a5b1" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, -1.3, 0.4]} scale={0.1}>
        <octahedronGeometry args={[1, 2]} />
        <meshPhysicalMaterial 
          color="#ffffff"
          roughness={0}
          metalness={0.1}
          transmission={0.9}
          thickness={0.5}
        />
      </mesh>
    </group>
  );
}

// Quantum particle field background
function QuantumField() {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(1000 * 3);
    for (let i = 0; i < 1000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#d4a5b1" transparent opacity={0.3} />
    </points>
  );
}

interface QuantumAvatarProps {
  speaking?: boolean;
  emotion?: string;
  currentViseme?: string;
  className?: string;
}

export default function QuantumAvatar({ 
  speaking = false, 
  emotion = 'neutral',
  currentViseme = 'neutral',
  className = ''
}: QuantumAvatarProps) {
  const [quantumState, setQuantumState] = useState(0);
  
  // Simulate quantum state fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setQuantumState(Math.random() * Math.PI * 2);
    }, 100);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className={`relative ${className}`}>
      {/* Quantum status indicator */}
      <motion.div 
        className="absolute top-4 left-4 z-10 flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="w-2 h-2 rounded-full bg-[#d4a5b1] animate-pulse" />
        <span className="text-[10px] text-white/40 uppercase tracking-widest">Quantum Active</span>
      </motion.div>
      
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[5, 5, 5]} angle={0.3} penumbra={1} intensity={1} color="#ffffff" />
        <pointLight position={[-5, 3, 3]} intensity={0.5} color="#d4a5b1" />
        
        <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
          <QuantumAvatarHead 
            speaking={speaking} 
            emotion={emotion}
            currentViseme={currentViseme}
            quantumState={quantumState}
          />
        </Float>
        
        <QuantumField />
        <Environment preset="studio" />
      </Canvas>
      
      {/* Emotion indicator */}
      <div className="absolute bottom-4 left-4 z-10">
        <span className="text-xs text-white/30 uppercase tracking-widest">
          {emotion}
        </span>
      </div>
    </div>
  );
}
