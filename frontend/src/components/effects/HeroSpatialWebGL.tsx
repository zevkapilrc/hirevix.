"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Lightweight 3D Architectural Folio & Coordinate Lattice scene
 * calibrated for Midnight Forest (#5F4A8B) × Muted Sage (#E8DFF0) containers.
 */
function ArchitecturalFolioGroup() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const folioOneRef = useRef<THREE.Mesh>(null);
  const folioTwoRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const { x, y } = state.pointer;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        x * 0.22 + Math.sin(t * 0.25) * 0.06,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -y * 0.14 + Math.cos(t * 0.2) * 0.04,
        0.04
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.06;
    }

    if (folioOneRef.current) {
      folioOneRef.current.position.y = Math.sin(t * 0.8) * 0.08;
    }

    if (folioTwoRef.current) {
      folioTwoRef.current.position.y = Math.cos(t * 0.7) * 0.07 - 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Background Structural Coordinate Ring */}
      <mesh ref={outerRingRef} position={[0, 0, -1.1]}>
        <torusGeometry args={[2.15, 0.012, 16, 96]} />
        <meshBasicMaterial color="#5F4A8B" transparent opacity={0.22} />
      </mesh>

      <mesh position={[0, 0, -1.4]}>
        <torusGeometry args={[1.55, 0.008, 12, 72]} />
        <meshBasicMaterial color="#E8DFF0" transparent opacity={0.14} />
      </mesh>

      {/* Spatial Wireframe Folio Sheet A (Back Plane) */}
      <mesh ref={folioTwoRef} position={[-0.75, -0.1, -0.5]} rotation={[0.1, 0.22, -0.06]}>
        <boxGeometry args={[1.45, 2.02, 0.02]} />
        <meshStandardMaterial
          color="#392A59"
          roughness={0.55}
          metalness={0.15}
          transparent
          opacity={0.72}
        />
      </mesh>

      {/* Spatial Crisp Wireframe Overlay */}
      <mesh position={[0.75, 0.05, -0.25]} rotation={[-0.08, -0.24, 0.05]}>
        <boxGeometry args={[1.45, 2.02, 0.018]} />
        <meshBasicMaterial color="#5F4A8B" wireframe transparent opacity={0.2} />
      </mesh>

      {/* Accent Center Architectural Frame */}
      <mesh ref={folioOneRef} position={[0, 0, 0.1]} rotation={[0.04, 0.08, 0]}>
        <boxGeometry args={[1.38, 1.94, 0.014]} />
        <meshBasicMaterial color="#E8DFF0" wireframe transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export interface HeroSpatialWebGLProps {
  className?: string;
}

/**
 * HeroSpatialWebGL — Subtly animated 3D WebGL backdrop for Midnight Forest showcase stages.
 * Automatically degrades cleanly on prefers-reduced-motion, small viewports, or non-WebGL browsers.
 */
export function HeroSpatialWebGL({ className = "" }: HeroSpatialWebGLProps) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.innerWidth >= 768;
    if (!reduced && wide) {
      try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
        if (gl) setEnabled(true);
      } catch {
        setEnabled(false);
      }
    }
  }, []);

  const staticFallback = (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(rgba(227, 237, 232, 0.14) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    />
  );

  if (!enabled) return staticFallback;

  return (
    <WebGLErrorBoundary fallback={staticFallback}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.4], fov: 42 }}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[4, 6, 5]} intensity={0.9} color="#E8DFF0" />
          <ArchitecturalFolioGroup />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}

export default HeroSpatialWebGL;
