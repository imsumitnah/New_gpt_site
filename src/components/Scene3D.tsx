
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Sculpture() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;

    const targetX = state.pointer.y * 0.2;
    const targetY = state.pointer.x * 0.3;

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      3,
      delta
    );

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.12,
      3,
      delta
    );
  });

  return (
    <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.6}>
      <group ref={group}>
        {/* Main metallic sphere */}
        <mesh>
          <icosahedronGeometry args={[1.05, 4]} />
          <meshPhysicalMaterial
            color="#b9c5df"
            metalness={0.92}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Outer rotating rings */}
        <mesh rotation={[1.1, 0.2, 0.5]}>
          <torusGeometry args={[1.45, 0.018, 16, 120]} />
          <meshStandardMaterial
            color="#657cff"
            metalness={0.9}
            roughness={0.2}
            emissive="#243bff"
            emissiveIntensity={0.5}
          />
        </mesh>

        <mesh rotation={[0.4, 1.1, 0.8]}>
          <torusGeometry args={[1.65, 0.012, 16, 120]} />
          <meshStandardMaterial
            color="#c2b8ff"
            metalness={1}
            roughness={0.25}
          />
        </mesh>

        <mesh rotation={[1.4, 0.8, 1.2]}>
          <torusGeometry args={[1.25, 0.025, 16, 120]} />
          <meshStandardMaterial
            color="#8a9bff"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Small floating satellite */}
        <mesh position={[1.5, 0.7, 0.3]}>
          <icosahedronGeometry args={[0.12, 1]} />
          <meshStandardMaterial
            color="#9b8aff"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div className="scene3d">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />

        <directionalLight
          position={[4, 4, 5]}
          intensity={3}
        />

        <pointLight
          position={[-3, 2, 2]}
          color="#657cff"
          intensity={30}
        />

        <pointLight
          position={[3, -2, 1]}
          color="#9b8aff"
          intensity={18}
        />

        <Sculpture />

        <Sparkles
          count={70}
          scale={5}
          size={1.8}
          speed={0.25}
          opacity={0.5}
          color="#9baaff"
        />
      </Canvas>
    </div>
  );
}
