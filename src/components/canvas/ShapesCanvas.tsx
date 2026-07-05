"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshWobbleMaterial, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function FloatingShapes() {
  const sphereRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const cubeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();

    // Animate central sphere (floating + rotation)
    if (sphereRef.current) {
      sphereRef.current.position.y = Math.sin(elapsed * 0.5) * 0.2;
      sphereRef.current.rotation.y = elapsed * 0.1;
      sphereRef.current.rotation.x = elapsed * 0.05;
    }

    // Animate torus (orbiting + floating + rotating)
    if (torusRef.current) {
      torusRef.current.position.y = Math.cos(elapsed * 0.7) * 0.3 + 1.2;
      torusRef.current.position.x = Math.sin(elapsed * 0.4) * 0.4 - 1.8;
      torusRef.current.rotation.x = elapsed * 0.3;
      torusRef.current.rotation.y = elapsed * 0.2;
    }

    // Animate cube (orbiting + floating + rotating)
    if (cubeRef.current) {
      cubeRef.current.position.y = Math.sin(elapsed * 0.6) * 0.3 - 1.2;
      cubeRef.current.position.x = Math.cos(elapsed * 0.5) * 0.4 + 1.8;
      cubeRef.current.rotation.x = elapsed * 0.25;
      cubeRef.current.rotation.z = elapsed * 0.15;
    }
  });

  return (
    <group>
      {/* Central wobbly purple glass sphere */}
      <mesh ref={sphereRef} position={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <MeshDistortMaterial
          color="#8e2de2"
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.2}
          roughness={0.1}
          distort={0.3}
          speed={2}
        />
      </mesh>

      {/* Floating cyan torus */}
      <mesh ref={torusRef} position={[-2, 1.2, -1]}>
        <torusGeometry args={[0.5, 0.18, 16, 100]} />
        <MeshWobbleMaterial
          color="#00f2fe"
          factor={0.4}
          speed={1.5}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>

      {/* Floating glowing magenta cube */}
      <mesh ref={cubeRef} position={[2, -1.2, -1]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial
          color="#f80759"
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
}

export default function ShapesCanvas() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-5, 5, -5]} intensity={1} color="#00f2fe" />
        <pointLight position={[5, -5, 5]} intensity={1} color="#8e2de2" />
        <FloatingShapes />
      </Canvas>
    </div>
  );
}
