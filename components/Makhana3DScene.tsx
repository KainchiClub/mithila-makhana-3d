"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Float,
  ContactShadows,
  Sparkles,
  Html,
  RoundedBox,
  MeshDistortMaterial,
} from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  activeStage: number;
}

// प्रोसीजरल ऑर्गेनिक मखाना टेक्सचर (असली भुने हुए दाने जैसा खुरदुरा और सुनहरा प्रभाव)
function useMakhanaTexture() {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // क्रीमी ऑफ-व्हाइट बेस
    ctx.fillStyle = "#F7F1E3";
    ctx.fillRect(0, 0, 512, 512);

    // भुने हुए सुनहरे-भूरे रोस्ट स्पॉट्स और प्राकृतिक दरारें
    for (let i = 0; i < 450; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = Math.random() * 14 + 2;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle =
        i % 3 === 0
          ? "rgba(166, 94, 46, 0.14)"
          : i % 2 === 0
          ? "rgba(218, 185, 142, 0.22)"
          : "rgba(255, 252, 245, 0.4)";
      ctx.fill();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  }, []);
}

// क्राफ्ट पाउच लेबल टेक्सचर
function usePouchLabelTexture() {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // क्राफ्ट पेपर बैकग्राउंड
    ctx.fillStyle = "#D4A373";
    ctx.fillRect(0, 0, 512, 512);

    // फाइबर ग्रेन लाइन्स
    ctx.strokeStyle = "rgba(110, 71, 35, 0.12)";
    for (let i = 0; i < 600; i++) {
      ctx.beginPath();
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.random() * 15, y + Math.random() * 4);
      ctx.stroke();
    }

    // प्रीमियम टेराकोटा लेबल बैंड
    ctx.fillStyle = "#B84A27";
    ctx.fillRect(46, 110, 420, 130);

    // गोल्ड बॉर्डर
    ctx.strokeStyle = "#F4D58D";
    ctx.lineWidth = 4;
    ctx.strokeRect(54, 118, 404, 114);

    // ब्रांड टेक्स्ट
    ctx.fillStyle = "#FFFDF9";
    ctx.font = "bold 34px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("MITHILA HERITAGE", 256, 175);

    ctx.fillStyle = "#F4D58D";
    ctx.font = "600 18px sans-serif";
    ctx.fillText("6 SUTA+ GI-TAGGED FOX NUTS", 256, 210);

    // ट्रांसपेरेंट प्रोडक्ट विंडो सर्कल
    ctx.beginPath();
    ctx.arc(256, 355, 82, 0, Math.PI * 2);
    ctx.fillStyle = "#FAF6EE";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#5C6B54";
    ctx.stroke();

    ctx.fillStyle = "#2C241E";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("100% HAND-ROASTED", 256, 352);
    ctx.fillStyle = "#B84A27";
    ctx.fillText("NET WT. 250g", 256, 376);

    return new THREE.CanvasTexture(canvas);
  }, []);
}

