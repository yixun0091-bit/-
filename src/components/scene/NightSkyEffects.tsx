import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createRng(seed = 88481225) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Soft layered bokeh snow shader
const SNOW_SOFT_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aDrift;

  varying float vAlpha;

  void main() {
    vec3 p = position;
    float spanY = 18.0;
    float fall = mod(uTime * aSpeed + aPhase * 7.3, spanY);
    p.y = 9.5 - fall;

    // Natural sinusoidal winter breeze
    p.x += sin(uTime * 0.42 + aPhase * 4.1) * aDrift + cos(uTime * 0.19 + p.y * 0.25) * 0.35;
    p.z += cos(uTime * 0.34 + aPhase * 3.7) * (aDrift * 0.85);

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float fadeY = smoothstep(-8.2, -5.2, p.y) * smoothstep(9.5, 6.8, p.y);
    float twinkle = 0.72 + 0.28 * sin(uTime * 1.4 + aPhase * 9.0);
    vAlpha = fadeY * twinkle * 0.78;

    float dist = max(2.2, -mvPos.z);
    gl_PointSize = clamp(aSize * (210.0 / dist) * uPixelRatio, 1.5, 18.0);
  }
`;

const SNOW_SOFT_FRAG = /* glsl */ `
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;
    float soft = pow(1.0 - d, 1.85);
    vec3 col = mix(vec3(0.84, 0.94, 0.91), vec3(1.0, 0.98, 0.92), soft);
    gl_FragColor = vec4(col, soft * vAlpha);
  }
`;

// Crisp 6-pointed procedural crystal snowflake shader for mid/foreground depth
const SNOW_CRYSTAL_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aSpin;

  varying float vAlpha;
  varying float vRot;

  void main() {
    vec3 p = position;
    float spanY = 16.5;
    float fall = mod(uTime * aSpeed + aPhase * 5.9, spanY);
    p.y = 8.8 - fall;

    p.x += sin(uTime * 0.55 + aPhase * 3.1) * 0.75 + uTime * 0.08 * sin(aPhase);
    p.x = mod(p.x + 15.0, 30.0) - 15.0;
    p.z += cos(uTime * 0.41 + aPhase * 2.7) * 0.55;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float fadeY = smoothstep(-7.5, -4.8, p.y) * smoothstep(8.8, 6.2, p.y);
    float shimmer = 0.76 + 0.24 * sin(uTime * 2.2 + aPhase * 6.0);
    vAlpha = fadeY * shimmer * 0.88;
    vRot = uTime * aSpin + aPhase * 6.28318;

    float dist = max(2.4, -mvPos.z);
    gl_PointSize = clamp(aSize * (250.0 / dist) * uPixelRatio, 3.0, 26.0);
  }
`;

const SNOW_CRYSTAL_FRAG = /* glsl */ `
  varying float vAlpha;
  varying float vRot;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float cs = cos(vRot);
    float sn = sin(vRot);
    uv = mat2(cs, -sn, sn, cs) * uv;

    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    float ang = atan(uv.y, uv.x);
    // 6-branch crystalline snowflake silhouette
    float rays = pow(abs(cos(ang * 3.0)), 6.0);
    float core = exp(-d * d * 9.0);
    float arms = rays * smoothstep(1.0, 0.12, d) * 0.85;
    float halo = pow(1.0 - d, 2.8) * 0.35;

    float alpha = (core + arms + halo) * vAlpha;
    if (alpha < 0.02) discard;

    vec3 col = mix(vec3(0.86, 0.95, 0.93), vec3(1.0, 0.97, 0.88), core);
    gl_FragColor = vec4(col * 1.12, alpha);
  }
`;

