"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Float,
  ContactShadows,
  Sparkles,
  RoundedBox,
  MeshDistortMaterial,
} from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  activeStage: number;
  selectedFlavor?: {
    name: string;
    accent: string;
    badge: string;
  };
}

// 1. असली भुने हुए मखाने का हाई-डिटेल बम्प और कलर टेक्सचर
function useRealisticMakhanaTextures() {
  return useMemo(() => {
    if (typeof document === "undefined") return { map: null, bumpMap: null };

    const size = 512;
    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = size;
    colorCanvas.height = size;
    const cCtx = colorCanvas.getContext("2d")!;

    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bCtx = bumpCanvas.getContext("2d")!;

    // बेस क्रीमी आइवरी रंग
    cCtx.fillStyle = "#F6EFE2";
    cCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, size, size);

    // प्राकृतिक रोस्टेड धब्बे, दरारें और उभार
    for (let i = 0; i < 900; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = Math.random() * 16 + 2;

      // कलर वेरिएशन (सुनहरा भूरा और क्रीम)
      cCtx.beginPath();
      cCtx.arc(x, y, r, 0, Math.PI * 2);
      if (i % 5 === 0) {
        cCtx.fillStyle = "rgba(150, 82, 36, 0.16)";
      } else if (i % 3 === 0) {
        cCtx.fillStyle = "rgba(212, 175, 122, 0.22)";
      } else {
        cCtx.fillStyle = "rgba(255, 253, 248, 0.35)";
      }
      cCtx.fill();

      // बम्प मैप (खुरदुरी सतह के लिए)
      const grad = bCtx.createRadialGradient(x, y, 0, x, y, r);
      const isPit = i % 2 === 0;
      grad.addColorStop(0, isPit ? "rgba(30,30,30,0.4)" : "rgba(240,240,240,0.4)");
      grad.addColorStop(1, "rgba(128,128,128,0)");
      bCtx.fillStyle = grad;
      bCtx.beginPath();
      bCtx.arc(x, y, r, 0, Math.PI * 2);
      bCtx.fill();
    }

    const map = new THREE.CanvasTexture(colorCanvas);
    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    map.wrapS = map.wrapT = bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

    return { map, bumpMap };
  }, []);
}

// 2. लग्ज़री पैकेजिंग लेबल टेक्सचर (फ़्लेवर के हिसाब से डायनामिक)
function useLuxuryPouchTexture(flavorName: string, accentColor: string, badgeText: string) {
  return useMemo(() => {
    if (typeof document === "undefined") return null;

    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d")!;

    // रिच मैट ब्लैक और टेक्सचर्ड क्राफ्ट ग्रेडिएंट
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 1024);
    bgGrad.addColorStop(0, "#1C1714");
    bgGrad.addColorStop(0.5, "#28201B");
    bgGrad.addColorStop(1, "#161210");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 1024);

    // सूक्ष्म पेपर फाइबर ग्रेन
    ctx.strokeStyle = "rgba(255, 235, 200, 0.04)";
    for (let i = 0; i < 1200; i++) {
      ctx.beginPath();
      const x = Math.random() * 1024;
      const y = Math.random() * 1024;
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.random() * 25, y + Math.random() * 6);
      ctx.stroke();
    }

    // टॉप गोल्ड फॉयल बैंड
    ctx.fillStyle = "#D4AF37";
    ctx.fillRect(0, 95, 1024, 8);

    // आउटर गोल्ड फ्रेम
    ctx.strokeStyle = "rgba(212, 175, 55, 0.65)";
    ctx.lineWidth = 4;
    ctx.strokeRect(72, 140, 880, 790);

    // ब्रांड मोनोग्राम और नाम
    ctx.fillStyle = "#F5E6C8";
    ctx.font = "bold 56px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("MITHILA HERITAGE", 512, 235);

    ctx.fillStyle = "#D4AF37";
    ctx.font = "600 24px sans-serif";
    ctx.fillText("BIHAR GI-TAGGED • 6 SUTA+ ARTISANAL FOX NUTS", 512, 280);

    // फ़्लेवर रिबन बैंड
    ctx.fillStyle = accentColor || "#B84A27";
    ctx.fillRect(140, 320, 744, 88);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText(flavorName.toUpperCase(), 512, 376);

    // नीचे न्यूट्रिशन और बैज स्ट्रिप
    ctx.fillStyle = "#E5D5B7";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("ROASTED IN PURE GHEE  •  ZERO TRANS FAT  •  HIGH PROTEIN", 512, 855);

    ctx.fillStyle = "#D4AF37";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText(`${badgeText}  |  NET WT. 250g (8.8 oz)`, 512, 900);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 8;
    return tex;
  }, [flavorName, accentColor, badgeText]);
}

