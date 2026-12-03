"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Sparkles, ContactShadows, Environment, RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  stage: number;
  mode: "retail" | "wholesale";
  flavourColor: string;
}

function PondScene() {
  const waterRef = useRef<THREE.Mesh>(null);
  const seedsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (waterRef.current) {
      waterRef.current.position.y = Math.sin(t * 1.5) * 0.04 - 0.5;
    }
    if (seedsRef.current) {
      seedsRef.current.rotation.y = t * 0.25;
    }
  });

  return (
    <group>
      <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
        <circleGeometry args={[3.5, 64]} />
        <meshStandardMaterial color="#3A6B5C" roughness={0.15} metalness={0.6} />
      </mesh>

      {[
        [-1.3, -0.42, 0.8],
        [1.4, -0.42, -0.6],
        [-0.7, -0.42, -1.4],
        [1.1, -0.42, 1.2],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]} rotation={[-Math.PI / 2, 0, idx]}>
          <circleGeometry args={[0.55, 32]} />
          <meshStandardMaterial color="#5E8C61" roughness={0.6} />
        </mesh>
      ))}

      <group ref={seedsRef}>
        {Array.from({ length: 18 }).map((_, i) => {
          const angle = (i / 18) * Math.PI * 2;
          const radius = 0.6 + (i % 3) * 0.45;
          return (
            <Float key={i} speed={2} rotationIntensity={1} floatIntensity={0.6}>
              <mesh position={[Math.cos(angle) * radius, 0.1 + (i % 2) * 0.2, Math.sin(angle) * radius]} castShadow>
                <sphereGeometry args={[0.14, 24, 24]} />
                <meshStandardMaterial color="#3B2314" roughness={0.4} />
              </mesh>
            </Float>
          );
        })}
      </group>
      <Sparkles count={40} scale={4} size={2} speed={0.4} color="#A7D7C5" />
    </group>
  );
}

function RoastingScene() {
  const puffsRef = useRef<THREE.Group>(null);

  const puffPositions = useMemo(
    () =>
      Array.from({ length: 28 }).map(() => [
        (Math.random() - 0.5) * 2.8,
        (Math.random() - 0.5) * 1.8 + 0.3,
        (Math.random() - 0.5) * 2.8,
      ]),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (puffsRef.current) {
      puffsRef.current.rotation.y = t * 0.35;
      puffsRef.current.children.forEach((child, idx) => {
        child.position.y += Math.sin(t * 3 + idx) * 0.004;
      });
    }
  });

  return (
    <group>
      <mesh position={[0, -0.75, 0]} receiveShadow>
        <cylinderGeometry args={[1.9, 1.4, 0.7, 48]} />
        <meshStandardMaterial color="#B85032" roughness={0.75} />
      </mesh>
      <mesh position={[0, -0.39, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.75, 48]} />
        <meshStandardMaterial color="#FF6B35" emissive="#D9381E" emissiveIntensity={1.5} roughness={0.8} />
      </mesh>

      <group ref={puffsRef}>
        {puffPositions.map((pos, idx) => (
          <Float key={idx} speed={3} rotationIntensity={1.5} floatIntensity={1}>
            <mesh position={pos as [number, number, number]} castShadow>
              <dodecahedronGeometry args={[0.22, 1]} />
              <meshStandardMaterial color="#FFFDF7" roughness={0.35} />
            </mesh>
          </Float>
        ))}
      </group>

      <Sparkles count={70} scale={3.5} size={3.5} speed={1.2} color="#FF9E44" />
    </group>
  );
}

function PackagingScene({ mode, flavourColor }: { mode: "retail" | "wholesale"; flavourColor: string }) {
  const packRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (packRef.current) {
      packRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.6) * 0.45;
    }
  });

  return (
    <group ref={packRef} position={[0, 0.1, 0]}>
      {mode === "retail" ? (
        <group>
          <RoundedBox args={[1.8, 2.5, 0.55]} radius={0.12} smoothness={4} castShadow>
            <meshStandardMaterial color="#C8A27C" roughness={0.75} />
          </RoundedBox>
          <mesh position={[0, 0.95, 0.28]}>
            <boxGeometry args={[1.72, 0.05, 0.02]} />
            <meshStandardMaterial color="#8F3A22" />
          </mesh>
          <mesh position={[0, 0.55, 0.285]}>
            <planeGeometry args={[1.5, 0.45]} />
            <meshStandardMaterial color="#B85032" />
          </mesh>
          <Text position={[0, 0.57, 0.3]} fontSize={0.14} color="#F5F0E6" anchorX="center" anchorY="middle">
            MITHILA HERITAGE
          </Text>
          <mesh position={[0, 0.25, 0.285]}>
            <planeGeometry args={[1.5, 0.14]} />
            <meshStandardMaterial color={flavourColor} />
          </mesh>
          <mesh position={[0, -0.35, 0.285]}>
            <circleGeometry args={[0.48, 32]} />
            <meshStandardMaterial color="#FFFDF7" roughness={0.3} />
          </mesh>
        </group>
      ) : (
        <group>
          <RoundedBox args={[2.1, 2.6, 0.95]} radius={0.28} smoothness={6} castShadow>
            <meshStandardMaterial color="#B5946B" roughness={0.9} />
          </RoundedBox>
          <mesh position={[0, 1.38, 0]}>
            <cylinderGeometry args={[0.45, 0.65, 0.35, 24]} />
            <meshStandardMaterial color="#A38259" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.52, 0.05, 16, 32]} />
            <meshStandardMaterial color="#B85032" />
          </mesh>
          <mesh position={[0, 0.1, 0.485]}>
            <planeGeometry args={[1.6, 1.1]} />
            <meshStandardMaterial color="#6B8E6B" />
          </mesh>
          <Text position={[0, 0.22, 0.5]} fontSize={0.16} color="#F5F0E6" anchorX="center" anchorY="middle">
            6 SUTA+ EXPORT BULK
          </Text>
          <Text position={[0, -0.08, 0.5]} fontSize={0.11} color="#F5F0E6" anchorX="center" anchorY="middle">
            FOOD GRADE INNER LINER
          </Text>
        </group>
      )}
      <Sparkles count={25} scale={3} size={2} speed={0.3} color="#C89B3C" />
    </group>
  );
}

export default function Makhana3DScene({ stage, mode, flavourColor }: SceneProps) {
  return (
    <div className="w-full h-[420px] md:h-[520px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#EDE4D3] to-[#DFD3BE] border border-[#B85032]/20 shadow-xl relative">
      <Canvas shadows camera={{ position: [0, 0.8, 4.4], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[5, 8, 5]} intensity={1.4} castShadow />
        <pointLight position={[-4, 3, -4]} intensity={0.6} color="#B85032" />
        <Environment preset="sunset" />

        {stage === 0 && <PondScene />}
        {stage === 1 && <RoastingScene />}
        {stage === 2 && <PackagingScene mode={mode} flavourColor={flavourColor} />}

        <ContactShadows position={[0, -1.25, 0]} opacity={0.45} scale={8} blur={2.2} />
        <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 4} />
      </Canvas>

      <div className="absolute bottom-3 left-3 bg-[#262322]/80 backdrop-blur-md text-[#F5F0E6] text-xs px-3 py-1.5 rounded-full">
        🖱️ Drag to rotate 360° • Live 3D Render
      </div>
    </div>
  );
}
