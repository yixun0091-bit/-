import * as THREE from 'three';

// Deterministic seeded PRNG so tree layout is consistent every load
function createRng(seed = 20251225) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const TREE_BOTTOM_Y = -2.45;
export const TREE_TOP_Y = 4.35;
export const TREE_HEIGHT = TREE_TOP_Y - TREE_BOTTOM_Y;
export const TREE_BASE_RADIUS = 2.85;
export const FLOOR_Y = -2.55;

export interface TreeParticleData {
  count: number;
  treePositions: Float32Array;
  scatterPositions: Float32Array;
  colors: Float32Array;
  sizes: Float32Array;
  phases: Float32Array;
  twinkleSpeeds: Float32Array;
}

export function generateTreeParticles(count = 6800): TreeParticleData {
  const rng = createRng(420125);
  const treePositions = new Float32Array(count * 3);
  const scatterPositions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const twinkleSpeeds = new Float32Array(count);

  const palette = {
    deepPine: new THREE.Color('#09422c'),
    emerald: new THREE.Color('#107950'),
    jade: new THREE.Color('#1fa370'),
    brightEmerald: new THREE.Color('#44c98e'),
    champagne: new THREE.Color('#f0d494'),
    warmGold: new THREE.Color('#ffcb57'),
    ivoryGlow: new THREE.Color('#fff1cc'),
  };
  const tmpColor = new THREE.Color();

  const tiers = 7;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const u = rng();

    // Concentrate foliage slightly more toward lower wider tiers
    const tHeight = Math.pow(u, 0.72); // 0 bottom -> 1 top
    const yBase = TREE_BOTTOM_Y + tHeight * TREE_HEIGHT;

    // Tiered scalloped cone shape
    const tierPos = tHeight * tiers;
    const tierLocal = tierPos - Math.floor(tierPos); // 0 bottom of tier -> 1 top of tier
    const tierFlare = 1.0 + (1.0 - tierLocal) * 0.24; // flares wider at bottom of each tier
    const coneRadius = (1.0 - Math.pow(tHeight, 0.92)) * TREE_BASE_RADIUS * tierFlare;

    // Mix of outer scalloped branch shell, lush mid-volume, and sparkling tips
    const layerChoice = rng();
    let radialFactor: number;
    let isGoldTip = false;
    let isInnerFill = false;

    if (layerChoice < 0.22) {
      // Soft dense inner volume
      radialFactor = 0.25 + rng() * 0.52;
      isInnerFill = true;
    } else if (layerChoice < 0.80) {
      // Lush outer pine tier boughs
      radialFactor = 0.68 + rng() * 0.34;
    } else {
      // Sparkling champagne/gold outer fringe & halo specks
      radialFactor = 0.94 + rng() * 0.14;
      isGoldTip = true;
    }

    const angle = rng() * Math.PI * 2;
    // Natural bough lobes around each tier
    const lobeCount = Math.max(5, Math.round(12 - tHeight * 6));
    const lobeOffset = (Math.floor(tierPos) * 0.7);
    const lobeWave = 0.88 + 0.14 * Math.sin(angle * lobeCount + lobeOffset);

    const r = Math.max(0.06, coneRadius * radialFactor * lobeWave);
    // Gentle drooping curve on branch tips
    const droop = -Math.pow(radialFactor, 1.8) * 0.26 * (1.0 - tHeight * 0.65);

    const tx = Math.cos(angle) * r;
    const ty = yBase + droop + (rng() - 0.5) * 0.14;
    const tz = Math.sin(angle) * r;

    treePositions[i3] = tx;
    treePositions[i3 + 1] = ty;
    treePositions[i3 + 2] = tz;

    // Cosmic scattered galaxy sphere + tilted disk ring
    const scatterMode = rng();
    if (scatterMode < 0.58) {
      // Swirling nebula shell around scene center
      const sr = 5.2 + Math.pow(rng(), 0.7) * 8.0;
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      scatterPositions[i3] = sr * Math.sin(phi) * Math.cos(theta);
      scatterPositions[i3 + 1] = sr * Math.cos(phi) * 0.78 + 0.8;
      scatterPositions[i3 + 2] = sr * Math.sin(phi) * Math.sin(theta);
    } else {
      // Wide golden galaxy disc
      const sr = 4.5 + rng() * 9.5;
      const theta = rng() * Math.PI * 2;
      const ySpread = (rng() - 0.5) * 2.8;
      const tilt = 0.24;
      const rx = Math.cos(theta) * sr;
      const rz = Math.sin(theta) * sr;
      scatterPositions[i3] = rx;
      scatterPositions[i3 + 1] = ySpread + rz * Math.sin(tilt) + 0.8;
      scatterPositions[i3 + 2] = rz * Math.cos(tilt);
    }

    // Color curation: rich emerald/jade body accented with warm champagne gold tips
    if (isGoldTip) {
      const gMix = rng();
      if (gMix < 0.5) {
        tmpColor.copy(palette.champagne).lerp(palette.warmGold, rng());
      } else {
        tmpColor.copy(palette.warmGold).lerp(palette.ivoryGlow, rng() * 0.75);
      }
      sizes[i] = 0.14 + rng() * 0.20;
    } else if (isInnerFill) {
      tmpColor.copy(palette.deepPine).lerp(palette.emerald, rng() * 0.75);
      sizes[i] = 0.12 + rng() * 0.12;
    } else {
      const eMix = rng();
      if (eMix < 0.16) {
        tmpColor.copy(palette.champagne).lerp(palette.brightEmerald, rng() * 0.45);
        sizes[i] = 0.11 + rng() * 0.16;
      } else if (eMix < 0.55) {
        tmpColor.copy(palette.emerald).lerp(palette.jade, rng());
        sizes[i] = 0.09 + rng() * 0.13;
      } else {
        tmpColor.copy(palette.deepPine).lerp(palette.brightEmerald, rng() * 0.68);
        sizes[i] = 0.08 + rng() * 0.12;
      }
    }

    colors[i3] = tmpColor.r;
    colors[i3 + 1] = tmpColor.g;
    colors[i3 + 2] = tmpColor.b;
    phases[i] = rng() * Math.PI * 2;
    twinkleSpeeds[i] = 1.2 + rng() * 2.8;
  }

  return {
    count,
    treePositions,
    scatterPositions,
    colors,
    sizes,
    phases,
    twinkleSpeeds,
  };
}

