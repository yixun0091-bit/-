import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import type { HandControlState, PhotoItem, TreeMode, TreeOffset } from '../../types';
import { isSoftwareWebGL } from '../../utils/webgl';
import { generatePolaroidAnchors } from './treeData';
import { TreeParticles } from './TreeParticles';
import {
  GiftBoxes,
  SpiralGarlands,
  TopStar,
  TreeFloor,
  TreeOrnaments,
} from './TreeOrnamentsAndGifts';
import { PolaroidCard } from './PolaroidCard';
import { BackgroundSnowfall, ShootingStars } from './NightSkyEffects';

export interface SceneControllerProps {
  mode: TreeMode;
  photos: PhotoItem[];
  showPhotos: boolean;
  focusedPhotoIds: number[];
  handState: HandControlState;
  treeOffset: TreeOffset;
  onSelectPhoto: (id: number) => void;
  onUserInteract: () => void;
  onClearFocus: () => void;
  pinchToggleTick: number;
  resetCameraTick: number;
}

const _projVec = new THREE.Vector3();
const _camDir = new THREE.Vector3();
const _toCard = new THREE.Vector3();

function InnerScene({
  mode,
  photos,
  showPhotos,
  focusedPhotoIds,
  handState,
  treeOffset,
  onSelectPhoto,
  onUserInteract,
  onClearFocus,
  pinchToggleTick,
  resetCameraTick,
}: SceneControllerProps) {
  const treeOffsetRef = useRef<THREE.Group>(null);
  const treeGroupRef = useRef<THREE.Group>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const morphRef = useRef<number>(mode === 'scattered' ? 1 : 0);
  const autoSpinRef = useRef<number>(0);
  const handTiltXRef = useRef<number>(0);
  const handTiltYRef = useRef<number>(0);
  const worldGettersRef = useRef<Map<number, () => THREE.Vector3>>(new Map());
  const lastPinchTickRef = useRef<number>(pinchToggleTick);
  const lastResetTickRef = useRef<number>(resetCameraTick);
  const resetAnimRef = useRef<boolean>(false);
  const { camera } = useThree();

  const anchors = useMemo(() => generatePolaroidAnchors(photos.length), [photos.length]);

  const registerWorldGetter = useCallback((id: number, getter: () => THREE.Vector3) => {
    worldGettersRef.current.set(id, getter);
  }, []);

  // Reset camera smoothly when triggered by user
  useEffect(() => {
    if (resetCameraTick !== lastResetTickRef.current) {
      lastResetTickRef.current = resetCameraTick;
      resetAnimRef.current = true;
    }
  }, [resetCameraTick]);

  // Handle pinch gesture edge toggle: zoom out front-most Polaroid or close currently zoomed one
  useEffect(() => {
    if (pinchToggleTick === lastPinchTickRef.current) return;
    lastPinchTickRef.current = pinchToggleTick;

    if (focusedPhotoIds.length > 0) {
      onClearFocus();
      return;
    }
    if (!showPhotos) return;

    camera.getWorldDirection(_camDir);
    let bestId: number | null = null;
    let bestScore = -Infinity;

    for (const photo of photos) {
      const getter = worldGettersRef.current.get(photo.id);
      if (!getter) continue;
      const worldPos = getter();
      _projVec.copy(worldPos).project(camera);
      // Prefer cards in front of camera closest to screen center + closer depth
      if (_projVec.z < -1 || _projVec.z > 1) continue;
      _toCard.subVectors(worldPos, camera.position);
      const dist = _toCard.length();
      const centerDist = Math.hypot(_projVec.x, _projVec.y);
      const score = -centerDist * 1.4 - dist * 0.08 + _toCard.normalize().dot(_camDir) * 0.5;
      if (score > bestScore) {
        bestScore = score;
        bestId = photo.id;
      }
    }

    if (bestId !== null) {
      onSelectPhoto(bestId);
    }
  }, [pinchToggleTick, focusedPhotoIds, photos, showPhotos, camera, onSelectPhoto, onClearFocus]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetMorph = mode === 'scattered' ? 1 : 0;
    morphRef.current = THREE.MathUtils.damp(morphRef.current, targetMorph, 2.8, dt);

    // Optional smooth camera reset
    if (resetAnimRef.current && controlsRef.current) {
      const goalPos = new THREE.Vector3(0, 1.35, 11.2);
      const goalTarget = new THREE.Vector3(0, 0.65, 0);
      camera.position.lerp(goalPos, 1 - Math.exp(-5 * dt));
      controlsRef.current.target.lerp(goalTarget, 1 - Math.exp(-5 * dt));
      controlsRef.current.update();
      if (camera.position.distanceTo(goalPos) < 0.05) {
        resetAnimRef.current = false;
      }
    }

    const offsetGrp = treeOffsetRef.current;
    if (offsetGrp) {
      offsetGrp.position.x = THREE.MathUtils.damp(offsetGrp.position.x, treeOffset.x, 5.5, dt);
      offsetGrp.position.y = THREE.MathUtils.damp(offsetGrp.position.y, treeOffset.y, 5.5, dt);
      offsetGrp.position.z = THREE.MathUtils.damp(offsetGrp.position.z, treeOffset.z, 5.5, dt);
    }

    const grp = treeGroupRef.current;
    if (!grp) return;

    // Gentle panorama spin when tree is idle & no photo is focused
    const pauseSpin = focusedPhotoIds.length > 0;
    if (handState.active && handState.handDetected) {
      const desiredYaw = handState.palmX * 1.45;
      const desiredPitch = THREE.MathUtils.clamp(-handState.palmY * 0.32, -0.35, 0.35);
      handTiltYRef.current = THREE.MathUtils.damp(handTiltYRef.current, desiredYaw, 4.0, dt);
      handTiltXRef.current = THREE.MathUtils.damp(handTiltXRef.current, desiredPitch, 4.0, dt);
      if (!pauseSpin) {
        grp.rotation.y = autoSpinRef.current + handTiltYRef.current;
        grp.rotation.x = handTiltXRef.current;
      }
    } else {
      handTiltXRef.current = THREE.MathUtils.damp(handTiltXRef.current, 0, 3.0, dt);
      if (!pauseSpin) {
        const spinRate = mode === 'scattered' ? 0.065 : 0.14;
        autoSpinRef.current += dt * spinRate;
        grp.rotation.y = THREE.MathUtils.damp(grp.rotation.y, autoSpinRef.current + handTiltYRef.current, 4.0, dt);
      }
      grp.rotation.x = handTiltXRef.current;
    }
  });

  return (
    <>
      <color attach="background" args={['#01130e']} />
      <fogExp2 attach="fog" args={['#01130e', 0.036]} />

      {/* Warm/cool studio lighting rig */}
      <hemisphereLight args={['#8bd4b5', '#0b211a', 0.72]} />
      <ambientLight intensity={0.22} color="#dcebe2" />
      <directionalLight
        position={[6, 11, 7]}
        intensity={1.65}
        color="#ffe8bf"
        castShadow={!isSoftwareWebGL}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-7, 4, -6]} intensity={0.75} color="#4bb88b" />
      <pointLight position={[0, 1.2, 4.5]} intensity={1.8} distance={10} decay={2} color="#ffd995" />

      {/* Zero-404 procedural studio environment reflections for metallic baubles & ribbons */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[0, 6, 4]}
          rotation={[Math.PI / 3, 0, 0]}
          scale={[10, 6, 1]}
          color="#fff1d2"
        />
        <Lightformer
          form="circle"
          intensity={2.0}
          position={[8, 2, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={6}
          color="#ffd88c"
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          position={[-8, 3, -4]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 8, 1]}
          color="#3eb583"
        />
        <Lightformer
          form="ring"
          intensity={0.9}
          position={[0, -4, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={12}
          color="#174a37"
        />
      </Environment>

      {/* Ambient background winter snowfall & shooting stars across night sky */}
      <BackgroundSnowfall />
      <ShootingStars />

      {/* Movable outer offset group so tree position can be edited freely */}
      <group ref={treeOffsetRef} position={[treeOffset.x, treeOffset.y, treeOffset.z]}>
        {/* Main rotatable tree & memory Polaroid hierarchy */}
        <group
          ref={treeGroupRef}
          onClick={(e) => {
            // Clicking empty tree space while focused closes the active focus
            if (focusedPhotoIds.length > 0 && e.object.type === 'Group') {
              onClearFocus();
            }
          }}
        >
          <TreeParticles morphRef={morphRef} />
          <SpiralGarlands morphRef={morphRef} />
          <TreeOrnaments morphRef={morphRef} />
          <GiftBoxes morphRef={morphRef} />
          <TopStar morphRef={morphRef} />
          <TreeFloor morphRef={morphRef} />

          {/* Spiral-distributed interactive Polaroid frames */}
          <group>
            {photos.map((photo, index) => {
              const anchor = anchors[index];
              if (!anchor) return null;
              const fIdx = focusedPhotoIds.indexOf(photo.id);
              return (
                <PolaroidCard
                  key={photo.id}
                  photo={photo}
                  anchor={anchor}
                  morphRef={morphRef}
                  isFocused={fIdx >= 0}
                  focusIndex={fIdx}
                  focusCount={focusedPhotoIds.length}
                  visible={showPhotos}
                  treeGroupRef={treeGroupRef}
                  onSelect={onSelectPhoto}
                  registerWorldGetter={registerWorldGetter}
                />
              );
            })}
          </group>
        </group>
      </group>

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping={!isSoftwareWebGL}
        dampingFactor={0.05}
        enablePan={false}
        minDistance={5.2}
        maxDistance={21}
        minPolarAngle={0.28}
        maxPolarAngle={Math.PI * 0.56}
        target={[0, 0.65, 0]}
        onStart={() => {
          resetAnimRef.current = false;
          onUserInteract();
        }}
      />

      {!isSoftwareWebGL && (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={0.82}
            intensity={0.78}
            radius={0.62}
          />
          <Vignette eskil={false} offset={0.28} darkness={0.44} />
        </EffectComposer>
      )}
    </>
  );
}

export function ChristmasTreeScene(props: SceneControllerProps) {
  return (
    <div className="relative w-full h-full bg-[#01130e]">
      <Canvas
        shadows={!isSoftwareWebGL}
        dpr={isSoftwareWebGL ? 1 : [1, 2]}
        camera={{ position: [0, 1.35, 11.2], fov: 44, near: 0.1, far: 100 }}
        gl={{
          antialias: !isSoftwareWebGL,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          powerPreference: 'high-performance',
        }}
        onPointerMissed={() => {
          if (props.focusedPhotoIds.length > 0) {
            props.onClearFocus();
          }
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
          };
          canvas.addEventListener('webglcontextlost', handleLost, false);
        }}
      >
        <InnerScene {...props} />
      </Canvas>
    </div>
  );
}
