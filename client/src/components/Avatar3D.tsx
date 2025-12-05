import { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Text3D, Center, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Avatar head with facial features
function AvatarHead({ speaking, emotion }: { speaking: boolean; emotion: string }) {
  const headRef = useRef<THREE.Group>(null);
  const mouthRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  
  // Idle animation - subtle head movement
  useFrame((state) => {
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      headRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
    }
    
    // Mouth animation when speaking
    if (mouthRef.current && speaking) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 15) * 0.3;
      mouthRef.current.scale.y = scale;
    } else if (mouthRef.current) {
      mouthRef.current.scale.y = 1;
    }
    
    // Blink animation
    if (leftEyeRef.current && rightEyeRef.current) {
      const blink = Math.sin(state.clock.elapsedTime * 2) > 0.95 ? 0.1 : 1;
      leftEyeRef.current.scale.y = blink;
      rightEyeRef.current.scale.y = blink;
    }
  });
  
  // Emotion-based colors
  const emotionColors = useMemo(() => ({
    neutral: '#B76E79', // Rose gold
    happy: '#FFD700',
    thinking: '#87CEEB',
    excited: '#FF69B4'
  }), []);
  
  const currentColor = emotionColors[emotion as keyof typeof emotionColors] || emotionColors.neutral;
  
  return (
    <group ref={headRef} position={[0, 0, 0]}>
      {/* Head base - elegant oval shape */}
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial 
          color="#F5DEB3" 
          roughness={0.3} 
          metalness={0.1}
        />
      </mesh>
      
      {/* Hair - elegant updo style */}
      <mesh position={[0, 0.7, -0.2]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color="#2C1810" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#2C1810" roughness={0.8} />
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
      </group>
      
      {/* Eyebrows */}
      <mesh position={[-0.3, 0.35, 0.9]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[0.25, 0.03, 0.02]} />
        <meshStandardMaterial color="#2C1810" />
      </mesh>
      <mesh position={[0.3, 0.35, 0.9]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.25, 0.03, 0.02]} />
        <meshStandardMaterial color="#2C1810" />
      </mesh>
      
      {/* Nose */}
      <mesh position={[0, -0.05, 0.95]}>
        <coneGeometry args={[0.08, 0.2, 32]} />
        <meshStandardMaterial color="#E8D0C0" roughness={0.4} />
      </mesh>
      
      {/* Mouth */}
      <mesh ref={mouthRef} position={[0, -0.35, 0.9]}>
        <capsuleGeometry args={[0.08, 0.15, 8, 16]} />
        <meshStandardMaterial color="#CC6666" roughness={0.3} />
      </mesh>
      
      {/* Elegant earrings */}
      <mesh position={[-0.95, -0.1, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={currentColor} metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.95, -0.1, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={currentColor} metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Necklace hint */}
      <mesh position={[0, -1.1, 0.3]}>
        <torusGeometry args={[0.4, 0.02, 16, 32, Math.PI]} />
        <meshStandardMaterial color={currentColor} metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

// Floating diamond particles
function DiamondParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(100 * 3);
    for (let i = 0; i < 100; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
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
      <pointsMaterial
        size={0.05}
        color="#FFD700"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Main 3D scene
function AvatarScene({ speaking, emotion }: { speaking: boolean; emotion: string }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#B76E79" />
      
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <AvatarHead speaking={speaking} emotion={emotion} />
      </Float>
      
      <DiamondParticles />
      <Sparkles count={50} scale={6} size={2} speed={0.3} color="#FFD700" />
      
      <Environment preset="studio" />
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
}

// Avatar component with controls
interface Avatar3DProps {
  speaking?: boolean;
  emotion?: string;
  className?: string;
}

export function Avatar3D({ speaking = false, emotion = 'neutral', className = '' }: Avatar3DProps) {
  return (
    <div className={`w-full h-full min-h-[300px] ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <AvatarScene speaking={speaking} emotion={emotion} />
      </Canvas>
    </div>
  );
}

export default Avatar3D;