// स्टेज 1: मिथिला का तालाब, कमल के पत्ते और तैरते काले गुरी बीज
function WetlandPondStage() {
  const seedsRef = useRef<THREE.Group>(null);
  const leavesRef = useRef<THREE.Group>(null);

  const seedPositions = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        x: (Math.sin(i * 1.7) * 2.1),
        z: (Math.cos(i * 2.3) * 2.1),
        speed: 0.8 + (i % 5) * 0.25,
        offset: i * 0.6,
        scale: 0.14 + (i % 3) * 0.03,
      })),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (seedsRef.current) {
      seedsRef.current.children.forEach((child, idx) => {
        const data = seedPositions[idx];
        child.position.y = 0.08 + Math.sin(t * data.speed + data.offset) * 0.06;
        child.rotation.x = t * 0.5 + data.offset;
        child.rotation.z = t * 0.4;
      });
    }
    if (leavesRef.current) {
      leavesRef.current.rotation.y = Math.sin(t * 0.2) * 0.08;
    }
  });

  return (
    <group position={[0, -0.3, 0]}>
      {/* लहराता हुआ तालाब का पानी */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[3.4, 64]} />
        <MeshDistortMaterial
          color="#1D5B6E"
          roughness={0.15}
          metalness={0.65}
          distort={0.18}
          speed={1.8}
        />
      </mesh>

      {/* तालाब का मिट्टी का किनारा */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}>
        <ringGeometry args={[3.35, 3.8, 64]} />
        <meshStandardMaterial color="#4A3728" roughness={0.9} />
      </mesh>

      {/* मखाना (Euryale ferox) के विशाल कांटेदार गोल पत्ते */}
      <group ref={leavesRef}>
        {[
          [-1.3, 0.04, -0.9, 0.95],
          [1.4, 0.04, 0.8, 1.05],
          [-0.9, 0.04, 1.3, 0.8],
          [1.1, 0.04, -1.2, 0.85],
        ].map(([x, y, z, s], idx) => (
          <group key={idx} position={[x, y, z]} scale={s}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <cylinderGeometry args={[0.85, 0.82, 0.04, 32]} />
              <meshStandardMaterial color="#3D6B43" roughness={0.65} />
            </mesh>
            {/* पत्ते की उभरी हुई नसें */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
              <ringGeometry args={[0.35, 0.4, 24]} />
              <meshStandardMaterial color="#6D9B58" roughness={0.5} />
            </mesh>
          </group>
        ))}
      </group>

      {/* पानी की सतह पर तैरते चमकदार काले गुरी बीज */}
      <group ref={seedsRef}>
        {seedPositions.map((pos, idx) => (
          <mesh
            key={idx}
            position={[pos.x, 0.08, pos.z]}
            scale={pos.scale}
            castShadow
          >
            <icosahedronGeometry args={[1, 2]} />
            <meshStandardMaterial
              color="#231712"
              roughness={0.28}
              metalness={0.25}
            />
          </mesh>
        ))}
      </group>

      <Sparkles count={35} scale={5} size={2} speed={0.4} color="#A3E4D7" />
    </group>
  );
}

// स्टेज 2: पारंपरिक मिट्टी की भट्टी और उछलते हुए असली खुरदुरे मखाने
function BhattiRoastingStage() {
  const makhanaGroup = useRef<THREE.Group>(null);
  const texture = useMakhanaTexture();

  const puffs = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        angle: (i / 28) * Math.PI * 2,
        radius: 0.3 + (i % 5) * 0.28,
        speed: 1.6 + (i % 4) * 0.45,
        phase: i * 0.4,
        scale: 0.22 + (i % 3) * 0.05,
      })),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (makhanaGroup.current) {
      makhanaGroup.current.children.forEach((mesh, i) => {
        const p = puffs[i];
        const popCycle = Math.abs(Math.sin(t * p.speed + p.phase));
        mesh.position.y = 0.15 + popCycle * 1.45;
        mesh.position.x = Math.cos(p.angle + t * 0.3) * (p.radius + popCycle * 0.25);
        mesh.position.z = Math.sin(p.angle + t * 0.3) * (p.radius + popCycle * 0.25);
        mesh.rotation.x = t * 1.4 + p.phase;
        mesh.rotation.y = t * 1.1;
        const s = p.scale * (0.85 + popCycle * 0.35);
        mesh.scale.set(s, s * 0.92, s * 1.05);
      });
    }
  });

  return (
    <group position={[0, -0.5, 0]}>
      {/* पारंपरिक टेराकोटा मिट्टी की भट्टी */}
      <mesh position={[0, -0.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.95, 2.25, 0.7, 48]} />
        <meshStandardMaterial color="#8C3B22" roughness={0.85} />
      </mesh>

      {/* भट्टी की लोहे की गर्म कड़ाही */}
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <cylinderGeometry args={[1.85, 1.35, 0.22, 48]} />
        <meshStandardMaterial
          color="#2B2625"
          roughness={0.45}
          metalness={0.8}
          emissive="#D94E1F"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* भट्टी की आग की चमक */}
      <pointLight position={[0, 0.6, 0]} intensity={2.2} color="#FF6B2B" distance={5} />

      {/* उछलते हुए ऑर्गेनिक टेक्सचर वाले मखाने */}
      <group ref={makhanaGroup}>
        {puffs.map((p, idx) => (
          <mesh key={idx} castShadow>
            <dodecahedronGeometry args={[1, 2]} />
            <meshStandardMaterial
              map={texture}
              color="#FFFDF8"
              roughness={0.78}
              metalness={0.02}
            />
          </mesh>
        ))}
      </group>

      {/* चिंगारियां और धुएं के कण */}
      <Sparkles count={55} scale={[3.5, 2.8, 3.5]} size={3.2} speed={1.2} color="#FF9F43" />
    </group>
  );
}

