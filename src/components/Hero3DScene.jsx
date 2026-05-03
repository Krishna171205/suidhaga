import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

const AbstractThread = () => {
  const meshRef = useRef(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
      meshRef.current.rotation.z += delta * 0.05;

      // Subtle mouse interaction
      const targetX = (state.mouse.x * 0.5);
      const targetY = (state.mouse.y * 0.5);

      meshRef.current.rotation.x += 0.05 * (targetY - meshRef.current.rotation.x);
      meshRef.current.rotation.y += 0.05 * (targetX - meshRef.current.rotation.y);
    }
  });

  return (
    <Float
      speed={2} // Animation speed
      rotationIntensity={1.5} // XYZ rotation intensity
      floatIntensity={2} // Up/down float intensity
      floatingRange={[-0.2, 0.2]} // Range of y-axis values the object will float within
    >
      <mesh ref={meshRef} position={[0, 0, 0]} scale={1.2}>
        {/* TorusKnot to simulate a tangled, elegant thread */}
        <torusKnotGeometry args={[1.5, 0.02, 300, 20, 2, 3]} />
        <MeshDistortMaterial
          color="#C2A878"
          envMapIntensity={2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.8}
          roughness={0.2}
          distort={0.3} // Amount of distortion
          speed={2} // Animation speed of distortion
        />
      </mesh>
    </Float>
  );
};

const Hero3DScene = () => {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 1,
      pointerEvents: 'none',
      filter: 'blur(8px)',
      opacity: 1
    }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#FFF" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#C2A878" />

        <AbstractThread />

        <Environment preset="city" />
        {/* Soft shadow on an invisible ground plane */}
        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} color="#1A1A1A" />
      </Canvas>
    </div>
  );
};

export default Hero3DScene;
