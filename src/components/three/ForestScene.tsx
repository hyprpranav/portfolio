import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface ForestSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

/**
 * Generates an organic botanical foliage silhouette texture on an offscreen canvas
 * so depth layers resemble natural forest canopy clusters rather than geometric primitives.
 */
function createCanopyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);

    // Draw overlapping organic leaf & branch clusters
    const drawLeaf = (
      x: number,
      y: number,
      len: number,
      wid: number,
      angle: number,
      color: string,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(len * 0.35, -wid, len * 0.75, -wid * 0.7, len, 0);
      ctx.bezierCurveTo(len * 0.75, wid * 0.7, len * 0.35, wid, 0, 0);
      ctx.fill();
      ctx.restore();
    };

    // Soft misty canopy base
    const grad = ctx.createRadialGradient(256, 256, 30, 256, 256, 240);
    grad.addColorStop(0, 'rgba(18, 52, 28, 0.55)');
    grad.addColorStop(0.65, 'rgba(8, 26, 14, 0.25)');
    grad.addColorStop(1, 'rgba(4, 11, 6, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Botanical leaf cluster spray
    const palette = ['#0d2e18', '#154425', '#1d5a31', '#276d3b', '#4d7c0f'];
    for (let i = 0; i < 68; i++) {
      const a = (i / 68) * Math.PI * 2 + (i % 3) * 0.25;
      const r = 30 + ((i * 37) % 165);
      const lx = 256 + Math.cos(a) * r;
      const ly = 256 + Math.sin(a) * r * 0.85;
      const len = 36 + ((i * 19) % 52);
      const wid = len * 0.28;
      const col = palette[i % palette.length];
      drawLeaf(lx, ly, len, wid, a + 0.4, col, 0.42 + (i % 4) * 0.12);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Custom GLSL Volumetric Sunbeams gently breathing across the forest canopy.
 */
const Sunbeams: React.FC<{
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}> = ({ scrollProgressRef, reducedMotion }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uColorA: { value: new THREE.Color('#c4f83e') },
      uColorB: { value: new THREE.Color('#10b981') },
    }),
    []
  );

  const vertexShader = `
    varying vec2 vUv;
    uniform float uTime;
    void main() {
      vUv = uv;
      vec3 pos = position;
      pos.x += sin(uTime * 0.35 + uv.y * 2.4) * 0.25 * (1.0 - uv.y);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `;

  const fragmentShader = `
    varying vec2 vUv;
    uniform float uTime;
    uniform float uScroll;
    uniform vec3 uColorA;
    uniform vec3 uColorB;

    void main() {
      // Diagonal volumetric shaft pattern
      float diag = vUv.x * 0.72 + (1.0 - vUv.y) * 0.45;
      float beam1 = pow(max(0.0, sin(diag * 14.0 + uTime * 0.25)), 6.0);
      float beam2 = pow(max(0.0, sin(diag * 23.0 - uTime * 0.18 + 1.2)), 8.0);
      float shafts = beam1 * 0.65 + beam2 * 0.45;

      // Vertical & radial fade
      float vertFade = smoothstep(0.0, 0.45, vUv.y) * smoothstep(1.0, 0.35, vUv.y * 0.55);
      float edgeFade = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.65, vUv.x);
      float intensity = shafts * vertFade * edgeFade * (0.14 + 0.08 * sin(uScroll * 6.283));

      vec3 col = mix(uColorB, uColorA, vUv.y * 0.75);
      gl_FragColor = vec4(col, intensity);
    }
  `;

  useFrame((_, delta) => {
    if (!reducedMotion) {
      uniforms.uTime.value += delta;
    }
    uniforms.uScroll.value = scrollProgressRef.current;
    if (meshRef.current) {
      meshRef.current.position.z = -12 - scrollProgressRef.current * 28;
    }
  });

  return (
    <mesh ref={meshRef} position={[3, 4, -12]} rotation={[0, 0, -0.22]}>
      <planeGeometry args={[28, 22, 16, 16]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};

/**
 * Floating atmospheric spores / pollen motes lit by forest shafts.
 */
const ForestSpores: React.FC<{
  count: number;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}> = ({ count, scrollProgressRef, reducedMotion }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, phases, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    const sz = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = 10 - Math.random() * 68;
      ph[i] = Math.random() * Math.PI * 2;
      sz[i] = 0.6 + Math.random() * 1.9;
    }
    return { positions: pos, phases: ph, sizes: sz };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    }),
    []
  );

  const vertexShader = `
    attribute float aPhase;
    attribute float aSize;
    varying float vAlpha;
    varying float vMix;
    uniform float uTime;
    uniform float uPixelRatio;

    void main() {
      vec3 pos = position;
      pos.y += mod(uTime * 0.22 + aPhase, 18.0) - 9.0;
      pos.x += sin(uTime * 0.45 + aPhase) * 0.65;
      pos.z += cos(uTime * 0.3 + aPhase) * 0.45;

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = aSize * uPixelRatio * (110.0 / max(1.0, -mvPosition.z));
      gl_Position = projectionMatrix * mvPosition;

      vAlpha = 0.28 + 0.55 * (0.5 + 0.5 * sin(uTime * 1.4 + aPhase * 3.0));
      vMix = fract(aPhase * 1.7);
    }
  `;

  const fragmentShader = `
    varying float vAlpha;
    varying float vMix;
    void main() {
      float d = distance(gl_PointCoord, vec2(0.5));
      if (d > 0.5) discard;
      float glow = pow(1.0 - d * 2.0, 2.2);
      vec3 lime = vec3(0.77, 0.97, 0.24);
      vec3 emerald = vec3(0.20, 0.83, 0.52);
      vec3 color = mix(emerald, lime, vMix);
      gl_FragColor = vec4(color, glow * vAlpha);
    }
  `;

  useFrame((_, delta) => {
    if (!reducedMotion) {
      uniforms.uTime.value += delta;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = scrollProgressRef.current * 0.14;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aPhase"
          count={count}
          array={phases}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aSize"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

/**
 * Wind-swaying layered canopy silhouettes positioned along the camera path.
 */
const CanopyDepthLayers: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const texture = useMemo(() => createCanopyTexture(), []);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  const layers = useMemo(
    () => [
      { pos: [-7.5, 3.6, 2], scale: 8, rot: 0.2, opacity: 0.45 },
      { pos: [7.8, 3.4, 0], scale: 8.5, rot: -0.35, opacity: 0.42 },
      { pos: [-9, -3.5, -8], scale: 10, rot: 0.6, opacity: 0.5 },
      { pos: [8.5, 4.2, -16], scale: 11, rot: -0.2, opacity: 0.48 },
      { pos: [-8, 3.2, -24], scale: 12, rot: 0.5, opacity: 0.42 },
      { pos: [9, -2.8, -32], scale: 12.5, rot: -0.4, opacity: 0.46 },
      { pos: [-7, 4.5, -42], scale: 13, rot: 0.1, opacity: 0.42 },
      { pos: [7.5, 3.8, -50], scale: 14, rot: -0.3, opacity: 0.4 },
    ],
    []
  );

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const sway = Math.sin(t * 0.45 + idx * 1.1) * 0.035;
      child.rotation.z = layers[idx].rot + sway;
      child.position.x = layers[idx].pos[0] + Math.cos(t * 0.3 + idx) * 0.12;
    });
  });

  return (
    <group ref={groupRef}>
      {layers.map((layer, idx) => (
        <mesh
          key={idx}
          position={layer.pos as [number, number, number]}
          rotation={[0, 0, layer.rot]}
        >
          <planeGeometry args={[layer.scale, layer.scale]} />
          <meshBasicMaterial
            map={texture}
            transparent
            opacity={layer.opacity}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Scroll-driven Camera & Dynamic Atmospheric Fog Controller.
 */
const ForestCameraAndFog: React.FC<{
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}> = ({ scrollProgressRef, reducedMotion }) => {
  const { camera, scene } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetPos = useRef(new THREE.Vector3(0, 0, 10));

  // Pre-allocated colors for fog transitions across chapters
  const fogColors = useMemo(
    () => [
      new THREE.Color('#040b06'), // 01 Hero dark forest
      new THREE.Color('#091e11'), // 02 About sunlit clearing
      new THREE.Color('#05160e'), // 03 Technical exploration
      new THREE.Color('#041009'), // 04 Project labs
      new THREE.Color('#0b1a0d'), // 05 Experience warm canopy
      new THREE.Color('#08170c'), // 06 Achievements
      new THREE.Color('#061a0f'), // 07 Contact peaceful clearing
    ],
    []
  );
  const workColor = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useFrame((_, delta) => {
    const p = Math.min(Math.max(scrollProgressRef.current, 0), 1);

    // Smoothly move camera deeper into the forest canopy along Z + gentle lateral arc
    const desiredZ = 10 - p * 42;
    const desiredX =
      Math.sin(p * Math.PI * 2) * 1.1 +
      (reducedMotion ? 0 : mouseRef.current.x * 0.45);
    const desiredY =
      Math.cos(p * Math.PI * 1.5) * 0.45 +
      (reducedMotion ? 0 : -mouseRef.current.y * 0.3);

    targetPos.current.set(desiredX, desiredY, desiredZ);
    camera.position.lerp(targetPos.current, Math.min(delta * 4.5, 1));
    camera.lookAt(desiredX * 0.35, desiredY * 0.35, desiredZ - 14);

    // Interpolate exponential atmospheric fog color smoothly
    const scaled = p * (fogColors.length - 1);
    const idx = Math.min(Math.floor(scaled), fogColors.length - 2);
    const frac = scaled - idx;
    workColor.copy(fogColors[idx]).lerp(fogColors[idx + 1], frac);

    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(workColor);
      scene.fog.density = 0.032 - Math.sin(p * Math.PI) * 0.008;
    }
  });

  return (
    <>
      <fogExp2 attach="fog" args={['#040b06', 0.032]} />
      <ambientLight intensity={0.45} color="#a7f3d0" />
      <directionalLight position={[8, 12, 6]} intensity={0.9} color="#d9f99d" />
    </>
  );
};

export const ForestScene: React.FC<ForestSceneProps> = ({
  scrollProgressRef,
  reducedMotion,
}) => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const sporeCount = reducedMotion ? 80 : isMobile ? 150 : 380;

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none select-none"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 10], fov: 52, near: 0.1, far: 90 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <ForestCameraAndFog
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
        />
        <CanopyDepthLayers reducedMotion={reducedMotion} />
        <Sunbeams
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
        />
        <ForestSpores
          count={sporeCount}
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
};

export default ForestScene;
