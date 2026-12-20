"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshWobbleMaterial, OrbitControls, Float, Torus, Box, Cylinder, Icosahedron, Ring } from "@react-three/drei";
import * as THREE from "three";

// ── 1. HERO 3D CYBER SPHERE (Floating Cyber Orb with Particle Ring) ────────────
function HeroOrbMesh() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const coreRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.5;
      ringRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.4;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.4;
    }
  });

  return (
    <group scale={1.2}>
      {/* Outer Wireframe Icosahedron */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.6, 2]} />
        <meshBasicMaterial wireframe color="#FF2E55" opacity={0.35} transparent />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <MeshWobbleMaterial
          factor={0.4}
          speed={2}
          color="#5F4A8B"
          roughness={0.1}
          metalness={0.8}
          emissive="#000000"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Orbital Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[2.2, 0.03, 16, 100]} />
        <meshBasicMaterial color="#FF8C38" opacity={0.6} transparent />
      </mesh>
    </group>
  );
}

export function Hero3DOrbVisual({ className = "w-full h-[220px]" }: { className?: string }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={`${className} bg-[#5F4A8B]/10 rounded-2xl flex items-center justify-center border border-white/5`}>
        <div className="w-16 h-16 rounded-full border-2 border-rose-500/30 border-t-rose-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className={`${className} relative`}>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#FF2E55" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#FF8C38" />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
          <HeroOrbMesh />
        </Float>
      </Canvas>
    </div>
  );
}

// ── 2. NEURAL NETWORK MESH 3D (Resume AI Section) ────────────────────────────
function NeuralMeshScene() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
      groupRef.current.rotation.x = Math.sin(_.clock.getElapsedTime() * 0.3) * 0.2;
    }
  });

  // Nodes position generator
  const nodes = React.useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 18; i++) {
      pts.push([
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 4,
      ]);
    }
    return pts;
  }, []);

  return (
    <group ref={groupRef}>
      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#FF2E55" : "#FF8C38"}
            emissive={idx % 2 === 0 ? "#DC2626" : "#D97706"}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      {/* Outer Connecting Cage */}
      <mesh>
        <octahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial wireframe color="#5F4A8B" opacity={0.3} transparent />
      </mesh>
    </group>
  );
}

export function NeuralMesh3DCard({ className = "w-full h-[180px]" }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className={`${className} relative rounded-2xl overflow-hidden`}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#FF2E55" />
        <NeuralMeshScene />
      </Canvas>
    </div>
  );
}

// ── 3. ISOMETRIC CAREER CUBE 3D (Career Radar Modules) ──────────────────────────
function CareerCubeScene() {
  const cubeRef = useRef<THREE.Mesh>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.4;
      cubeRef.current.rotation.y += delta * 0.5;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.8;
    }
  });

  return (
    <group>
      {/* Outer Glass Wireframe Box */}
      <mesh ref={cubeRef}>
        <boxGeometry args={[2, 2, 2]} />
        <meshBasicMaterial wireframe color="#FF2E55" opacity={0.5} transparent />
      </mesh>

      {/* Inner Glowing Core Octahedron */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1, 0]} />
        <MeshWobbleMaterial
          factor={0.3}
          speed={3}
          color="#5F4A8B"
          emissive="#FF2E55"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

export function CareerCube3DCard({ className = "w-full h-[200px]" }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className={`${className} relative rounded-2xl overflow-hidden`}>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={0.9} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#FF2E55" />
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
          <CareerCubeScene />
        </Float>
      </Canvas>
    </div>
  );
}

// ── 4. 3D AUDIO WAVEFORM BARS (Interview Arena Section) ──────────────────────
function AudioWave3DScene() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.children.forEach((child, idx) => {
        const scaleY = Math.sin(t * 3 + idx * 0.5) * 0.8 + 1.2;
        child.scale.set(1, scaleY, 1);
      });
      groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.2;
    }
  });

  const barCount = 11;
  const bars = Array.from({ length: barCount });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {bars.map((_, i) => {
        const x = (i - barCount / 2) * 0.35;
        return (
          <mesh key={i} position={[x, 0, 0]}>
            <boxGeometry args={[0.2, 1.2, 0.2]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#FF2E55" : "#DC2626"}
              emissive="#000000"
              emissiveIntensity={0.7}
              roughness={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export function AudioWave3DCard({ className = "w-full h-[160px]" }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className={`${className} relative rounded-2xl overflow-hidden bg-black/20`}>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={1} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#FF2E55" />
        <AudioWave3DScene />
      </Canvas>
    </div>
  );
}

// ── 5. HOLOGRAPHIC SHIELD 3D (Trust & Privacy Section) ──────────────────────
function Shield3DScene() {
  const ring1 = useRef<THREE.Mesh>(null!);
  const ring2 = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (ring1.current) ring1.current.rotation.z += delta * 0.6;
    if (ring2.current) ring2.current.rotation.z -= delta * 0.4;
  });

  return (
    <group scale={1.1}>
      {/* Outer Shield Ring 1 */}
      <mesh ref={ring1}>
        <torusGeometry args={[1.5, 0.04, 16, 100]} />
        <meshBasicMaterial color="#34D399" opacity={0.8} transparent />
      </mesh>

      {/* Inner Shield Ring 2 */}
      <mesh ref={ring2}>
        <torusGeometry args={[1.1, 0.03, 16, 80]} />
        <meshBasicMaterial color="#FF2E55" opacity={0.6} transparent />
      </mesh>

      {/* Center Hologram Shield Node */}
      <mesh>
        <cylinderGeometry args={[0.7, 0, 1.2, 4]} />
        <MeshWobbleMaterial
          factor={0.2}
          speed={2}
          color="#10B981"
          emissive="#10B981"
          emissiveIntensity={0.6}
          wireframe
        />
      </mesh>
    </group>
  );
}

export function ShieldSecurity3DCard({ className = "w-full h-[180px]" }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className={`${className} relative rounded-2xl overflow-hidden`}>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={1} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#10B981" />
        <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
          <Shield3DScene />
        </Float>
      </Canvas>
    </div>
  );
}

// ── 6. TORUS KNOT MATRIX 3D (Job Matching & Tailoring Section) ──────────────
function TorusKnotScene() {
  const knotRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.3;
      knotRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <mesh ref={knotRef}>
      <torusKnotGeometry args={[1, 0.3, 100, 16]} />
      <meshStandardMaterial
        color="#000000"
        roughness={0.2}
        metalness={0.9}
        emissive="#FF2E55"
        emissiveIntensity={0.5}
        wireframe
      />
    </mesh>
  );
}

export function TorusKnot3DCard({ className = "w-full h-[200px]" }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className={`${className} relative rounded-2xl overflow-hidden`}>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={1} />
        <pointLight position={[5, 5, 5]} intensity={2.5} color="#FF2E55" />
        <pointLight position={[-5, -5, -5]} intensity={1.5} color="#FF8C38" />
        <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.7}>
          <TorusKnotScene />
        </Float>
      </Canvas>
    </div>
  );
}
