"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function RotatingKnot() {
  const knotRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!knotRef.current) return;
    const elapsed = state.clock.getElapsedTime();
    knotRef.current.rotation.x = elapsed * 0.15;
    knotRef.current.rotation.y = elapsed * 0.25;
    
    // Parallax mouse effect
    const targetX = state.pointer.y * 0.2;
    const targetY = state.pointer.x * 0.2;
    knotRef.current.rotation.x += THREE.MathUtils.lerp(0, targetX, 0.05);
    knotRef.current.rotation.y += THREE.MathUtils.lerp(0, targetY, 0.05);
  });

  return (
    <mesh ref={knotRef}>
      <torusKnotGeometry args={[1.2, 0.35, 120, 16]} />
      <meshStandardMaterial
        color="#00f2fe"
        wireframe
        roughness={0.1}
        metalness={0.9}
        emissive="#8e2de2"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

export default function ContactCanvas() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f2fe" />
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#f80759" />
        <directionalLight position={[0, 5, 0]} intensity={0.8} color="#8e2de2" />
        <RotatingKnot />
      </Canvas>
    </div>
  );
}