export function BackgroundSnowfall() {
  const softMatRef = useRef<THREE.ShaderMaterial>(null);
  const crystalMatRef = useRef<THREE.ShaderMaterial>(null);

  const { softGeom, softUniforms, crystalGeom, crystalUniforms } = useMemo(() => {
    const rng = createRng(20261224);

    // 1,900 soft distant & mid-layer snowflakes
    const softCount = 1900;
    const sPos = new Float32Array(softCount * 3);
    const sSize = new Float32Array(softCount);
    const sPhase = new Float32Array(softCount);
    const sSpeed = new Float32Array(softCount);
    const sDrift = new Float32Array(softCount);

    for (let i = 0; i < softCount; i++) {
      const i3 = i * 3;
      const spread = 24.0;
      sPos[i3] = (rng() - 0.5) * spread * 1.2;
      sPos[i3 + 1] = (rng() - 0.5) * 18.0;
      // Place slightly more flakes in background depth for rich winter atmosphere
      const zRoll = rng();
      sPos[i3 + 2] = zRoll < 0.65 ? -2.0 - rng() * 19.0 : (rng() - 0.5) * 16.0;

      sSize[i] = 0.09 + rng() * 0.24;
      sPhase[i] = rng() * 6.28318;
      sSpeed[i] = 0.42 + rng() * 0.85;
      sDrift[i] = 0.35 + rng() * 0.95;
    }

    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    sg.setAttribute('aSize', new THREE.BufferAttribute(sSize, 1));
    sg.setAttribute('aPhase', new THREE.BufferAttribute(sPhase, 1));
    sg.setAttribute('aSpeed', new THREE.BufferAttribute(sSpeed, 1));
    sg.setAttribute('aDrift', new THREE.BufferAttribute(sDrift, 1));

    // 480 detailed crystal snowflakes drifting gently through mid & foreground
    const crystalCount = 480;
    const cPos = new Float32Array(crystalCount * 3);
    const cSize = new Float32Array(crystalCount);
    const cPhase = new Float32Array(crystalCount);
    const cSpeed = new Float32Array(crystalCount);
    const cSpin = new Float32Array(crystalCount);

    for (let i = 0; i < crystalCount; i++) {
      const i3 = i * 3;
      cPos[i3] = (rng() - 0.5) * 26.0;
      cPos[i3 + 1] = (rng() - 0.5) * 16.0;
      cPos[i3 + 2] = (rng() - 0.5) * 20.0 - 1.5;

      cSize[i] = 0.22 + rng() * 0.30;
      cPhase[i] = rng() * 6.28318;
      cSpeed[i] = 0.55 + rng() * 0.72;
      cSpin[i] = (rng() - 0.5) * 1.1;
    }

    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.BufferAttribute(cPos, 3));
    cg.setAttribute('aSize', new THREE.BufferAttribute(cSize, 1));
    cg.setAttribute('aPhase', new THREE.BufferAttribute(cPhase, 1));
    cg.setAttribute('aSpeed', new THREE.BufferAttribute(cSpeed, 1));
    cg.setAttribute('aSpin', new THREE.BufferAttribute(cSpin, 1));

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    return {
      softGeom: sg,
      softUniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
      },
      crystalGeom: cg,
      crystalUniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
      },
    };
  }, []);

  useEffect(() => {
    return () => {
      softGeom.dispose();
      crystalGeom.dispose();
    };
  }, [softGeom, crystalGeom]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (softMatRef.current) softMatRef.current.uniforms.uTime.value = t;
    if (crystalMatRef.current) crystalMatRef.current.uniforms.uTime.value = t;
  });

  return (
    <group>
      <points geometry={softGeom} frustumCulled={false}>
        <shaderMaterial
          ref={softMatRef}
          vertexShader={SNOW_SOFT_VERT}
          fragmentShader={SNOW_SOFT_FRAG}
          uniforms={softUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points geometry={crystalGeom} frustumCulled={false}>
        <shaderMaterial
          ref={crystalMatRef}
          vertexShader={SNOW_CRYSTAL_VERT}
          fragmentShader={SNOW_CRYSTAL_FRAG}
          uniforms={crystalUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

// Shooting star tail gradient shader (bright head -> fading luminous tail)
const METEOR_TAIL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const METEOR_TAIL_FRAG = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uHeadColor;
  uniform vec3 uTailColor;
  varying vec2 vUv;

  void main() {
    // vUv.y = 1.0 at head, 0.0 at fading end
    float along = pow(clamp(vUv.y, 0.0, 1.0), 2.4);
    // Soft lateral fade so tail reads like glowing stardust instead of a hard ribbon
    float across = pow(1.0 - abs(vUv.x - 0.5) * 2.0, 2.0);
    float alpha = along * across * uOpacity;
    vec3 col = mix(uTailColor, uHeadColor, pow(vUv.y, 1.5)) * (1.2 + along * 1.4);
    gl_FragColor = vec4(col, alpha);
  }
`;

interface MeteorSpec {
  start: THREE.Vector3;
  dir: THREE.Vector3;
  speed: number;
  length: number;
  delay: number;
  period: number;
  life: number;
  headColor: string;
  tailColor: string;
}

const _meteorPos = new THREE.Vector3();
const _upAxis = new THREE.Vector3(0, 1, 0);

function SingleMeteor({ spec }: { spec: MeteorSpec }) {
  const groupRef = useRef<THREE.Group>(null);
  const headMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const haloMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const tailUniforms = useMemo(
    () => ({
      uOpacity: { value: 0 },
      uHeadColor: { value: new THREE.Color(spec.headColor) },
      uTailColor: { value: new THREE.Color(spec.tailColor) },
    }),
    [spec.headColor, spec.tailColor]
  );

  const tailQuat = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(_upAxis, spec.dir.clone().normalize());
    return q;
  }, [spec.dir]);

  useFrame((state) => {
    const grp = groupRef.current;
    if (!grp) return;

    const elapsed = state.clock.elapsedTime + spec.delay;
    const cycleT = elapsed % spec.period;

    if (cycleT > spec.life) {
      grp.visible = false;
      return;
    }

    grp.visible = true;
    const progress = cycleT / spec.life;
    // Fade in sharply, hold brilliantly, taper gracefully off
    const opacity =
      Math.sin(Math.min(1, progress * 3.8) * Math.PI * 0.5) *
      Math.pow(1 - Math.max(0, (progress - 0.52) / 0.48), 1.4);

    _meteorPos.copy(spec.start).addScaledVector(spec.dir, spec.speed * cycleT);
    grp.position.copy(_meteorPos);

    tailUniforms.uOpacity.value = opacity * 0.92;
    if (headMatRef.current) headMatRef.current.opacity = opacity;
    if (haloMatRef.current) haloMatRef.current.opacity = opacity * 0.52;
  });

  return (
    <group ref={groupRef} quaternion={tailQuat} visible={false}>
      {/* Glowing meteor head */}
      <mesh>
        <sphereGeometry args={[0.085, 10, 10]} />
        <meshBasicMaterial
          ref={headMatRef}
          color={spec.headColor}
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      {/* Soft luminous bloom corona around head */}
      <mesh>
        <sphereGeometry args={[0.24, 10, 10]} />
        <meshBasicMaterial
          ref={haloMatRef}
          color={spec.headColor}
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      {/* Crossed soft gradient tail planes so it reads vividly from every camera angle */}
      <mesh position={[0, -spec.length / 2, 0]}>
        <planeGeometry args={[0.19, spec.length]} />
        <shaderMaterial
          vertexShader={METEOR_TAIL_VERT}
          fragmentShader={METEOR_TAIL_FRAG}
          uniforms={tailUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, -spec.length / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.19, spec.length]} />
        <shaderMaterial
          vertexShader={METEOR_TAIL_VERT}
          fragmentShader={METEOR_TAIL_FRAG}
          uniforms={tailUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export function ShootingStars() {
  const specs = useMemo<MeteorSpec[]>(() => {
    const raw: Array<{
      sx: number; sy: number; sz: number;
      dx: number; dy: number; dz: number;
      speed: number; len: number; delay: number; period: number; life: number;
      head: string; tail: string;
    }> = [
      // Right-to-left warm golden meteor high behind tree
      { sx: 11.5, sy: 8.6, sz: -14, dx: -0.92, dy: -0.39, dz: 0.04, speed: 9.2, len: 5.2, delay: 1.5, period: 7.5, life: 2.3, head: '#fff6d8', tail: '#f0b857' },
      // Left-to-right champagne meteor across upper left arc
      { sx: -13.0, sy: 7.8, sz: -16, dx: 0.90, dy: -0.43, dz: 0.05, speed: 8.4, len: 4.8, delay: 4.2, period: 9.2, life: 2.5, head: '#fff9eb', tail: '#9ee8cc' },
      // Steep fast golden streak upper right
      { sx: 7.5, sy: 9.8, sz: -12.5, dx: -0.78, dy: -0.62, dz: 0.03, speed: 10.4, len: 4.2, delay: 6.4, period: 8.4, life: 1.85, head: '#ffefc2', tail: '#e6b85c' },
      // Wide majestic shooting star behind star tip
      { sx: 14.0, sy: 6.2, sz: -19, dx: -0.96, dy: -0.28, dz: 0.0, speed: 11.0, len: 6.4, delay: 8.8, period: 11.5, life: 2.4, head: '#fffbe6', tail: '#e8cf9b' },
      // Subtle jade-white meteor far background left
      { sx: -10.5, sy: 9.2, sz: -17.5, dx: 0.85, dy: -0.52, dz: 0.06, speed: 8.8, len: 4.5, delay: 2.8, period: 10.2, life: 2.1, head: '#e6fff5', tail: '#4fc996' },
      // Gentle low diagonal warm meteor
      { sx: 12.2, sy: 4.5, sz: -15.5, dx: -0.94, dy: -0.34, dz: 0.02, speed: 7.6, len: 3.9, delay: 5.5, period: 12.0, life: 2.25, head: '#fff2cc', tail: '#d9a441' },
    ];

    return raw.map((m) => ({
      start: new THREE.Vector3(m.sx, m.sy, m.sz),
      dir: new THREE.Vector3(m.dx, m.dy, m.dz).normalize(),
      speed: m.speed,
      length: m.len,
      delay: m.delay,
      period: m.period,
      life: m.life,
      headColor: m.head,
      tailColor: m.tail,
    }));
  }, []);

  return (
    <group>
      {specs.map((spec, idx) => (
        <SingleMeteor key={idx} spec={spec} />
      ))}
    </group>
  );
}
