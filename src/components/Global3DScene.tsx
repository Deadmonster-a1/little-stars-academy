import React, { useRef, useLayoutEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PlayfulSphere = ({ position, scale, color }: { position: [number, number, number]; scale: number; color: string }) => (
  <Float speed={2} rotationIntensity={1.2} floatIntensity={1.8} floatingRange={[-0.45, 0.45]}>
    <mesh position={position} scale={scale}>
      <sphereGeometry args={[1, 28, 28]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.2}
        metalness={0.05}
        clearcoat={0.9}
        clearcoatRoughness={0.12}
      />
    </mesh>
  </Float>
);

const GlossyTorus = ({
  position,
  rotation,
  scale,
  color,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  color: string;
}) => (
  <Float speed={1.5} rotationIntensity={1.8} floatIntensity={1.5} floatingRange={[-0.4, 0.4]}>
    <mesh position={position} rotation={rotation} scale={scale}>
      <torusGeometry args={[1, 0.36, 24, 48]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.08}
        roughness={0.18}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </mesh>
  </Float>
);

const ToyBlock = ({
  position,
  rotation,
  scale,
  color,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  color: string;
}) => (
  <Float speed={1.8} rotationIntensity={2.2} floatIntensity={1.6} floatingRange={[-0.45, 0.45]}>
    <mesh position={position} rotation={rotation} scale={scale}>
      <octahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.18}
        metalness={0.08}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </mesh>
  </Float>
);

const SceneGroup = () => {
  const scrollGroupRef = useRef<THREE.Group>(null);
  const mouseGroupRef = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    if (!scrollGroupRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(scrollGroupRef.current!.position, {
        y: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });

      gsap.to(scrollGroupRef.current!.rotation, {
        y: Math.PI * 1.4,
        x: Math.PI * 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useFrame((state) => {
    if (!mouseGroupRef.current) return;
    const targetX = (state.pointer.y * Math.PI) / 14;
    const targetY = (state.pointer.x * Math.PI) / 12;
    mouseGroupRef.current.rotation.x = THREE.MathUtils.lerp(mouseGroupRef.current.rotation.x, targetX, 0.05);
    mouseGroupRef.current.rotation.y = THREE.MathUtils.lerp(mouseGroupRef.current.rotation.y, targetY, 0.05);
  });

  return (
    <group ref={scrollGroupRef}>
      <group ref={mouseGroupRef}>
        <PlayfulSphere position={[-4.5, 1.8, -2.5]} scale={0.95} color="#FFC837" />
        <GlossyTorus position={[4.8, -1.2, -3]} rotation={[0.5, -0.2, 0]} scale={1.1} color="#FF6B8B" />
        <ToyBlock position={[-3, -2.5, -1]} rotation={[0.2, 0.4, 0]} scale={0.7} color="#4CB5F5" />
        <PlayfulSphere position={[3.8, 3.1, -2]} scale={0.72} color="#32D48C" />

        <GlossyTorus position={[-6, -2.2, -5.5]} rotation={[1, 1, 0]} scale={0.45} color="#8A64FF" />
        <ToyBlock position={[5.6, 2.4, -4.5]} rotation={[-1, 0, 1]} scale={0.5} color="#FFC837" />

        <PlayfulSphere position={[-3.4, -8, -3.5]} scale={1.1} color="#FF6B8B" />
        <GlossyTorus position={[4.2, -12, -2.5]} rotation={[1, 0.5, 0]} scale={1.0} color="#32D48C" />
        <ToyBlock position={[-4.8, -15.5, -4]} rotation={[0, 1, 0.5]} scale={0.85} color="#8A64FF" />
      </group>
    </group>
  );
};

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err: Error) {
    console.warn('3D scene disabled due to WebGL error:', err.message);
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export const Global3DScene: React.FC = () => {
  return (
    <WebGLErrorBoundary>
      <div className="fixed inset-0 pointer-events-none z-0 opacity-65">
        <Canvas
          dpr={[1, 1.25]}
          camera={{ position: [0, 0, 9.5], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={1.3} />
          <directionalLight position={[5, 10, 5]} intensity={2.2} color="#ffffff" />
          <directionalLight position={[-5, -5, -5]} intensity={1.2} color="#FFB84D" />
          <directionalLight position={[0, -10, 0]} intensity={0.8} color="#8A64FF" />

          <React.Suspense fallback={null}>
            <Environment preset="city" />
            <SceneGroup />
          </React.Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
