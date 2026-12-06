"use client";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Clouds, Cloud, Environment, Sparkles, useGLTF, useProgress } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const P = { v: 0 }; // shared scroll progress 0..1
const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const GOLD = new THREE.Color("#D4AF72"), CREAM = new THREE.Color("#fff4d6");
const SKY = new THREE.Color("#8EC5E8"), NIGHT = new THREE.Color("#080808");

const GOLD_MAT = new THREE.MeshStandardMaterial({ color: "#C98570", metalness: 1, roughness: 0.18, envMapIntensity: 2.2 });
const GEM_MAT = new THREE.MeshPhysicalMaterial({ color: "#ffffff", metalness: 0.15, roughness: 0, clearcoat: 1, ior: 2.4, flatShading: true, envMapIntensity: 3.5 });

const PINK_MAT = new THREE.MeshPhysicalMaterial({ color: "#EDBFD0", metalness: 0.1, roughness: 0, clearcoat: 1, ior: 2.4, flatShading: true, envMapIntensity: 3.2, emissive: "#c87a98", emissiveIntensity: 0.12 });

/** Real ring from /public/models/ring.glb (converted from solitaire_ring.3dm: metal, 40 pave gems, centre stone). */
function Ring() {
  const g = useRef<THREE.Group>(null!);
  const { nodes } = useGLTF("/models/ring.glb") as any;
  useFrame(() => {
    const p = P.v;
    const emerge = ss(0.18, 0.55, p), descend = ss(0.5, 0.8, p), spin = ss(0.5, 0.9, p);
    g.current.position.set(0, THREE.MathUtils.lerp(1.2, -0.2, descend), THREE.MathUtils.lerp(-40, 0, emerge));
    g.current.scale.setScalar(THREE.MathUtils.lerp(0.5, 1, emerge));
    g.current.rotation.set(0.35, spin * Math.PI * 2, 0.1);
    g.current.visible = p > 0.12;
  });
  return (
    <group ref={g}>
      <mesh geometry={nodes.metal.geometry} material={GOLD_MAT} />
      <mesh geometry={nodes.pave.geometry} material={GEM_MAT} />
      <mesh geometry={nodes.stone.geometry} material={PINK_MAT} />
    </group>
  );
}
useGLTF.preload("/models/ring.glb");

