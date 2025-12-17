import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface FloatingShapeProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  color?: string;
  shape: "torus" | "octahedron" | "icosahedron" | "torusKnot";
  speed?: number;
}

const FloatingShape = ({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  color = "#0ea5e9",
  shape,
  speed = 1,
}: FloatingShapeProps) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.002 * speed;
      meshRef.current.rotation.y += 0.003 * speed;
    }
  });

  const geometry = useMemo(() => {
    switch (shape) {
      case "torus":
        return <torusGeometry args={[1, 0.3, 16, 32]} />;
      case "octahedron":
        return <octahedronGeometry args={[1, 0]} />;
      case "icosahedron":
        return <icosahedronGeometry args={[1, 0]} />;
      case "torusKnot":
        return <torusKnotGeometry args={[0.8, 0.25, 64, 8]} />;
      default:
        return <torusGeometry args={[1, 0.3, 16, 32]} />;
    }
  }, [shape]);

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={1}
      floatingRange={[-0.2, 0.2]}
    >
      <mesh
        ref={meshRef}
        position={position}
        rotation={rotation}
        scale={scale}
      >
        {geometry}
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.15}
          wireframe
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
};

const GearShape = ({
  position,
  scale = 1,
  color = "#0ea5e9",
}: {
  position: [number, number, number];
  scale?: number;
  color?: string;
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.005;
    }
  });

  // Create gear-like shape with a torus and radial lines
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <group ref={groupRef} position={position} scale={scale}>
        {/* Main ring */}
        <mesh>
          <torusGeometry args={[1, 0.15, 8, 24]} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={0.2}
            wireframe
            emissive={color}
            emissiveIntensity={0.4}
          />
        </mesh>
        {/* Teeth */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.2, Math.sin(angle) * 1.2, 0]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.3, 0.2, 0.1]} />
              <meshStandardMaterial
                color={color}
                transparent
                opacity={0.2}
                wireframe
                emissive={color}
                emissiveIntensity={0.4}
              />
            </mesh>
          );
        })}
        {/* Inner ring */}
        <mesh>
          <torusGeometry args={[0.4, 0.08, 8, 16]} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={0.25}
            wireframe
            emissive={color}
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>
    </Float>
  );
};

const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <pointLight position={[-10, -10, -10]} intensity={0.4} color="#0ea5e9" />

        {/* Left side elements */}
        <GearShape position={[-6, 2, -2]} scale={0.8} color="#0ea5e9" />
        <FloatingShape
          position={[-5, -3, -3]}
          shape="octahedron"
          scale={0.6}
          color="#06b6d4"
          speed={0.8}
        />
        <FloatingShape
          position={[-7, 0, -4]}
          shape="icosahedron"
          scale={0.4}
          color="#0284c7"
          speed={1.2}
        />

        {/* Right side elements */}
        <GearShape position={[6, -1, -2]} scale={0.6} color="#06b6d4" />
        <FloatingShape
          position={[5, 3, -3]}
          shape="torusKnot"
          scale={0.5}
          color="#0ea5e9"
          speed={0.6}
        />
        <FloatingShape
          position={[7, -3, -4]}
          shape="torus"
          scale={0.5}
          color="#0284c7"
          speed={1}
        />

        {/* Background elements */}
        <FloatingShape
          position={[0, 5, -6]}
          shape="icosahedron"
          scale={0.8}
          color="#0ea5e9"
          speed={0.5}
        />
        <FloatingShape
          position={[-3, -5, -5]}
          shape="octahedron"
          scale={0.5}
          color="#06b6d4"
          speed={0.7}
        />
        <FloatingShape
          position={[3, -4, -6]}
          shape="torusKnot"
          scale={0.4}
          color="#0284c7"
          speed={0.9}
        />
      </Canvas>
    </div>
  );
};

export default FloatingElements;