// सीन 1: लग्ज़री स्टैंड-अप ज़िपर पाउच (पारदर्शी खिड़की के अंदर असली मखानों के साथ) + एक्सपोर्ट जूट बैग
function StudioPackagingStage({
  flavorName = "Himalayan Pink Salt",
  accentColor = "#C85A32",
  badgeText = "EXPORT GRADE",
}: {
  flavorName?: string;
  accentColor?: string;
  badgeText?: string;
}) {
  const heroGroup = useRef<THREE.Group>(null);
  const floatingSeeds = useRef<THREE.Group>(null);
  const pouchTex = useLuxuryPouchTexture(flavorName, accentColor, badgeText);
  const { map: makhanaMap, bumpMap: makhanaBump } = useRealisticMakhanaTextures();

  // पाउच की खिड़की के अंदर दिखने वाले 26 मखाने
  const windowMakhana = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        x: ((i % 5) - 2) * 0.21 + (Math.random() - 0.5) * 0.08,
        y: -0.35 + Math.floor(i / 5) * 0.13 + (Math.random() - 0.5) * 0.04,
        z: 0.24 + (i % 3) * 0.025,
        rot: [Math.random() * 3, Math.random() * 3, Math.random() * 3] as [number, number, number],
        scale: 0.125 + (i % 3) * 0.015,
      })),
    []
  );

  // हवा में तैरते हुए 10 क्रिस्प मखाने (Zero-gravity floating effect)
  const orbiters = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const angle = (i / 10) * Math.PI * 2;
        return {
          radius: 1.75 + (i % 3) * 0.35,
          y: ((i % 4) - 1.5) * 0.55,
          angle,
          speed: 0.35 + (i % 3) * 0.12,
          scale: 0.16 + (i % 3) * 0.03,
        };
      }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (heroGroup.current) {
      heroGroup.current.rotation.y = Math.sin(t * 0.45) * 0.38;
      heroGroup.current.position.y = Math.sin(t * 1.1) * 0.06;
    }
    if (floatingSeeds.current) {
      floatingSeeds.current.children.forEach((child, i) => {
        const o = orbiters[i];
        const a = o.angle + t * o.speed;
        child.position.x = Math.cos(a) * o.radius;
        child.position.z = Math.sin(a) * o.radius;
        child.position.y = o.y + Math.sin(t * 1.6 + i) * 0.12;
        child.rotation.x = t * 0.8 + i;
        child.rotation.y = t * 0.6;
      });
    }
  });

  return (
    <group position={[0, -0.05, 0]}>
      <group ref={heroGroup}>
        {/* मुख्य स्टैंड-अप क्राफ्ट/मैट पाउच */}
        <group position={[-0.35, 0.05, 0.1]}>
          <RoundedBox args={[1.65, 2.35, 0.54]} radius={0.12} smoothness={6} castShadow receiveShadow>
            <meshStandardMaterial
              map={pouchTex}
              roughness={0.38}
              metalness={0.22}
            />
          </RoundedBox>

          {/* टॉप हीट-सील रिब और ज़िपर ग्रूव */}
          <mesh position={[0, 1.02, 0.272]}>
            <boxGeometry args={[1.56, 0.045, 0.015]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.85} roughness={0.2} />
          </mesh>

          {/* पारदर्शी प्रोडक्ट विंडो (जहाँ अंदर असली मखाने दिखते हैं) */}
          <mesh position={[0, -0.18, 0.273]}>
            <circleGeometry args={[0.52, 48]} />
            <meshPhysicalMaterial
              color="#FFFDF9"
              transparent
              opacity={0.22}
              roughness={0.1}
              metalness={0.1}
              clearcoat={1}
            />
          </mesh>

          {/* विंडो का सुनहरा रिंग बॉर्डर */}
          <mesh position={[0, -0.18, 0.275]}>
            <ringGeometry args={[0.51, 0.54, 48]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.85} roughness={0.25} />
          </mesh>

          {/* विंडो के भीतर भरे हुए असली 6 Suta+ मखाने */}
          {windowMakhana.map((m, idx) => (
            <mesh
              key={idx}
              position={[m.x, m.y, m.z]}
              rotation={m.rot}
              scale={[m.scale, m.scale * 0.9, m.scale * 1.08]}
            >
              <dodecahedronGeometry args={[1, 2]} />
              <meshStandardMaterial
                map={makhanaMap}
                bumpMap={makhanaBump}
                bumpScale={0.03}
                roughness={0.72}
              />
            </mesh>
          ))}
        </group>

        {/* दाईं ओर पीछे होलसेल एक्सपोर्ट जूट सैक */}
        <group position={[1.05, -0.22, -0.35]} rotation={[0, -0.3, 0]}>
          <RoundedBox args={[1.25, 1.5, 0.85]} radius={0.24} smoothness={5} castShadow>
            <meshStandardMaterial color="#9E734F" roughness={0.92} />
          </RoundedBox>
          <mesh position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.32, 0.52, 0.26, 24]} />
            <meshStandardMaterial color="#825B3A" roughness={0.95} />
          </mesh>
          <mesh position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.35, 0.035, 12, 24]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.6} roughness={0.4} />
          </mesh>
        </group>
      </group>

      {/* चारों ओर तैरते हुए असली टेक्सचर वाले मखाने */}
      <group ref={floatingSeeds}>
        {orbiters.map((o, idx) => (
          <mesh
            key={idx}
            scale={[o.scale, o.scale * 0.88, o.scale * 1.06]}
            castShadow
          >
            <dodecahedronGeometry args={[1, 2]} />
            <meshStandardMaterial
              map={makhanaMap}
              bumpMap={makhanaBump}
              bumpScale={0.035}
              roughness={0.68}
            />
          </mesh>
        ))}
      </group>

      <Sparkles count={40} scale={5} size={2.5} speed={0.4} color="#F4D58D" />
    </group>
  );
}

