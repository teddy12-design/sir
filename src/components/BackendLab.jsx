import React, { useState, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text3D, Center, Environment, MeshTransmissionMaterial } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

/* ── 3D Floating Hexagon Logo ─────────────────────────────── */
function NodeLogo({ onClick }) {
  const meshRef = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.05);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1.2}>
      <group ref={meshRef} onClick={onClick} scale={1.4}>
        {/* Outer glow ring */}
        <mesh ref={glowRef}>
          <torusGeometry args={[1.6, 0.03, 16, 64]} />
          <meshStandardMaterial color="#68d391" emissive="#68d391" emissiveIntensity={2} transparent opacity={0.4} />
        </mesh>

        {/* Main hexagonal shape */}
        <mesh>
          <cylinderGeometry args={[1.2, 1.2, 0.3, 6]} />
          <meshStandardMaterial
            color="#1a1a2e"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Inner glowing core */}
        <mesh position={[0, 0.16, 0]}>
          <cylinderGeometry args={[0.9, 0.9, 0.02, 6]} />
          <meshStandardMaterial color="#68d391" emissive="#68d391" emissiveIntensity={1.5} />
        </mesh>

        {/* "N" text approximation with a torus knot */}
        <mesh position={[0, 0, 0.2]}>
          <torusKnotGeometry args={[0.3, 0.06, 64, 8, 2, 3]} />
          <meshStandardMaterial color="#68d391" emissive="#68d391" emissiveIntensity={0.8} metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

/* ── Floating particles ───────────────────────────────────── */
function Particles({ count = 80 }) {
  const meshRef = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#68d391" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

/* ── Glass button (HTML overlay) ──────────────────────────── */
function GlassButton({ onClick, isOpen }) {
  return (
    <motion.button
      onClick={onClick}
      className="relative px-8 py-4 rounded-2xl font-semibold text-sm tracking-wider uppercase cursor-pointer overflow-hidden group"
      style={{
        background: 'linear-gradient(135deg, rgba(104,211,145,0.15), rgba(104,211,145,0.05))',
        border: '1px solid rgba(104, 211, 145, 0.3)',
        color: '#68d391',
        backdropFilter: 'blur(12px)',
      }}
      whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(104,211,145,0.3)' }}
      whileTap={{ scale: 0.97 }}
    >
      <span className="relative z-10">{isOpen ? '✕  Close Terminal' : '⟩_  Open Terminal'}</span>
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{ background: 'linear-gradient(135deg, rgba(104,211,145,0.2), transparent)' }}
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6 }}
      />
    </motion.button>
  );
}

/* ── Terminal overlay ─────────────────────────────────────── */
function Terminal() {
  const jsonData = {
    developer: {
      name: "Tewodros Hulgizie",
      role: "Full-Stack Developer",
      stack: {
        runtime: "Node.js v20 LTS",
        framework: "Express.js",
        database: "MongoDB Atlas",
        orm: "Mongoose",
        auth: "JWT + bcrypt",
        api: "RESTful + GraphQL",
      },
      services: [
        "Payment Integration (Stripe)",
        "Cloud Deployment (AWS / Vercel)",
        "Real-time (Socket.io)",
        "File Storage (S3)",
      ],
      status: "available_for_hire ✓",
    },
  };

  const lines = JSON.stringify(jsonData, null, 2).split('\n');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 30, scale: 0.95 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto mt-8"
    >
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #0d1117 0%, #161b22 100%)',
          border: '1px solid rgba(104, 211, 145, 0.15)',
          boxShadow: '0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(104,211,145,0.08)',
        }}
      >
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-5 py-3.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          <span className="ml-3 text-xs font-mono" style={{ color: 'rgba(255,255,255,0.35)' }}>backend-lab — node</span>
        </div>

        {/* Terminal body */}
        <div className="p-5 overflow-auto" style={{ maxHeight: '420px' }}>
          <div className="font-mono text-xs sm:text-sm leading-relaxed">
            <div className="mb-3" style={{ color: '#68d391' }}>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>$</span> cat developer.json
            </div>
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.02, delay: i * 0.03 }}
                style={{ color: getLineColor(line) }}
              >
                {line}
              </motion.div>
            ))}
            <motion.div
              className="mt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: lines.length * 0.03 + 0.3 }}
            >
              <span style={{ color: '#68d391' }}>
                <span style={{ color: 'rgba(255,255,255,0.4)' }}>$</span> █
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Syntax coloring helper ───────────────────────────────── */
function getLineColor(line) {
  if (line.includes('"') && line.includes(':')) {
    const key = line.split(':')[0];
    if (key.includes('"')) return '#79c0ff'; // keys → blue
  }
  if (line.includes('"') && !line.includes(':')) return '#a5d6ff'; // string values
  if (line.includes('✓')) return '#68d391'; // green highlight
  if (line.includes('[') || line.includes(']') || line.includes('{') || line.includes('}')) return 'rgba(255,255,255,0.3)';
  return 'rgba(255,255,255,0.6)';
}

/* ── Main BackendLab Component ────────────────────────────── */
const BackendLab = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <section
      id="backend-lab"
      className="relative py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0a0a0f 0%, #111127 50%, #0a0a0f 100%)',
      }}
    >
      {/* Radial glow accents */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full -z-0"
        style={{ background: 'radial-gradient(circle, rgba(104,211,145,0.08) 0%, transparent 70%)' }}
      />

      <div className="container-custom relative z-10">
        {/* Section heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-3" style={{ color: '#e2e8f0' }}>
            The Backend <span>Lab</span>
          </h2>
          <p className="text-base md:text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.45)' }}>
            Where server-side magic happens. Click the logo to explore.
          </p>
        </motion.div>

        {/* 3D Canvas */}
        <motion.div
          className="w-full mx-auto mb-8"
          style={{ height: '340px' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <Canvas
            camera={{ position: [0, 0, 6], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
            style={{ cursor: 'pointer' }}
          >
            <ambientLight intensity={0.3} />
            <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
            <pointLight position={[-3, 2, 4]} intensity={1} color="#68d391" />
            <pointLight position={[3, -2, -4]} intensity={0.5} color="#805ad5" />
            <NodeLogo onClick={() => setTerminalOpen((prev) => !prev)} />
            <Particles />
            <Environment preset="night" />
          </Canvas>
        </motion.div>

        {/* Glass Button */}
        <div className="flex justify-center mb-4">
          <GlassButton onClick={() => setTerminalOpen((prev) => !prev)} isOpen={terminalOpen} />
        </div>

        {/* Terminal */}
        <AnimatePresence>
          {terminalOpen && <Terminal />}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BackendLab;