export interface SpiralStrandData {
  curvePoints: THREE.Vector3[];
  bulbTreePositions: THREE.Vector3[];
  bulbScatterPositions: THREE.Vector3[];
  bulbPhases: number[];
  bulbColors: THREE.Color[];
}

export function generateSpiralGarland(
  turns = 4.6,
  phaseOffset = 0,
  bulbCount = 150,
  radiusPad = 0.16,
  seed = 777
): SpiralStrandData {
  const rng = createRng(seed);
  const curvePoints: THREE.Vector3[] = [];
  const segments = 220;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const y = TREE_BOTTOM_Y + 0.15 + t * (TREE_HEIGHT - 0.35);
    const angle = phaseOffset + t * Math.PI * 2 * turns;
    const baseR = (1.0 - Math.pow(t, 0.90)) * TREE_BASE_RADIUS + radiusPad;
    const scallop = 0.97 + 0.04 * Math.sin(angle * 4);
    const r = Math.max(0.14, baseR * scallop);
    curvePoints.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  }

  const curve = new THREE.CatmullRomCurve3(curvePoints);
  const bulbTreePositions: THREE.Vector3[] = [];
  const bulbScatterPositions: THREE.Vector3[] = [];
  const bulbPhases: number[] = [];
  const bulbColors: THREE.Color[] = [];

  const warmPalette = [
    new THREE.Color('#fff0bd'),
    new THREE.Color('#ffd373'),
    new THREE.Color('#ffbe55'),
    new THREE.Color('#ffe5aa'),
  ];

  for (let i = 0; i < bulbCount; i++) {
    const t = (i + rng() * 0.4) / bulbCount;
    const clampedT = Math.min(0.995, Math.max(0.005, t));
    const p = curve.getPoint(clampedT);
    const jitterAngle = rng() * Math.PI * 2;
    const jitterR = 0.02 + rng() * 0.05;
    p.x += Math.cos(jitterAngle) * jitterR;
    p.y += (rng() - 0.5) * 0.06;
    p.z += Math.sin(jitterAngle) * jitterR;
    bulbTreePositions.push(p);

    const sr = 4.6 + rng() * 6.5;
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(2 * rng() - 1);
    bulbScatterPositions.push(
      new THREE.Vector3(
        sr * Math.sin(phi) * Math.cos(theta),
        sr * Math.cos(phi) * 0.72 + 1.0,
        sr * Math.sin(phi) * Math.sin(theta)
      )
    );

    bulbPhases.push(rng() * Math.PI * 2);
    bulbColors.push(warmPalette[Math.floor(rng() * warmPalette.length)].clone());
  }

  return {
    curvePoints,
    bulbTreePositions,
    bulbScatterPositions,
    bulbPhases,
    bulbColors,
  };
}

