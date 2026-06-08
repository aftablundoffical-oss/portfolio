import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// 1. Double Nested Particle Network inside a Hover Group
function ParticleMesh() {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const orbitRef = useRef(null);

  // Generate outer particle clouds
  const [pointsCount, outerCoords] = useMemo(() => {
    const count = 1200;
    const coords = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      // Form a sphere with noise
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.35 + Math.random() * 0.25; // Variable radius for depth

      coords[i] = r * Math.sin(phi) * Math.cos(theta);     // X
      coords[i + 1] = r * Math.sin(phi) * Math.sin(theta); // Y
      coords[i + 2] = r * Math.cos(phi);                  // Z
    }
    return [count, coords];
  }, []);

  // Generate dense cyan inner core
  const [coreCount, coreCoords] = useMemo(() => {
    const count = 800;
    const coords = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 0.9 * Math.cbrt(Math.random()); // More dense towards center

      coords[i] = r * Math.sin(phi) * Math.cos(theta);
      coords[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      coords[i + 2] = r * Math.cos(phi);
    }
    return [count, coords];
  }, []);

  useFrame((state) => {
    const { clock, mouse } = state;
    const time = clock.getElapsedTime();

    // Rotate core and orbit differently
    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.15;
      coreRef.current.rotation.x = time * 0.08;
    }

    if (orbitRef.current) {
      orbitRef.current.rotation.y = -time * 0.25;
      orbitRef.current.rotation.z = time * 0.1;
      
      // Morph scale of orbit mesh slightly for pulsing "heartbeat" effect
      const scale = 1 + Math.sin(time * 2) * 0.04;
      orbitRef.current.scale.set(scale, scale, scale);
    }

    // Dynamic mouse tilting inside group
    if (groupRef.current) {
      const targetX = mouse.x * 0.5;
      const targetY = mouse.y * 0.5;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      
      {/* 1. Sparse Luminous Purple/Cyan Outer Sphere */}
      <points ref={orbitRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[outerCoords, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#7b2ff7"
          size={0.035}
          sizeAttenuation={true}
          transparent={true}
          opacity={0.8}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* 2. Denser Cyan Inner Core */}
      <points ref={coreRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[coreCoords, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00f0ff"
          size={0.025}
          sizeAttenuation={true}
          transparent={true}
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* 3. Glowing Orbital Rings */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.5, 0.008, 8, 80]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.25} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh rotation={[Math.PI / 1.5, Math.PI / 4, 0]}>
        <torusGeometry args={[1.52, 0.005, 8, 80]} />
        <meshBasicMaterial color="#7b2ff7" transparent opacity={0.25} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

export default function HeroGlobe3D() {
  return (
    <div className="w-full h-[350px] md:h-[550px] relative pointer-events-auto">
      
      {/* Ambient Radial Mesh Glow */}
      <div className="absolute inset-0 m-auto w-48 h-48 rounded-full bg-cyber-cyan/10 blur-[50px] pointer-events-none" />
      <div className="absolute inset-0 m-auto w-64 h-64 rounded-full bg-cyber-purple/10 blur-[80px] pointer-events-none" />
      
      {/* R3F WebGL Canvas */}
      <Canvas
        camera={{ position: [0, 0, 3.5], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#00f0ff" />
        <pointLight position={[-5, -5, -5]} intensity={1.5} color="#7b2ff7" />
        
        <ParticleMesh />
      </Canvas>
      
      {/* HUD Info Decal */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 text-[9px] font-mono text-cyan-400/40 uppercase tracking-widest pointer-events-none select-none border border-cyan-400/10 px-3 py-1.5 backdrop-blur-sm rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
        3D Holographic Grid: Active
      </div>
    </div>
  );
}