const DOME_VERT = `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const DOME_FRAG = `varying vec3 vDir; uniform float uNight; uniform float uGlow;
void main(){
  float h = vDir.y * 0.5 + 0.5;
  vec3 day = mix(vec3(0.80,0.90,0.97), vec3(0.30,0.60,0.88), smoothstep(0.45,0.95,h));
  day = mix(vec3(0.94,0.97,0.99), day, smoothstep(0.30,0.50,h));
  float sun = pow(max(dot(vDir, normalize(vec3(0.0,0.12,-1.0))), 0.0), 5.0);
  day += vec3(1.0,0.93,0.75) * sun * 0.6 * uGlow;
  vec3 night = mix(vec3(0.03), vec3(0.10,0.075,0.04), smoothstep(0.25,0.7,h));
  night += vec3(0.83,0.69,0.45) * sun * 0.35;
  gl_FragColor = vec4(mix(day, night, uNight), 1.0);
}`;

function Sky({ mobile }: { mobile: boolean }) {
  const left = useRef<THREE.Group>(null!), right = useRef<THREE.Group>(null!), back = useRef<THREE.Group>(null!), domeRef = useRef<THREE.Mesh>(null!), sun = useRef<THREE.DirectionalLight>(null!);
  const { scene } = useThree();
  useEffect(() => { scene.background = SKY.clone(); scene.fog = new THREE.Fog(SKY, 20, 70); }, [scene]);
  useFrame(({ clock, camera }) => {
    const p = P.v, open = ss(0.05, 0.4, p), night = ss(0.8, 1, p);
    left.current.position.x = -open * 14 + Math.sin(clock.elapsedTime * 0.1) * 0.4;
    right.current.position.x = open * 14 - Math.sin(clock.elapsedTime * 0.1) * 0.4;
    domeRef.current.position.copy(camera.position);
    const u = (domeRef.current.material as THREE.ShaderMaterial).uniforms; u.uNight.value = night; u.uGlow.value = 0.4 + open * 0.6;
    back.current.position.set(Math.sin(clock.elapsedTime * 0.05) * 0.8, -ss(0.7, 0.95, p) * 20, 0); // distant clouds stay, then sink as the sky darkens
    if (!(scene.background instanceof THREE.Color)) scene.background = SKY.clone();
    if (!scene.fog) scene.fog = new THREE.Fog(SKY, 20, 70);
    const bg = scene.background as THREE.Color; bg.lerpColors(SKY, NIGHT, night);
    (scene.fog as THREE.Fog).color.copy(bg);
    sun.current.color.copy(CREAM).lerp(GOLD, night);
    sun.current.intensity = 2.5 - night * 1.2;
  });
  const n = mobile ? 2 : 3;
  const puffs = (side: number) => Array.from({ length: n }, (_, i) => (
    <Cloud key={i} seed={i + side * 10} segments={mobile ? 8 : 12} bounds={[5, 2, 2]} volume={5}
      position={[side * (2 + i * 2.2), (i % 3) - 1, -8 - i * 2]} color="#ffffff" opacity={0.85} speed={0} />
  ));
  const nb = mobile ? 3 : 6;
  const distant = Array.from({ length: nb }, (_, i) => (
    <Cloud key={"b" + i} seed={50 + i} segments={mobile ? 8 : 12} bounds={[9, 2, 2]} volume={8}
      position={[(i - (nb - 1) / 2) * 7, (i % 2) * 4 - 1, -34 - (i % 3) * 4]} color="#ffffff" opacity={0.75} speed={0} />
  ));
  const floor = Array.from({ length: mobile ? 3 : 5 }, (_, i) => (
    <Cloud key={"f" + i} seed={80 + i} segments={mobile ? 8 : 12} bounds={[8, 1.5, 3]} volume={7}
      position={[(i - 2) * 7, -7 - (i % 2), -14 - (i % 3) * 3]} color="#ffffff" opacity={0.9} speed={0} />
  ));
  const domeMat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: DOME_VERT, fragmentShader: DOME_FRAG, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: { uNight: { value: 0 }, uGlow: { value: 0.4 } } }), []);
  return (
    <>
      <mesh ref={domeRef} material={domeMat} renderOrder={-10} frustumCulled={false}><sphereGeometry args={[60, 24, 16]} /></mesh>
      <directionalLight ref={sun} position={[5, 8, 6]} />
      <Clouds material={THREE.MeshBasicMaterial} limit={260}>
        <group ref={back}>{distant}{floor}</group>
        <group ref={left}>{puffs(-1)}</group>
        <group ref={right}>{puffs(1)}</group>
      </Clouds>
    </>
  );
}

function Rig() {
  useFrame(({ camera }) => {
    const p = P.v, orbit = ss(0.5, 0.9, p) * Math.PI * 2, zoom = ss(0.85, 1, p);
    const r = THREE.MathUtils.lerp(6, 2.2, zoom), y = THREE.MathUtils.lerp(0.5, 0.4, ss(0.5, 0.8, p)) - ss(0.5, 0.8, p) * 0.4;
    camera.position.set(Math.sin(orbit) * r * 0.35, y + zoom * 0.9, Math.cos(orbit * 0.5) * r);
    camera.lookAt(0, THREE.MathUtils.lerp(1, -0.1, ss(0.5, 0.8, p)) + zoom * 0.9, 0);
  });
  return null;
}

export default function Experience() {
  const wrap = useRef<HTMLDivElement>(null), brand = useRef<HTMLImageElement>(null), caps = useRef<HTMLDivElement[]>([]);
  const { progress } = useProgress();
  const [mobile, setMobile] = useState(false), [reduced, setReduced] = useState(false);

  useEffect(() => {
    setMobile(window.innerWidth < 768);
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches; setReduced(rm);
    const st = ScrollTrigger.create({
      trigger: wrap.current, start: "top top", end: "+=600%", pin: true, scrub: rm ? true : 0.5,
      onUpdate: s => {
        P.v = s.progress;
        gsap.set(brand.current, { opacity: 1 - ss(0, 0.12, s.progress), y: -ss(0, 0.12, s.progress) * 40 });
        const w = [[0.2, 0.4, 0.55], [0.55, 0.7, 0.82], [0.88, 0.94, 1.01]];
        caps.current.forEach((c, i) => c && gsap.set(c, { opacity: ss(w[i][0], w[i][1], s.progress) * (1 - ss(w[i][1] + 0.05, w[i][2], s.progress)) }));
      },
    });
    return () => { st.kill(); P.v = 0; };
  }, []);

  const lines = ["Above the clouds, light finds its way.", "A single stone, turning through the sun.", "Every facet, cut by hand."];
  return (
    <div ref={wrap} className="stage">
      <div className={`loader ${progress >= 100 ? "done" : ""}`}>SHREE HARI SHANKAR {Math.round(progress)}%</div>
      <Canvas dpr={[1, 1.5]} camera={{ fov: 35, position: [0, 0.5, 6], near: 0.1, far: 100 }} gl={{ antialias: !mobile, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <Environment preset="city" resolution={256} />
          <Sky mobile={mobile} />
          <Ring />
          {!reduced && <Sparkles count={mobile ? 20 : 40} scale={[10, 6, 10]} size={3} speed={0.3} color="#F2B8A8" />}
          <Rig />
        </Suspense>
      </Canvas>
      <div className="overlay">
        <img ref={brand} className="brand" src="/logo.png" alt="Shree Hari Shankar Jewellers" />
        {lines.map((t, i) => <div key={i} ref={el => { if (el) caps.current[i] = el; }} className="cap">{t}</div>)}
      </div>
    </div>
  );
}