// सीन 2: मिथिला तालाब हार्वेस्टिंग (लहराते पानी + कमल के पत्ते + काले गुरी बीज)
function WetlandHarvestStage() {
  const seedsRef = useRef<THREE.Group>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        x: Math.sin(i * 1.9) * 2.0,
        z: Math.cos(i * 2.4) * 2.0,
        speed: 0.9 + (i % 4) * 0.25,
        phase: i * 0.5,
      })),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (seedsRef.current) {
      seedsRef.current.children.forEach((child, i) => {
        const s = seeds[i];
        child.position.y = 0.09 + Math.sin(t * s.speed + s.phase) * 0.06;
        child.rotation.y = t * 0.6 + s.phase;
      });
    }
  });

  return (
    <group position={[0, -0.35, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[3.3, 64]} />
        <MeshDistortMaterial
          color="#134E5E"
          roughness={0.12}
          metalness={0.75}
          distort={0.2}
          speed={2}
        />
      </mesh>

      {[
        [-1.2, 0.05, -0.8, 0.95],
        [1.3, 0.05, 0.7, 1.05],
        [-0.7, 0.05, 1.2, 0.82],
        [0.95, 0.05, -1.15, 0.88],
      ].map(([x, y, z, s], idx) => (
        <group key={idx} position={[x, y, z]} scale={s}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <cylinderGeometry args={[0.85, 0.82, 0.04, 32]} />
            <meshStandardMaterial color="#2D5A36" roughness={0.55} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
            <ringGeometry args={[0.35, 0.4, 24]} />
            <meshStandardMaterial color="#68A357" roughness={0.45} />
          </mesh>
        </group>
      ))}

      <group ref={seedsRef}>
        {seeds.map((s, idx) => (
          <mesh key={idx} position={[s.x, 0.09, s.z]} scale={0.15} castShadow>
            <icosahedronGeometry args={[1, 2]} />
            <meshStandardMaterial color="#1F140E" roughness={0.2} metalness={0.4} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// सीन 3: लाइव भट्टी रोस्टिंग और पॉपिंग
function BhattiPoppingStage() {
  const puffsRef = useRef<THREE.Group>(null);
  const { map: makhanaMap, bumpMap: makhanaBump } = useRealisticMakhanaTextures();

  const items = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        angle: (i / 30) * Math.PI * 2,
        radius: 0.25 + (i % 5) * 0.28,
        speed: 1.8 + (i % 4) * 0.4,
        phase: i * 0.45,
        scale: 0.2 + (i % 3) * 0.045,
      })),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (puffsRef.current) {
      puffsRef.current.children.forEach((mesh, i) => {
        const p = items[i];
        const cycle = Math.abs(Math.sin(t * p.speed + p.phase));
        mesh.position.y = 0.16 + cycle * 1.5;
        mesh.position.x = Math.cos(p.angle + t * 0.35) * (p.radius + cycle * 0.22);
        mesh.position.z = Math.sin(p.angle + t * 0.35) * (p.radius + cycle * 0.22);
        mesh.rotation.x = t * 1.5 + p.phase;
        mesh.rotation.y = t * 1.2;
      });
    }
  });

  return (
    <group position={[0, -0.5, 0]}>
      <mesh position={[0, -0.25, 0]} castShadow>
        <cylinderGeometry args={[1.9, 2.2, 0.68, 48]} />
        <meshStandardMaterial color="#7C321C" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <cylinderGeometry args={[1.8, 1.3, 0.22, 48]} />
        <meshStandardMaterial
          color="#241F1E"
          roughness={0.35}
          metalness={0.85}
          emissive="#E8531E"
          emissiveIntensity={0.45}
        />
      </mesh>
      <pointLight position={[0, 0.7, 0]} intensity={2.6} color="#FF7833" distance={5.5} />

      <group ref={puffsRef}>
        {items.map((p, idx) => (
          <mesh key={idx} scale={[p.scale, p.scale * 0.9, p.scale * 1.06]} castShadow>
            <dodecahedronGeometry args={[1, 2]} />
            <meshStandardMaterial
              map={makhanaMap}
              bumpMap={makhanaBump}
              bumpScale={0.03}
              roughness={0.7}
            />
          </mesh>
        ))}
      </group>

      <Sparkles count={60} scale={[3.5, 2.8, 3.5]} size={3.2} speed={1.3} color="#FFA94D" />
    </group>
  );
}

