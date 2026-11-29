'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Stars, Sparkles } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';

function Core() {
  const mesh = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (mesh.current) { mesh.current.rotation.y += delta * 0.12; mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.12; }
    if (wire.current) { wire.current.rotation.y -= delta * 0.08; wire.current.rotation.z += delta * 0.035; }
  });
  return <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.45}>
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.45, 5]} />
      <MeshDistortMaterial color="#7c3aed" emissive="#35106d" emissiveIntensity={0.8} roughness={0.19} metalness={0.78} distort={0.27} speed={1.6} />
    </mesh>
    <mesh ref={wire} scale={1.72}>
      <icosahedronGeometry args={[1, 2]} />
      <meshBasicMaterial color="#c4a5ff" wireframe transparent opacity={0.23} />
    </mesh>
    <mesh rotation={[Math.PI / 2.7, 0.2, 0.1]} scale={[2.15, 2.15, 0.025]}>
      <torusGeometry args={[1, 0.003, 8, 180]} /><meshBasicMaterial color="#a78bfa" transparent opacity={0.55} />
    </mesh>
  </Float>;
}

export default function Scene() {
  return <div className="scene-canvas" aria-label="Abstract animated purple 3D object">
    <Canvas camera={{ position: [0, 0, 5.8], fov: 42 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.8} /><pointLight position={[4, 3, 4]} intensity={28} color="#c4a5ff" />
        <pointLight position={[-4, -2, 2]} intensity={16} color="#6d28d9" />
        <Core />
        <Stars radius={55} depth={35} count={850} factor={2.1} saturation={0} fade speed={0.25} />
        <Sparkles count={65} scale={6} size={1.5} speed={0.25} color="#c4a5ff" />
      </Suspense>
    </Canvas>
  </div>;
}
