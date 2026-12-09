"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Float } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import * as THREE from "three";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRoute, faShieldHalved, faUserCheck } from "@fortawesome/free-solid-svg-icons";
import { frontendAppBaseUrl } from "../../utils/frontendAppBaseUrl";

type FragmentNode = {
  position: [number, number, number];
  color: string;
  scale: number;
};

function FragmentTrail() {
  const groupRef = useRef<THREE.Group>(null);
  const [nodes] = useState<FragmentNode[]>([
    { position: [-2, 0, 0], color: "#0d9488", scale: 1.2 },
    { position: [-0.7, 0.5, 0.3], color: "#1e40af", scale: 1 },
    { position: [0.6, -0.3, -0.2], color: "#0d9488", scale: 0.9 },
    { position: [1.8, 0.2, 0.4], color: "#3b82f6", scale: 0.95 },
    { position: [3, 0, 0], color: "#0f766e", scale: 1.1 },
  ]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <Float
          key={i}
          speed={1.5 + i * 0.3}
          rotationIntensity={0.3}
          floatIntensity={0.5}
        >
          <Sphere position={node.position} args={[0.15 * node.scale, 32, 32]}>
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.3}
              roughness={0.2}
              metalness={0.8}
            />
          </Sphere>
        </Float>
      ))}
      
      {nodes.slice(0, -1).map((node, i) => {
        const nextNode = nodes[i + 1];
        const start = new THREE.Vector3(...node.position);
        const end = new THREE.Vector3(...nextNode.position);
        const mid = start.clone().lerp(end, 0.5);
        
        return (
          <group key={`line-${i}`}>
            <mesh position={[mid.x, mid.y, mid.z]}>
              <cylinderGeometry args={[0.015, 0.015, start.distanceTo(end), 8]} />
              <meshStandardMaterial
                color="#64748b"
                opacity={0.6}
                transparent
                emissive="#94a3b8"
                emissiveIntensity={0.1}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0d9488" />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={0.5} />
      
      <FragmentTrail />
      
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
    </>
  );
}

export default function Hero3D() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden border-b border-slate-200/70 min-h-[90vh] flex items-center"
    >
      {/* Gradient background */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-50 via-stone-50/50 to-teal-50/40"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15] [background-image:radial-gradient(circle_at_1px_1px,rgba(30,64,175,0.15)_1px,transparent_0)] [background-size:40px_40px]"
        aria-hidden
      />

      <div className="relative frag-container grid items-center gap-8 py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
        {/* Left: Text Content */}
        <motion.div
          style={{ opacity, scale }}
          className="z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-5xl font-extrabold tracking-tight text-secondary sm:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-secondary via-teal-600 to-teal-700">
              Fragments
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-highlight-dark">
              by FragmentTrails
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-[20ch] text-balance text-3xl font-bold tracking-tight text-secondary sm:text-4xl lg:text-5xl"
          >
            Classroom discussion that stays rigorous
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 max-w-[36rem] text-lg font-medium leading-relaxed text-textMuted sm:text-xl"
          >
            AI-moderated fragment trails—evidence, counterpoints, and quality
            review without social-feed chaos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link
              href={`${frontendAppBaseUrl}/auth/register`}
              className="frag-btn-navy inline-flex min-w-[12rem] justify-center px-7 py-4 text-base font-bold shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              Get started
            </Link>
            <a
              href="#trending"
              className="frag-btn-secondary inline-flex min-w-[12rem] justify-center px-7 py-4 text-base font-bold hover:shadow-lg transition-all duration-300"
            >
              Explore trending trails
            </a>
          </motion.div>

          {/* Visual indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-6 text-sm font-semibold"
          >
            <span className="inline-flex items-center gap-2 text-highlight-dark">
              <FontAwesomeIcon icon={faShieldHalved} className="h-4 w-4" />
              AI integrity screening
            </span>
            <span className="text-slate-300" aria-hidden>•</span>
            <span className="inline-flex items-center gap-2 text-secondary">
              <FontAwesomeIcon icon={faUserCheck} className="h-4 w-4" />
              Human review
            </span>
            <span className="text-slate-300" aria-hidden>•</span>
            <span className="inline-flex items-center gap-2 text-secondary-medium">
              <FontAwesomeIcon icon={faRoute} className="h-4 w-4" />
              Evidence-based trails
            </span>
          </motion.div>
        </motion.div>

        {/* Right: 3D Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[400px] lg:h-[500px] order-first lg:order-last"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-teal-100/50 to-teal-100/50 rounded-3xl blur-3xl" />
          
          {!reducedMotion && (
            <div className="relative h-full rounded-2xl overflow-hidden border border-slate-200/50 bg-gradient-to-br from-white/80 to-teal-50/50 backdrop-blur-sm shadow-2xl">
              <Suspense fallback={
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-secondary border-r-transparent"></div>
                    <p className="mt-4 text-sm text-textMuted">Loading 3D visualization...</p>
                  </div>
                </div>
              }>
                <Canvas
                  camera={{ position: [0, 0, 5], fov: 50 }}
                  gl={{ antialias: true, alpha: true }}
                >
                  <Scene3D />
                </Canvas>
              </Suspense>
            </div>
          )}
          
          {reducedMotion && (
            <div className="relative h-full rounded-2xl overflow-hidden border border-slate-200/50 bg-gradient-to-br from-white/80 to-teal-50/50 backdrop-blur-sm shadow-2xl flex items-center justify-center">
              <div className="text-center px-8">
                <FontAwesomeIcon icon={faRoute} className="h-16 w-16 text-highlight mb-4" />
                <p className="text-lg font-semibold text-secondary">Fragment Trail Network</p>
                <p className="mt-2 text-sm text-textMuted">Connected reasoning chains</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-secondary/60 hover:text-secondary transition-colors"
        >
          <span className="text-xs font-medium">Scroll to explore</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