export default function Makhana3DScene({ activeStage, selectedFlavor }: SceneProps) {
  return (
    <div className="relative w-full h-[410px] sm:h-[490px] rounded-3xl overflow-hidden bg-[radial-gradient(circle_at_top,#352A23_0%,#1C1613_65%,#120E0C_100%)] border border-[#4A3B30] shadow-2xl">
      {/* ऊपर बाईं ओर लाइव WebGL कंट्रोल बैज */}
      <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-md text-[#F5E6C8] border border-[#D4AF37]/40 px-3.5 py-1.5 rounded-full text-xs font-medium">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>360° Interactive Studio • Touch & Drag to Rotate</span>
      </div>

      {/* नीचे बाईं ओर फ़्लेवर/स्टेज टैग */}
      <div className="absolute bottom-3.5 left-3.5 z-10 bg-black/65 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold">
        {activeStage === 0 && "360° Packaging & 6 Suta+ Window View"}
        {activeStage === 1 && "Stage 1: Mithila Wetland Harvest"}
        {activeStage === 2 && "Stage 2: Traditional Bhatti Popping"}
      </div>

      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 1.35, 4.35], fov: 40 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
      >
        <ambientLight intensity={0.65} color="#FFF4E4" />
        <directionalLight
          position={[4, 6, 5]}
          intensity={1.9}
          castShadow
          shadow-mapSize={[1024, 1024]}
          color="#FFF7EA"
        />
        <spotLight position={[-4, 5, 2]} intensity={1.2} color="#D4AF37" />
        <pointLight position={[0, -1, 3]} intensity={0.6} color="#FF9E6D" />

        {activeStage === 0 && (
          <StudioPackagingStage
            flavorName={selectedFlavor?.name}
            accentColor={selectedFlavor?.accent}
            badgeText={selectedFlavor?.badge}
          />
        )}
        {activeStage === 1 && <WetlandHarvestStage />}
        {activeStage === 2 && <BhattiPoppingStage />}

        <ContactShadows
          position={[0, -1.05, 0]}
          opacity={0.6}
          scale={8}
          blur={2.4}
          far={4}
          color="#000000"
        />

        <Environment preset="city" />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.05}
          autoRotate
          autoRotateSpeed={1.1}
        />
      </Canvas>
    </div>
  );
}
