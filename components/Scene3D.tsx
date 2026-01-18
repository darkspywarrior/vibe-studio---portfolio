
import React, { useRef, Suspense, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, MeshDistortMaterial, Icosahedron, Float, Environment, Points, PointMaterial, Torus } from '@react-three/drei';
import * as THREE from 'three';
import { useViewMode } from './ViewContext';

// Define intrinsic Three.js elements as Uppercase components to bypass JSX namespace errors in restricted environments
const Group = 'group' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;
const AmbientLight = 'ambientLight' as any;
const PointLight = 'pointLight' as any;

const ParticleSwarm = ({ count = 200, intensity = 0.2 }) => {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 25;
      p[i * 3 + 1] = (Math.random() - 0.5) * 25;
      p[i * 3 + 2] = (Math.random() - 0.5) * 25;
    }
    return p;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null!);
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.0002;
      pointsRef.current.rotation.x += 0.0001;
    }
  });

  return (
    <Points ref={pointsRef} positions={points} stride={3}>
      <PointMaterial
        transparent
        color="#4f46e5"
        size={0.04 * intensity + 0.01}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.4}
      />
    </Points>
  );
};

const SystemCore = () => {
  const { activityType, intensity } = useViewMode();
  const coreRef = useRef<THREE.Mesh>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);

  const config = useMemo(() => {
    switch (activityType) {
      case 'code': return { color: '#6366f1', distort: 0.4 };
      case 'blockchain': return { color: '#10b981', distort: 0.3 };
      case 'writing': return { color: '#f59e0b', distort: 0.2 };
      default: return { color: '#111111', distort: 0.3 };
    }
  }, [activityType]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      // Smoother mouse following
      coreRef.current.rotation.y = THREE.MathUtils.lerp(coreRef.current.rotation.y, state.mouse.x * 0.8, 0.03);
      coreRef.current.rotation.x = THREE.MathUtils.lerp(coreRef.current.rotation.x, state.mouse.y * 0.8, 0.03);
      coreRef.current.scale.setScalar(1.2 + Math.sin(t * 0.4) * 0.08);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += 0.003;
      ring1Ref.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= 0.002;
      ring2Ref.current.rotation.x = Math.cos(t * 0.3) * 0.15;
    }
  });

  return (
    <Group>
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <Icosahedron ref={coreRef} args={[1, 3]}>
          <MeshDistortMaterial
            color={config.color}
            distort={config.distort}
            speed={1.5}
            roughness={0.05}
            metalness={1}
            emissive={config.color}
            emissiveIntensity={0.2 + (intensity * 0.6)}
          />
        </Icosahedron>
        
        {/* Orbital Rings */}
        <Torus ref={ring1Ref} args={[3, 0.01, 16, 200]} rotation={[Math.PI / 2, 0, 0]}>
          <MeshStandardMaterial color="#4f46e5" transparent opacity={0.15} />
        </Torus>
        <Torus ref={ring2Ref} args={[3.4, 0.008, 16, 200]} rotation={[0, Math.PI / 3, 0]}>
          <MeshStandardMaterial color="#312e81" transparent opacity={0.1} />
        </Torus>
      </Float>
    </Group>
  );
};

const Scene3D: React.FC = () => {
  const { intensity } = useViewMode();
  return (
    <div className="w-full h-full absolute inset-0 bg-black pointer-events-none overflow-hidden">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 10], fov: 40 }}>
        <Suspense fallback={null}>
          <Environment preset="night" />
          <AmbientLight intensity={0.15} />
          <PointLight position={[10, 10, 10]} intensity={2} color="#4f46e5" />
          <PointLight position={[-10, -10, -10]} intensity={1} color="#312e81" />
          <SystemCore />
          <ParticleSwarm count={300} intensity={intensity} />
        </Suspense>
      </Canvas>
      {/* Vignette Overlay for Depth */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
    </div>
  );
};

export default Scene3D;
