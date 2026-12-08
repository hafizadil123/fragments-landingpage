"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { 
  OrbitControls, 
  Environment, 
  MeshTransmissionMaterial,
  Float,
  PerspectiveCamera
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { motion, useScroll, useTransform, useSpring, useMotionValue, MotionValue } from "framer-motion";
import * as THREE from "three";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRoute, faShieldHalved, faUserCheck } from "@fortawesome/free-solid-svg-icons";
import { frontendAppBaseUrl } from "../../utils/frontendAppBaseUrl";

type FragmentNode = {
  position: [number, number, number];
  type: "opening" | "evidence" | "counterpoint" | "clarification";
  label: string;
  scale: number;
};

const nodes: FragmentNode[] = [
  { position: [-3, 0.5, 0], type: "opening", label: "Opening Fragment", scale: 1.4 },
  { position: [-1, 1.2, -1], type: "evidence", label: "Evidence", scale: 1.1 },
  { position: [-1, -0.5, 1], type: "counterpoint", label: "Counterpoint", scale: 1.2 },
  { position: [1.2, 0.8, 0.5], type: "clarification", label: "Clarification", scale: 1 },
  { position: [1.2, -0.6, -0.8], type: "evidence", label: "Evidence", scale: 1.1 },
  { position: [3.2, 0.2, 0], type: "opening", label: "Resolution", scale: 1.3 },
];

const typeColors = {
  opening: "#0d9488",
  evidence: "#3b82f6",
  counterpoint: "#8b5cf6",
  clarification: "#f59e0b",
};

function GlassyShard({ 
  position, 
  scale = 1, 
  color, 
  onPointerOver, 
  onPointerOut 
}: { 
  position: [number, number, number]; 
  scale: number; 
  color: string;
  onPointerOver: () => void;
  onPointerOut: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh
        ref={meshRef}
        position={position}
        scale={scale * 0.5 * (hovered ? 1.15 : 1)}
        onPointerOver={() => {
          setHovered(true);
          onPointerOver();
        }}
        onPointerOut={() => {
          setHovered(false);
          onPointerOut();
        }}
      >
        <icosahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial
          backside
          samples={16}
          resolution={512}
          transmission={0.95}
          roughness={0.1}
          thickness={0.5}
          ior={1.5}
          chromaticAberration={0.06}
          anisotropy={0.3}
          distortion={0.2}
          distortionScale={0.5}
          temporalDistortion={0.1}
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.5 : 0.2}
        />
      </mesh>
    </Float>
  );
}

function GlowingTrail({ 
  start, 
  end, 
  color,
  highlight = false 
}: { 
  start: [number, number, number]; 
  end: [number, number, number]; 
  color: string;
  highlight?: boolean;
}) {
  const tubeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (tubeRef.current) {
      const material = tubeRef.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  const startVec = new THREE.Vector3(...start);
  const endVec = new THREE.Vector3(...end);
  const midVec = startVec.clone().lerp(endVec, 0.5);
  midVec.y += 0.5;

  const curve = new THREE.CatmullRomCurve3([startVec, midVec, endVec]);
  const tubeGeometry = new THREE.TubeGeometry(curve, 32, highlight ? 0.04 : 0.025, 8, false);

  return (
    <mesh ref={tubeRef} geometry={tubeGeometry}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={highlight ? 0.8 : 0.4}
        transparent
        opacity={highlight ? 0.9 : 0.6}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}

function FragmentTrail3D({ mouseX, mouseY }: { mouseX: MotionValue<number>; mouseY: MotionValue<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = mouseX.get() * 0.3;
      groupRef.current.rotation.x = -mouseY.get() * 0.2;
    }
  });

  const connections = [
    [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]
  ];

  return (
    <group ref={groupRef}>
      {/* Trails */}
      {connections.map(([startIdx, endIdx], i) => {
        const start = nodes[startIdx];
        const end = nodes[endIdx];
        const isHighlighted = hoveredIndex === startIdx || hoveredIndex === endIdx;
        
        return (
          <GlowingTrail
            key={i}
            start={start.position}
            end={end.position}
            color={typeColors[start.type]}
            highlight={isHighlighted}
          />
        );
      })}

      {/* Shards */}
      {nodes.map((node, i) => (
        <GlassyShard
          key={i}
          position={node.position}
          scale={node.scale}
          color={typeColors[node.type]}
          onPointerOver={() => setHoveredIndex(i)}
          onPointerOut={() => setHoveredIndex(null)}
        />
      ))}
    </group>
  );
}

