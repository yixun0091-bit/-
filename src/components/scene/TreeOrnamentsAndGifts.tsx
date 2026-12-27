import { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  FLOOR_Y,
  TREE_TOP_Y,
  generateSpiralGarland,
  generateOrnaments,
  generateGiftBoxes,
} from './treeData';
import { createFloorGlowTexture } from './polaroidTexture';

interface MorphProps {
  morphRef: React.MutableRefObject<number>;
}

const _dummy = new THREE.Object3D();
const _vec = new THREE.Vector3();
const _color = new THREE.Color();

export function SpiralGarlands({ morphRef }: MorphProps) {
  const strandA = useMemo(() => generateSpiralGarland(4.6, 0.0, 155, 0.14, 101), []);
  const strandB = useMemo(() => generateSpiralGarland(4.3, Math.PI, 125, 0.22, 202), []);

  const tubeGeomA = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(strandA.curvePoints);
    return new THREE.TubeGeometry(curve, 220, 0.018, 6, false);
  }, [strandA]);

  const tubeGeomB = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(strandB.curvePoints);
    return new THREE.TubeGeometry(curve, 200, 0.014, 6, false);
  }, [strandB]);

  const allBulbs = useMemo(() => {
    const treePos = [...strandA.bulbTreePositions, ...strandB.bulbTreePositions];
    const scatterPos = [...strandA.bulbScatterPositions, ...strandB.bulbScatterPositions];
    const phases = [...strandA.bulbPhases, ...strandB.bulbPhases];
    const colors = [...strandA.bulbColors, ...strandB.bulbColors];
    return { treePos, scatterPos, phases, colors, count: treePos.length };
  }, [strandA, strandB]);

  const bulbMeshRef = useRef<THREE.InstancedMesh>(null);
  const tubeMatARef = useRef<THREE.MeshStandardMaterial>(null);
  const tubeMatBRef = useRef<THREE.MeshStandardMaterial>(null);
  const tubeMeshARef = useRef<THREE.Mesh>(null);
  const tubeMeshBRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    const mesh = bulbMeshRef.current;
    if (!mesh) return;
    for (let i = 0; i < allBulbs.count; i++) {
      mesh.setColorAt(i, allBulbs.colors[i]);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [allBulbs]);

  useEffect(() => {
    return () => {
      tubeGeomA.dispose();
      tubeGeomB.dispose();
    };
  }, [tubeGeomA, tubeGeomB]);

  useFrame((state) => {
    const m = morphRef.current;
    const t = m * m * (3 - 2 * m);
    const time = state.clock.elapsedTime;

    // Fade & expand ribbons smoothly during scatter
    const ribbonOpacity = Math.max(0, 1.0 - t * 1.45);
    const ribbonScale = 1.0 + t * 0.7;
    if (tubeMeshARef.current && tubeMatARef.current) {
      tubeMeshARef.current.visible = ribbonOpacity > 0.02;
      tubeMeshARef.current.scale.setScalar(ribbonScale);
      tubeMatARef.current.opacity = ribbonOpacity * 0.85;
    }
    if (tubeMeshBRef.current && tubeMatBRef.current) {
      tubeMeshBRef.current.visible = ribbonOpacity > 0.02;
      tubeMeshBRef.current.scale.setScalar(ribbonScale);
      tubeMatBRef.current.opacity = ribbonOpacity * 0.65;
    }

    const mesh = bulbMeshRef.current;
    if (!mesh) return;
    for (let i = 0; i < allBulbs.count; i++) {
      _vec.lerpVectors(allBulbs.treePos[i], allBulbs.scatterPos[i], t);
      _vec.y += Math.sin(time * 1.4 + allBulbs.phases[i]) * (0.02 + t * 0.09);
      const pulse = 0.72 + 0.35 * Math.sin(time * 2.8 + allBulbs.phases[i] * 2.1);
      const sc = 0.048 * pulse;
      _dummy.position.copy(_vec);
      _dummy.scale.setScalar(sc);
      _dummy.updateMatrix();
      mesh.setMatrixAt(i, _dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <mesh ref={tubeMeshARef} geometry={tubeGeomA}>
        <meshStandardMaterial
          ref={tubeMatARef}
          color="#f4d483"
          emissive="#ffca5c"
          emissiveIntensity={1.25}
          metalness={0.85}
          roughness={0.22}
          transparent
          toneMapped={false}
        />
      </mesh>
      <mesh ref={tubeMeshBRef} geometry={tubeGeomB}>
        <meshStandardMaterial
          ref={tubeMatBRef}
          color="#e8c36c"
          emissive="#f5b84b"
          emissiveIntensity={0.95}
          metalness={0.88}
          roughness={0.24}
          transparent
          toneMapped={false}
        />
      </mesh>

      <instancedMesh ref={bulbMeshRef} args={[undefined, undefined, allBulbs.count]} frustumCulled={false}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial color="#fff3cc" toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

export function TreeOrnaments({ morphRef }: MorphProps) {
  const ornaments = useMemo(() => generateOrnaments(76), []);
  const baubleRef = useRef<THREE.InstancedMesh>(null);
  const capRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const bauble = baubleRef.current;
    const cap = capRef.current;
    if (!bauble || !cap) return;
    ornaments.forEach((item, i) => {
      _color.set(item.color);
      bauble.setColorAt(i, _color);
    });
    if (bauble.instanceColor) bauble.instanceColor.needsUpdate = true;
  }, [ornaments]);

  useFrame((state) => {
    const bauble = baubleRef.current;
    const cap = capRef.current;
    if (!bauble || !cap) return;
    const m = morphRef.current;
    const t = m * m * (3 - 2 * m);
    const time = state.clock.elapsedTime;

    for (let i = 0; i < ornaments.length; i++) {
      const item = ornaments[i];
      _vec.lerpVectors(item.treePos, item.scatterPos, t);
      _vec.y += Math.sin(time * 0.8 + item.phase) * (0.02 + t * 0.14);

      _dummy.position.copy(_vec);
      _dummy.rotation.set(0, time * 0.25 + item.phase, 0);
      _dummy.scale.setScalar(item.scale * (1 + t * 0.12));
      _dummy.updateMatrix();
      bauble.setMatrixAt(i, _dummy.matrix);

      // Tiny metallic crown cap sitting directly atop each ornament
      _dummy.position.set(_vec.x, _vec.y + item.scale * 0.96, _vec.z);
      _dummy.scale.set(item.scale * 0.34, item.scale * 0.32, item.scale * 0.34);
      _dummy.updateMatrix();
      cap.setMatrixAt(i, _dummy.matrix);
    }
    bauble.instanceMatrix.needsUpdate = true;
    cap.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={baubleRef} args={[undefined, undefined, ornaments.length]} frustumCulled={false}>
        <sphereGeometry args={[1, 20, 20]} />
        <meshStandardMaterial metalness={0.9} roughness={0.18} envMapIntensity={1.35} />
      </instancedMesh>
      <instancedMesh ref={capRef} args={[undefined, undefined, ornaments.length]} frustumCulled={false}>
        <cylinderGeometry args={[0.75, 1.0, 0.9, 10]} />
        <meshStandardMaterial color="#e6c473" metalness={0.95} roughness={0.22} />
      </instancedMesh>
    </group>
  );
}

export function GiftBoxes({ morphRef }: MorphProps) {
  const boxes = useMemo(() => generateGiftBoxes(), []);
  const groupRefs = useRef<Array<THREE.Group | null>>([]);

  useFrame((state) => {
    const m = morphRef.current;
    const t = m * m * (3 - 2 * m);
    const time = state.clock.elapsedTime;
    boxes.forEach((box, idx) => {
      const grp = groupRefs.current[idx];
      if (!grp) return;
      _vec.lerpVectors(box.position, box.scatterPosition, t);
      if (t > 0.01) {
        _vec.y += Math.sin(time * 0.75 + box.phase) * 0.16 * t;
        grp.rotation.x = Math.sin(time * 0.4 + box.phase) * 0.25 * t;
        grp.rotation.z = Math.cos(time * 0.35 + box.phase) * 0.22 * t;
      } else {
        grp.rotation.x = 0;
        grp.rotation.z = 0;
      }
      grp.position.copy(_vec);
      grp.rotation.y = box.rotationY + time * 0.08 * t;
    });
  });

  return (
    <group>
      {boxes.map((box, idx) => (
        <group
          key={idx}
          ref={(el) => {
            groupRefs.current[idx] = el;
          }}
          position={box.position}
          rotation={[0, box.rotationY, 0]}
        >
          {/* Base box body grounded at y=0 */}
          <mesh position={[0, box.height / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[box.width, box.height, box.depth]} />
            <meshStandardMaterial color={box.boxColor} roughness={0.48} metalness={0.18} />
          </mesh>
          {/* Overhanging lid */}
          <mesh position={[0, box.height - 0.03, 0]} castShadow>
            <boxGeometry args={[box.width + 0.06, 0.11, box.depth + 0.06]} />
            <meshStandardMaterial color={box.boxColor} roughness={0.38} metalness={0.28} />
          </mesh>
          {/* Crossed metallic ribbons */}
          <mesh position={[0, box.height / 2 + 0.01, 0]}>
            <boxGeometry args={[box.width + 0.08, box.height + 0.05, 0.095]} />
            <meshStandardMaterial color={box.ribbonColor} metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, box.height / 2 + 0.01, 0]}>
            <boxGeometry args={[0.095, box.height + 0.05, box.depth + 0.08]} />
            <meshStandardMaterial color={box.ribbonColor} metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Sculpted bow loops */}
          <group position={[0, box.height + 0.055, 0]}>
            <mesh position={[-0.1, 0.055, 0]} rotation={[0.2, 0.15, 0.65]}>
              <torusGeometry args={[0.09, 0.025, 8, 18]} />
              <meshStandardMaterial color={box.ribbonColor} metalness={0.88} roughness={0.22} />
            </mesh>
            <mesh position={[0.1, 0.055, 0]} rotation={[0.2, -0.15, -0.65]}>
              <torusGeometry args={[0.09, 0.025, 8, 18]} />
              <meshStandardMaterial color={box.ribbonColor} metalness={0.88} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.04, 0]}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshStandardMaterial color={box.ribbonColor} metalness={0.92} roughness={0.18} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

export function TopStar({ morphRef }: MorphProps) {
  const starGroupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  const starGeom = useMemo(() => {
    const shape = new THREE.Shape();
    const outerR = 0.56;
    const innerR = 0.23;
    const spikes = 5;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / spikes + Math.PI / 2;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.075,
      bevelSize: 0.055,
      bevelSegments: 3,
    });
    geom.center();
    return geom;
  }, []);

  useEffect(() => {
    return () => {
      starGeom.dispose();
    };
  }, [starGeom]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const m = morphRef.current;
    const t = m * m * (3 - 2 * m);
    if (starGroupRef.current) {
      starGroupRef.current.position.y = TREE_TOP_Y + 0.34 + t * 1.45 + Math.sin(time * 1.6) * 0.06;
      starGroupRef.current.rotation.y = time * 0.55;
      const pulse = 1.0 + Math.sin(time * 2.4) * 0.05;
      starGroupRef.current.scale.setScalar(pulse * (1 + t * 0.25));
    }
    if (ringARef.current) {
      ringARef.current.rotation.x = time * 0.7;
      ringARef.current.rotation.y = time * 0.3;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x = -time * 0.45 + Math.PI / 3;
      ringBRef.current.rotation.z = time * 0.5;
    }
  });

  return (
    <group ref={starGroupRef} position={[0, TREE_TOP_Y + 0.34, 0]}>
      {/* Main beveled 5-pointed star */}
      <mesh geometry={starGeom}>
        <meshStandardMaterial
          color="#ffe6a0"
          emissive="#ffca55"
          emissiveIntensity={2.4}
          metalness={0.6}
          roughness={0.18}
          toneMapped={false}
        />
      </mesh>
      {/* Glowing warm core halo */}
      <mesh>
        <sphereGeometry args={[0.32, 16, 16]} />
        <meshBasicMaterial color="#fff3c9" transparent opacity={0.35} depthWrite={false} toneMapped={false} />
      </mesh>
      {/* Fine orbital gold corona rings */}
      <mesh ref={ringARef}>
        <torusGeometry args={[0.82, 0.011, 8, 64]} />
        <meshBasicMaterial color="#f5d588" transparent opacity={0.65} toneMapped={false} />
      </mesh>
      <mesh ref={ringBRef}>
        <torusGeometry args={[1.02, 0.008, 8, 64]} />
        <meshBasicMaterial color="#ffe8ad" transparent opacity={0.4} toneMapped={false} />
      </mesh>
      {/* Soft warm star point light */}
      <pointLight color="#ffda8c" intensity={10} distance={10} decay={2} />
    </group>
  );
}

export function TreeFloor({ morphRef }: MorphProps) {
  const glowTex = useMemo(() => createFloorGlowTexture(), []);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  useEffect(() => {
    return () => {
      glowTex.dispose();
    };
  }, [glowTex]);

  useFrame(() => {
    if (matRef.current) {
      matRef.current.opacity = Math.max(0.08, 0.9 - morphRef.current * 0.72);
    }
  });

  return (
    <group position={[0, FLOOR_Y, 0]}>
      {/* Luminous floor reflection halo & compass rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[11.5, 11.5]} />
        <meshBasicMaterial
          ref={matRef}
          map={glowTex}
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Subtle grounded pedestal shadow disk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[18, 48]} />
        <meshStandardMaterial color="#01120d" roughness={0.85} metalness={0.12} />
      </mesh>
    </group>
  );
}