// स्टेज 3: 360° स्टैंड-अप क्राफ्ट पाउच + होलसेल जूट मास्टर बोरी
function PackagingInspectionStage() {
  const groupRef = useRef<THREE.Group>(null);
  const labelTexture = usePouchLabelTexture();
  const makhanaTexture = useMakhanaTexture();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.45;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef} position={[0, -0.1, 0]}>
        {/* रिटेल स्टैंड-अप क्राफ्ट ज़िपर पाउच (बाएं) */}
        <group position={[-0.75, 0.15, 0.2]} rotation={[0, 0.2, 0]}>
          <RoundedBox args={[1.45, 2.05, 0.48]} radius={0.1} smoothness={4} castShadow>
            <meshStandardMaterial
              map={labelTexture}
              roughness={0.72}
              metalness={0.05}
            />
          </RoundedBox>
          {/* टॉप ज़िपर सील लाइन */}
          <mesh position={[0, 0.82, 0.245]}>
            <boxGeometry args={[1.38, 0.05, 0.02]} />
            <meshStandardMaterial color="#8C3B22" roughness={0.4} />
          </mesh>
        </group>

        {/* होलसेल जूट बर्लैप मास्टर सैक (दाएं) */}
        <group position={[0.95, -0.15, -0.15]} rotation={[0, -0.25, 0]}>
          <RoundedBox args={[1.35, 1.55, 0.85]} radius={0.22} smoothness={4} castShadow>
            <meshStandardMaterial color="#A67B5B" roughness={0.95} />
          </RoundedBox>
          {/* बोरी का बंधा हुआ ऊपरी मुंह */}
          <mesh position={[0, 0.82, 0]}>
            <cylinderGeometry args={[0.35, 0.55, 0.28, 24]} />
            <meshStandardMaterial color="#8B5E3C" roughness={0.95} />
          </mesh>
          {/* लाल सुतली की रस्सी */}
          <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.38, 0.04, 12, 24]} />
            <meshStandardMaterial color="#B84A27" roughness={0.6} />
          </mesh>
        </group>

        {/* सामने बिखरे हुए 3 बड़े एक्सपोर्ट-ग्रेड 6 Suta+ मखाने */}
        {[
          [-0.15, -0.78, 0.75],
          [0.22, -0.82, 0.85],
          [0.02, -0.75, 1.02],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]} scale={0.22} castShadow>
            <dodecahedronGeometry args={[1, 2]} />
            <meshStandardMaterial map={makhanaTexture} roughness={0.75} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function Makhana3DScene({ activeStage }: SceneProps) {
  return (
    <div className="relative w-full h-[380px] sm:h-[460px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#EFE6D5] via-[#E5D7C1] to-[#D6C3A5] border border-[#C9B393] shadow-xl">
      {/* ऊपर बाईं तरफ इंटरैक्टिव बैज */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-[#2C241E]/85 backdrop-blur-md text-[#FAF6EE] px-3 py-1.5 rounded-full text-xs font-medium shadow">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Interactive 360° WebGL • Drag to Rotate</span>
      </div>

      {/* नीचे दाईं तरफ स्टेज इंडिकेटर */}
      <div className="absolute bottom-3 right-3 z-10 bg-white/80 backdrop-blur-md text-[#2C241E] px-3 py-1 rounded-full text-[11px] font-semibold border border-[#D4C3A8]">
        {activeStage === 0 && "Stage 1: Mithila Wetland Harvest"}
        {activeStage === 1 && "Stage 2: Live Bhatti Popping"}
        {activeStage === 2 && "Stage 3: Retail & Bulk Packaging"}
      </div>

      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 1.6, 4.4], fov: 42 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <ambientLight intensity={0.75} color="#FFF8EE" />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.6}
          castShadow
          shadow-mapSize={[1024, 1024]}
          color="#FFF3E0"
        />
        <spotLight position={[-4, 4, -2]} intensity={0.8} color="#D4A373" />

        {activeStage === 0 && <WetlandPondStage />}
        {activeStage === 1 && <BhattiRoastingStage />}
        {activeStage === 2 && <PackagingInspectionStage />}

        <ContactShadows
          position={[0, -0.95, 0]}
          opacity={0.45}
          scale={8}
          blur={2.2}
          far={4}
        />

        <Environment preset="sunset" />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.1}
          autoRotate
          autoRotateSpeed={0.9}
        />
      </Canvas>
    </div>
  );
}