export interface OrnamentItem {
  treePos: THREE.Vector3;
  scatterPos: THREE.Vector3;
  scale: number;
  color: string;
  roughness: number;
  metalness: number;
  phase: number;
}

export function generateOrnaments(count = 72): OrnamentItem[] {
  const rng = createRng(9931);
  const items: OrnamentItem[] = [];
  const finishes = [
    { color: '#e6c06c', roughness: 0.16, metalness: 0.94 }, // Champagne gold mirror
    { color: '#b88b3b', roughness: 0.28, metalness: 0.88 }, // Burnished antique gold
    { color: '#9e2632', roughness: 0.20, metalness: 0.82 }, // Satin ruby crimson
    { color: '#1b6d4f', roughness: 0.22, metalness: 0.84 }, // Deep emerald glass
    { color: '#f3e8d2', roughness: 0.18, metalness: 0.70 }, // Pearl ivory
  ];

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const f = i / count;
    const tHeight = 0.06 + Math.pow(f, 0.82) * 0.84;
    const y = TREE_BOTTOM_Y + tHeight * TREE_HEIGHT;
    const angle = i * goldenAngle * 3 + rng() * 0.35;
    const baseR = (1.0 - Math.pow(tHeight, 0.92)) * TREE_BASE_RADIUS;
    const tierPos = tHeight * 7;
    const tierLocal = tierPos - Math.floor(tierPos);
    const tierFlare = 1.0 + (1.0 - tierLocal) * 0.20;
    const r = Math.max(0.25, baseR * tierFlare * (0.86 + rng() * 0.14));

    const finish = finishes[Math.floor(rng() * finishes.length)];
    const sr = 4.4 + rng() * 5.8;
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(2 * rng() - 1);

    items.push({
      treePos: new THREE.Vector3(Math.cos(angle) * r, y - 0.12, Math.sin(angle) * r),
      scatterPos: new THREE.Vector3(
        sr * Math.sin(phi) * Math.cos(theta),
        sr * Math.cos(phi) * 0.65 + 0.9,
        sr * Math.sin(phi) * Math.sin(theta)
      ),
      scale: 0.095 + rng() * 0.085 - tHeight * 0.03,
      color: finish.color,
      roughness: finish.roughness,
      metalness: finish.metalness,
      phase: rng() * Math.PI * 2,
    });
  }
  return items;
}

export interface GiftBoxItem {
  position: THREE.Vector3;
  scatterPosition: THREE.Vector3;
  rotationY: number;
  width: number;
  height: number;
  depth: number;
  boxColor: string;
  ribbonColor: string;
  phase: number;
}