function Scene3D({ mouseX, mouseY }: { mouseX: MotionValue<number>; mouseY: MotionValue<number> }) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={45} />
      
      <ambientLight intensity={0.3} />
      <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={1} castShadow />
      <spotLight position={[-10, -10, -10]} angle={0.3} penumbra={1} intensity={0.5} color="#0d9488" />
      <pointLight position={[0, 5, 5]} intensity={0.5} color="#3b82f6" />
      
      <FragmentTrail3D mouseX={mouseX} mouseY={mouseY} />
      
      <Environment preset="city" />
      
      <EffectComposer>
        <Bloom 
          intensity={0.5} 
          luminanceThreshold={0.2} 
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
      
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.3}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={Math.PI / 2.2}
      />
    </>
  );
}

export default function PremiumHero3D() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
      onMouseMove={handleMouseMove}
    >
      {/* Rich deep dark background with aurora glows */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(13,148,136,0.25),transparent_50%),radial-gradient(ellipse_at_70%_60%,rgba(59,130,246,0.2),transparent_50%),radial-gradient(ellipse_at_50%_80%,rgba(139,92,246,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
      <div className="absolute inset-0 opacity-[0.04] [background-image:url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')]" />
      
      <div className="relative frag-container grid items-center gap-8 lg:grid-cols-2 lg:gap-16 z-10">
        {/* Left: Text Content */}
        <motion.div
          style={{ opacity, y }}
          className="relative z-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500 animate-gradient">
                Fragments
              </span>
            </h1>
            <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-teal-400/90">
              by FragmentTrails
            </p>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 sm:mt-8 max-w-[22ch] text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight"
          >
            Classroom discussion that stays{" "}
            <span className="text-teal-400">rigorous</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-4 sm:mt-6 max-w-[40rem] text-lg sm:text-xl font-medium leading-relaxed text-slate-200"
          >
            AI-moderated fragment trails—evidence, counterpoints, and quality
            review without social-feed chaos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-6 sm:mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href={`${frontendAppBaseUrl}/auth/register`}
              className="group relative inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-white overflow-hidden rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 shadow-2xl shadow-teal-500/50 transition-all duration-300 hover:scale-105 hover:shadow-teal-500/70"
            >
              <span className="relative z-10">Get started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <a
              href="#trending"
              className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-teal-400 border-2 border-teal-400/50 rounded-xl backdrop-blur-sm bg-white/5 hover:bg-white/10 hover:border-teal-400 transition-all duration-300"
            >
              Explore trending trails
            </a>
          </motion.div>

          {/* Visual indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4 text-sm sm:text-base font-semibold"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300">
              <FontAwesomeIcon icon={faShieldHalved} className="h-4 w-4" />
              <span className="hidden sm:inline">AI integrity screening</span>
              <span className="sm:hidden">AI screening</span>
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300">
              <FontAwesomeIcon icon={faUserCheck} className="h-4 w-4" />
              Human review
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300">
              <FontAwesomeIcon icon={faRoute} className="h-4 w-4" />
              <span className="hidden sm:inline">Evidence-based trails</span>
              <span className="sm:hidden">Evidence trails</span>
            </span>
          </motion.div>
        </motion.div>

        {/* Right: 3D Canvas - Full bleed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{ scale }}
          className="relative h-[400px] sm:h-[500px] lg:h-[550px] order-first lg:order-last"
        >
          {!reducedMotion ? (
            <div className="relative h-full w-full" style={{ visibility: 'visible', position: 'relative' }}>
              <Suspense fallback={
                <div className="flex items-center justify-center h-full bg-gradient-to-br from-slate-800/50 to-blue-900/30 rounded-2xl border border-slate-700/50">
                  <div className="text-center">
                    <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-teal-400 border-r-transparent mb-4"></div>
                    <p className="text-sm text-slate-400">Loading 3D visualization...</p>
                  </div>
                </div>
              }>
                <Canvas
                  dpr={[1, 2]}
                  gl={{ 
                    antialias: true, 
                    alpha: true,
                    powerPreference: "high-performance",
                    preserveDrawingBuffer: true
                  }}
                  style={{ display: 'block' }}
                >
                  <Scene3D mouseX={smoothMouseX} mouseY={smoothMouseY} />
                </Canvas>
              </Suspense>
            </div>
          ) : (
            <div className="relative h-full rounded-2xl overflow-hidden border border-slate-700/50 bg-gradient-to-br from-slate-800/50 to-blue-900/30 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center px-8">
                <FontAwesomeIcon icon={faRoute} className="h-16 w-16 sm:h-20 sm:w-20 text-teal-400 mb-6" />
                <p className="text-xl sm:text-2xl font-semibold text-white mb-3">Fragment Trail Network</p>
                <p className="text-sm sm:text-base text-slate-400">Connected reasoning chains</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator - hidden on mobile to avoid chat widget overlap */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        style={{ opacity }}
        className="hidden sm:block absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3 text-teal-400/60 hover:text-teal-400 transition-colors cursor-pointer"
          onClick={() => document.getElementById('trending')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-xs font-medium uppercase tracking-wider">Scroll to explore</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
}
