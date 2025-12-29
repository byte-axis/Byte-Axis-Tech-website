// @ts-nocheck
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';
// @ts-ignore
import { random } from 'maath'; 

// A rotating futuristic wireframe object
const CoreObject = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  
  // Adjust scale based on viewport width (responsive 3D)
  const isMobile = viewport.width < 5.5;
  const baseScale = isMobile ? 1.1 : 1.8;

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Calculate target rotations mixing time-based animation and mouse interaction
    const targetX = (Math.cos(t / 4) / 2) + (state.pointer.y * 0.5);
    const targetY = (Math.sin(t / 4) / 2) + (state.pointer.x * 0.5);
    const targetZ = Math.sin(t / 1.5) / 2;

    // Smoothly interpolate current rotation to target
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.1);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.1);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetZ, 0.1);
    
    // Add some bobbing vertically
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, Math.sin(t / 1.5) * 0.1, 0.1);
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={groupRef} scale={baseScale}>
        <mesh>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.3} />
        </mesh>
        <mesh scale={1.1} rotation={[0.5, 0.5, 0]}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.05} />
        </mesh>
      </group>
    </Float>
  );
};

// Moving particle field
const ParticleField = (props: any) => {
  const ref = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const sphere = useMemo(() => random.inSphere(new Float32Array(5000), { radius: 15 }), []);

  useFrame((state, delta) => {
    // Constant background rotation
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
    
    // Mouse Parallax on the container group
    if (groupRef.current) {
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, state.pointer.y * 0.1, 0.1);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.pointer.x * 0.1, 0.1);
    }
  });

  return (
    <group ref={groupRef} rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const Scene3D = () => {
  return (
    <div className="fixed inset-0 z-0 bg-black pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ antialias: true }}>
        <fog attach="fog" args={['#000000', 5, 20]} />
        <ambientLight intensity={0.5} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <CoreObject />
        <ParticleField />
      </Canvas>
    </div>
  );
};

export default Scene3D;