export function generateGiftBoxes(): GiftBoxItem[] {
  const rng = createRng(1225);
  const specs: Array<{ angle: number; dist: number; w: number; h: number; d: number; color: string; ribbon: string }> = [
    { angle: 0.35, dist: 2.35, w: 0.85, h: 0.62, d: 0.82, color: '#0c3b2b', ribbon: '#e2bd6d' },
    { angle: 1.05, dist: 2.75, w: 0.68, h: 0.88, d: 0.68, color: '#6b1c24', ribbon: '#f0d394' },
    { angle: 1.72, dist: 2.25, w: 0.92, h: 0.52, d: 0.72, color: '#1b4f3a', ribbon: '#d9ae52' },
    { angle: 2.45, dist: 2.65, w: 0.76, h: 0.72, d: 0.76, color: '#d8ccb8', ribbon: '#9e2833' },
    { angle: 3.12, dist: 2.15, w: 0.66, h: 0.50, d: 0.64, color: '#7c222b', ribbon: '#ebd08c' },
    { angle: 3.82, dist: 2.78, w: 0.95, h: 0.68, d: 0.78, color: '#0a3325', ribbon: '#e6c16c' },
    { angle: 4.55, dist: 2.35, w: 0.72, h: 0.80, d: 0.66, color: '#215741', ribbon: '#f2dfb0' },
    { angle: 5.20, dist: 2.68, w: 0.82, h: 0.56, d: 0.82, color: '#8f2934', ribbon: '#e7c473' },
    { angle: 5.85, dist: 2.28, w: 0.60, h: 0.48, d: 0.60, color: '#dfd3be', ribbon: '#124a35' },
  ];

  return specs.map((s) => {
    const x = Math.cos(s.angle) * s.dist;
    const z = Math.sin(s.angle) * s.dist;
    const sr = 5.0 + rng() * 3.8;
    const sa = s.angle + (rng() - 0.5) * 0.4;
    return {
      position: new THREE.Vector3(x, FLOOR_Y, z),
      scatterPosition: new THREE.Vector3(
        Math.cos(sa) * sr,
        FLOOR_Y + 1.2 + rng() * 3.6,
        Math.sin(sa) * sr
      ),
      rotationY: s.angle + 0.4 + (rng() - 0.5) * 0.7,
      width: s.w,
      height: s.h,
      depth: s.d,
      boxColor: s.color,
      ribbonColor: s.ribbon,
      phase: rng() * Math.PI * 2,
    };
  });
}

export interface PolaroidAnchor {
  id: number;
  treePos: THREE.Vector3;
  treeRot: THREE.Euler;
  scatterPos: THREE.Vector3;
  scatterRot: THREE.Euler;
  swingPhase: number;
  tiltZ: number;
}

export function generatePolaroidAnchors(count = 16): PolaroidAnchor[] {
  const rng = createRng(2026);
  const anchors: PolaroidAnchor[] = [];
  // Scale spiral turns gently with count so 16 Polaroids breathe comfortably around the cone
  const turns = count > 12 ? 2.85 : 2.15;
  const startAngle = 0.25; // Photo 01 starts prominently facing front-right
  const denom = Math.max(1, count - 1);

  for (let i = 0; i < count; i++) {
    const t = i / denom;
    const tHeight = count > 12 ? 0.11 + t * 0.70 : 0.14 + t * 0.68; // Avoid bottom gifts and top star tip
    const y = TREE_BOTTOM_Y + tHeight * TREE_HEIGHT;
    const angle = startAngle + t * Math.PI * 2 * turns;

    // Position comfortably outside the outer pine tips so Polaroids are clearly readable
    const treeR = (1.0 - Math.pow(tHeight, 0.90)) * TREE_BASE_RADIUS * 1.15 + 0.44;
    const x = Math.cos(angle) * treeR;
    const z = Math.sin(angle) * treeR;

    // Face radially outward from the tree axis with slight natural tilt backward along cone slope
    const outwardYaw = Math.atan2(x, z);
    const tiltZ = (rng() - 0.5) * 0.16;
    const slopeTiltX = -0.14;

    // Scattered galaxy ring coordinates for effortless browsing while scattered
    const sAngle = (i / Math.max(1, count)) * Math.PI * 2;
    const sRadius = (count > 12 ? 5.9 : 5.4) + (i % 2) * 0.85;
    const sY = 0.85 + Math.sin(sAngle * 2.0 + 0.5) * 1.55;
    const sx = Math.cos(sAngle) * sRadius;
    const sz = Math.sin(sAngle) * sRadius;
    const sYaw = Math.atan2(sx, sz);

    anchors.push({
      id: i + 1,
      treePos: new THREE.Vector3(x, y, z),
      treeRot: new THREE.Euler(slopeTiltX, outwardYaw, tiltZ, 'YXZ'),
      scatterPos: new THREE.Vector3(sx, sY, sz),
      scatterRot: new THREE.Euler(0, sYaw, (rng() - 0.5) * 0.12, 'YXZ'),
      swingPhase: rng() * Math.PI * 2,
      tiltZ,
    });
  }

  return anchors;
}
