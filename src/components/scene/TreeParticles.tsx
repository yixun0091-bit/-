import { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { generateTreeParticles } from './treeData';

const TREE_VERT = /* glsl */ `
  uniform float uMorph;
  uniform float uTime;
  uniform float uPixelRatio;

  attribute vec3 aScatterPos;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aPhase;
  attribute float aTwinkleSpeed;

  varying vec3 vColor;
  varying float vTwinkle;
  varying float vIsBright;

  void main() {
    // Cubic ease-in-out curve blended with per-particle stagger
    float stagger = fract(aPhase * 0.159155) * 0.25;
    float localMorph = clamp((uMorph - stagger * (1.0 - uMorph) + stagger * uMorph) * 1.15, 0.0, 1.0);
    // Use smooth global morph with subtle swirl offset during transition
    float t = uMorph * uMorph * (3.0 - 2.0 * uMorph);

    vec3 targetPos = mix(position, aScatterPos, t);

    // Organic swirl mid-transition
    float swirlAmt = sin(t * 3.14159265) * 1.35;
    float ang = swirlAmt * (0.4 + fract(aPhase) * 0.9);
    float cs = cos(ang);
    float sn = sin(ang);
    targetPos.xz = mat2(cs, -sn, sn, cs) * targetPos.xz;

    // Gentle living breathing & floating drift
    float floatAmp = mix(0.035, 0.16, t);
    targetPos.y += sin(uTime * 0.9 + aPhase) * floatAmp;
    targetPos.x += cos(uTime * 0.55 + aPhase * 1.3) * (floatAmp * 0.6);

    vec4 mvPosition = modelViewMatrix * vec4(targetPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.72 + 0.28 * sin(uTime * aTwinkleSpeed + aPhase * 2.0);
    // Highlight golden sparkles brightly so bloom catches them
    float lum = dot(aColor, vec3(0.299, 0.587, 0.114));
    float isGold = smoothstep(0.45, 0.78, lum);
    float flash = pow(max(0.0, sin(uTime * aTwinkleSpeed * 1.4 + aPhase * 5.0)), 6.0) * isGold;

    vTwinkle = twinkle + flash * 0.9;
    vIsBright = isGold + flash * 0.6;
    vColor = aColor;

    float distScale = 230.0 / max(1.5, -mvPosition.z);
    gl_PointSize = clamp(aSize * (1.0 + flash * 0.55) * distScale * uPixelRatio, 1.5, 42.0);
  }
`;

const TREE_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;
  varying float vIsBright;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    // Crisp hot core + silky radial glow halo
    float core = exp(-d * d * 8.5);
    float halo = pow(1.0 - d, 2.2) * 0.72;
    float alpha = (core + halo) * clamp(vTwinkle, 0.35, 1.4);

    // Push champagne/gold highlights slightly above 1.0 so selective Bloom ignites them
    vec3 col = vColor * (0.78 + core * 0.85 + vIsBright * 0.45) * vTwinkle;
    gl_FragColor = vec4(col, alpha);
  }
`;

const DUST_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float drift = mod(uTime * 0.18 + aPhase * 4.0, 14.0);
    p.y = 7.5 - drift;
    p.x += sin(uTime * 0.35 + aPhase * 3.0) * 0.45;
    p.z += cos(uTime * 0.28 + aPhase * 2.3) * 0.45;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float fadeY = smoothstep(-5.0, -2.5, p.y) * smoothstep(7.8, 5.2, p.y);
    float twinkle = 0.5 + 0.5 * sin(uTime * 1.6 + aPhase * 6.0);
    vAlpha = fadeY * (0.28 + 0.62 * twinkle);
    vColor = aColor;

    gl_PointSize = clamp(aSize * (170.0 / max(2.0, -mvPos.z)) * uPixelRatio, 1.0, 16.0);
  }
`;

const DUST_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;
    float alpha = pow(1.0 - d, 2.0) * vAlpha;
    gl_FragColor = vec4(vColor * 1.15, alpha);
  }
`;

interface TreeParticlesProps {
  morphRef: React.MutableRefObject<number>;
}

export function TreeParticles({ morphRef }: TreeParticlesProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const dustMatRef = useRef<THREE.ShaderMaterial>(null);

  const { geometry, uniforms } = useMemo(() => {
    const data = generateTreeParticles(6800);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(data.treePositions, 3));
    geom.setAttribute('aScatterPos', new THREE.BufferAttribute(data.scatterPositions, 3));
    geom.setAttribute('aColor', new THREE.BufferAttribute(data.colors, 3));
    geom.setAttribute('aSize', new THREE.BufferAttribute(data.sizes, 1));
    geom.setAttribute('aPhase', new THREE.BufferAttribute(data.phases, 1));
    geom.setAttribute('aTwinkleSpeed', new THREE.BufferAttribute(data.twinkleSpeeds, 1));
    geom.computeBoundingSphere();

    const uni = {
      uMorph: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    };
    return { geometry: geom, uniforms: uni };
  }, []);

  const { dustGeom, dustUniforms } = useMemo(() => {
    const count = 1350;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const gold = new THREE.Color('#f4d896');
    const pale = new THREE.Color('#e8f4ee');
    const emerald = new THREE.Color('#5ad9a0');
    const tmp = new THREE.Color();

    let s = 133799;
    const rng = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };

    for (let i = 0; i < count; i++) {
      const r = 2.6 + rng() * 14.5;
      const a = rng() * Math.PI * 2;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = -4.5 + rng() * 12.0;
      positions[i * 3 + 2] = Math.sin(a) * r;

      const c = rng();
      if (c < 0.62) tmp.copy(gold);
      else if (c < 0.88) tmp.copy(pale);
      else tmp.copy(emerald);

      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;

      sizes[i] = 0.06 + rng() * 0.14;
      phases[i] = rng() * Math.PI * 2;
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    g.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    g.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    return {
      dustGeom: g,
      dustUniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
    };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      dustGeom.dispose();
    };
  }, [geometry, dustGeom]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uMorph.value = morphRef.current;
    }
    if (dustMatRef.current) {
      dustMatRef.current.uniforms.uTime.value = t;
    }
  });

  return (
    <group>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={matRef}
          vertexShader={TREE_VERT}
          fragmentShader={TREE_FRAG}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points geometry={dustGeom} frustumCulled={false}>
        <shaderMaterial
          ref={dustMatRef}
          vertexShader={DUST_VERT}
          fragmentShader={DUST_FRAG}
          uniforms={dustUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
