import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { PhotoItem } from '../../types';
import type { PolaroidAnchor } from './treeData';
import { createPolaroidPaperTexture } from './polaroidTexture';

interface PolaroidCardProps {
  photo: PhotoItem;
  anchor: PolaroidAnchor;
  morphRef: React.MutableRefObject<number>;
  isFocused: boolean;
  focusIndex: number;
  focusCount: number;
  visible: boolean;
  treeGroupRef: React.RefObject<THREE.Group | null>;
  onSelect: (id: number) => void;
  registerWorldGetter: (id: number, getter: () => THREE.Vector3) => void;
}

const _targetWorldPos = new THREE.Vector3();
const _targetLocalPos = new THREE.Vector3();
const _targetWorldQuat = new THREE.Quaternion();
const _parentWorldQuatInv = new THREE.Quaternion();
const _targetLocalQuat = new THREE.Quaternion();
const _cameraForward = new THREE.Vector3();
const _cameraUp = new THREE.Vector3();
const _cameraRight = new THREE.Vector3();
const _fanQuat = new THREE.Quaternion();
const _fanEuler = new THREE.Euler();
const _homePos = new THREE.Vector3();
const _homeQuat = new THREE.Quaternion();
const _homeEuler = new THREE.Euler();
const _scatterQuat = new THREE.Quaternion();
const _treeQuat = new THREE.Quaternion();
const _scaleVec = new THREE.Vector3();

const PHOTO_SIZE = 512;

// In-memory cache of decoded HTMLImageElements so toggling visibility or revisiting URLs is instant
const imageCache = new Map<string, HTMLImageElement>();

function isCrossOriginUrl(url: string): boolean {
  if (!/^https?:\/\//i.test(url)) return false;
  if (typeof window === 'undefined') return false;
  return !url.startsWith(window.location.origin);
}

function paintPlaceholder(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const grad = ctx.createLinearGradient(0, 0, PHOTO_SIZE, PHOTO_SIZE);
  grad.addColorStop(0, '#2a2620');
  grad.addColorStop(1, '#1c1914');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PHOTO_SIZE, PHOTO_SIZE);
}

function paintCoverCroppedImage(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (iw <= 0 || ih <= 0) return;

  const scale = Math.max(PHOTO_SIZE / iw, PHOTO_SIZE / ih);
  const sw = PHOTO_SIZE / scale;
  const sh = PHOTO_SIZE / scale;
  // Slightly favor upper-center so portraits never chop foreheads
  const sx = (iw - sw) / 2;
  const sy = ih > iw ? Math.max(0, (ih - sh) * 0.28) : (ih - sh) / 2;

  ctx.fillStyle = '#181816';
  ctx.fillRect(0, 0, PHOTO_SIZE, PHOTO_SIZE);
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, PHOTO_SIZE, PHOTO_SIZE);
}

function loadImageElement(url: string, allowCors: boolean): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (allowCors) {
      img.crossOrigin = 'anonymous';
    }
    img.decoding = 'async';
    img.onload = () => {
      if ((img.naturalWidth || img.width) > 0) {
        resolve(img);
      } else {
        reject(new Error('Empty image dimensions'));
      }
    };
    img.onerror = (err) => reject(err);
    img.src = url;
  });
}

async function fetchImageCached(url: string): Promise<HTMLImageElement> {
  const cached = imageCache.get(url);
  if (cached && cached.complete && cached.naturalWidth > 0) {
    return cached;
  }

  const useCors = isCrossOriginUrl(url);
  let img: HTMLImageElement;
  try {
    img = await loadImageElement(url, useCors);
  } catch {
    // Fallback retry without crossOrigin attribute if a proxy/host rejects CORS headers
    img = await loadImageElement(url, false);
  }
  imageCache.set(url, img);
  return img;
}

export function PolaroidCard({
  photo,
  anchor,
  morphRef,
  isFocused,
  focusIndex,
  focusCount,
  visible,
  treeGroupRef,
  onSelect,
  registerWorldGetter,
}: PolaroidCardProps) {
  const groupRef = useRef<THREE.Group>(null);
  const clipGroupRef = useRef<THREE.Group>(null);
  const photoMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const paperMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const photoCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [hovered, setHovered] = useState(false);
  const [photoTex, setPhotoTex] = useState<THREE.CanvasTexture | null>(null);
  const [paperTex, setPaperTex] = useState<THREE.CanvasTexture | null>(null);
  const { camera, size } = useThree();

  const imgUrl = photo.customUrl || photo.defaultUrl;

  // Register a getter so hand pinch gesture can find which Polaroid is currently closest to screen center/front
  useEffect(() => {
    registerWorldGetter(photo.id, () => {
      const out = new THREE.Vector3();
      if (groupRef.current) {
        groupRef.current.getWorldPosition(out);
      }
      return out;
    });
  }, [photo.id, registerWorldGetter]);

  // StrictMode-safe CanvasTexture creation & asynchronous image painting with explicit GPU shader update
  useEffect(() => {
    let active = true;

    if (!photoCanvasRef.current) {
      const c = document.createElement('canvas');
      c.width = PHOTO_SIZE;
      c.height = PHOTO_SIZE;
      paintPlaceholder(c);
      photoCanvasRef.current = c;
    }

    const canvas = photoCanvasRef.current;
    // Draw immediately from cache if already decoded
    const cached = imageCache.get(imgUrl);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      paintCoverCroppedImage(canvas, cached);
    } else {
      paintPlaceholder(canvas);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;

    // Bind directly onto the material and force shader recompile when transitioning from null -> Texture
    if (photoMatRef.current) {
      photoMatRef.current.map = tex;
      photoMatRef.current.emissiveMap = tex;
      photoMatRef.current.color.set('#ffffff');
      photoMatRef.current.needsUpdate = true;
    }
    setPhotoTex(tex);

    if (!cached || !cached.complete || cached.naturalWidth === 0) {
      fetchImageCached(imgUrl)
        .then((img) => {
          if (!active) return;
          paintCoverCroppedImage(canvas, img);
          tex.needsUpdate = true;
          if (photoMatRef.current) {
            photoMatRef.current.map = tex;
            photoMatRef.current.emissiveMap = tex;
            photoMatRef.current.color.set('#ffffff');
            photoMatRef.current.needsUpdate = true;
          }
        })
        .catch(() => {
          // Keep subtle placeholder tone on genuine network/decode failure
        });
    }

    return () => {
      active = false;
      tex.dispose();
    };
  }, [imgUrl]);

  // StrictMode-safe archival paper texture updated dynamically when caption/subtitle changes
  useEffect(() => {
    const tex = createPolaroidPaperTexture(photo.filename, photo.caption, photo.subtitle);
    if (paperMatRef.current) {
      paperMatRef.current.map = tex;
      paperMatRef.current.needsUpdate = true;
    }
    setPaperTex(tex);

    return () => {
      tex.dispose();
    };
  }, [photo.filename, photo.caption, photo.subtitle]);

  useEffect(() => {
    if (hovered && visible) {
      document.body.style.cursor = 'pointer';
      return () => {
        document.body.style.cursor = 'default';
      };
    }
  }, [hovered, visible]);

  // Animate smoothly between tree spiral perch, galaxy scatter ring, and front zoomed presentation
  useFrame((state, delta) => {
    const grp = groupRef.current;
    if (!grp) return;
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;
    const m = morphRef.current;
    const smoothMorph = m * m * (3 - 2 * m);

    if (isFocused && treeGroupRef.current) {
      _cameraForward.set(0, 0, -1).applyQuaternion(camera.quaternion);
      _cameraUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
      _cameraRight.set(1, 0, 0).applyQuaternion(camera.quaternion);

      const isGroup = focusCount > 1;
      const distance = isGroup
        ? camera.position.length() < 9
          ? 4.25
          : 4.95
        : camera.position.length() < 9
          ? 3.55
          : 4.1;

      const aspect = Math.max(0.45, size.width / Math.max(1, size.height));
      const fovRad =
        camera instanceof THREE.PerspectiveCamera
          ? THREE.MathUtils.degToRad(camera.fov)
          : THREE.MathUtils.degToRad(44);
      const visibleH = 2 * distance * Math.tan(fovRad / 2);
      const visibleW = visibleH * aspect;

      let offsetX = 0;
      let offsetY = 0.22;
      let offsetZ = 0;
      let yawFan = 0;
      let rollFan = 0;
      let targetFocusScale = 1.88;

      if (isGroup) {
        const count = focusCount;
        const bob = Math.sin(time * 1.15 + focusIndex * 1.25) * 0.045;

        if (aspect >= 1.15) {
          // Curved horizontal floating gallery row on desktop / landscape
          const gapRatio = 0.14;
          const unitWidth = 0.96 * (1 + gapRatio);
          const fitScale = (visibleW * 0.88) / (count * unitWidth);
          targetFocusScale = Math.min(1.26, Math.max(0.68, fitScale));
          const stepX = targetFocusScale * unitWidth;
          const centerOffset = (count - 1) / 2;
          const rel = focusIndex - centerOffset;
          const norm = centerOffset > 0 ? rel / centerOffset : 0;

          offsetX = rel * stepX;
          offsetY = 0.24 - Math.abs(norm) * 0.08 + bob;
          offsetZ = -(norm * norm) * 0.26;
          yawFan = -norm * 0.14;
          rollFan = -norm * 0.025;
        } else {
          // Clean 2-column grid on portrait / narrow mobile viewports
          const cols = 2;
          const rows = Math.ceil(count / cols);
          const col = focusIndex % cols;
          const row = Math.floor(focusIndex / cols);
          const gapW = 0.16;
          const gapH = 0.16;
          const maxScaleW = (visibleW * 0.88) / (cols * (0.96 + gapW));
          const maxScaleH = (visibleH * 0.64) / (rows * (1.2 + gapH));
          targetFocusScale = Math.min(1.06, Math.max(0.55, Math.min(maxScaleW, maxScaleH)));

          const stepX = targetFocusScale * (0.96 + gapW);
          const stepY = targetFocusScale * (1.2 + gapH);
          offsetX = (col - (cols - 1) / 2) * stepX;
          offsetY = ((rows - 1) / 2 - row) * stepY + 0.24 + bob * 0.6;
          offsetZ = 0;
          yawFan = (col === 0 ? 1 : -1) * 0.06;
          rollFan = (focusIndex % 2 === 0 ? 1 : -1) * 0.02;
        }
      }

      _targetWorldPos
        .copy(camera.position)
        .addScaledVector(_cameraForward, distance + offsetZ)
        .addScaledVector(_cameraRight, offsetX)
        .addScaledVector(_cameraUp, offsetY);

      _targetLocalPos.copy(_targetWorldPos);
      treeGroupRef.current.worldToLocal(_targetLocalPos);

      _fanQuat.setFromEuler(_fanEuler.set(0, yawFan, rollFan, 'YXZ'));
      _targetWorldQuat.copy(camera.quaternion).multiply(_fanQuat);
      treeGroupRef.current.getWorldQuaternion(_parentWorldQuatInv);
      _parentWorldQuatInv.invert();
      _targetLocalQuat.copy(_parentWorldQuatInv).multiply(_targetWorldQuat);

      grp.position.lerp(_targetLocalPos, 1 - Math.exp(-7.0 * dt));
      grp.quaternion.slerp(_targetLocalQuat, 1 - Math.exp(-7.5 * dt));
      _scaleVec.setScalar(targetFocusScale);
      grp.scale.lerp(_scaleVec, 1 - Math.exp(-6.8 * dt));

      if (clipGroupRef.current) {
        clipGroupRef.current.scale.lerp(_scaleVec.setScalar(0.01), 1 - Math.exp(-10 * dt));
      }
      return;
    }

    _homePos.lerpVectors(anchor.treePos, anchor.scatterPos, smoothMorph);
    const sway = Math.sin(time * 1.15 + anchor.swingPhase) * 0.045;
    _homePos.y += Math.sin(time * 0.9 + anchor.swingPhase) * (0.025 + smoothMorph * 0.14);

    _treeQuat.setFromEuler(
      _homeEuler.set(anchor.treeRot.x + sway * 0.45, anchor.treeRot.y, anchor.treeRot.z + sway * 0.7, 'YXZ')
    );
    _scatterQuat.setFromEuler(
      _homeEuler.set(
        anchor.scatterRot.x + sway * 0.35,
        anchor.scatterRot.y,
        anchor.scatterRot.z + sway * 0.6,
        'YXZ'
      )
    );
    _homeQuat.slerpQuaternions(_treeQuat, _scatterQuat, smoothMorph);

    grp.position.lerp(_homePos, 1 - Math.exp(-5.5 * dt));
    grp.quaternion.slerp(_homeQuat, 1 - Math.exp(-5.5 * dt));

    const targetScale = hovered && visible ? 1.14 : 0.96 + smoothMorph * 0.14;
    _scaleVec.setScalar(targetScale);
    grp.scale.lerp(_scaleVec, 1 - Math.exp(-8.0 * dt));

    if (clipGroupRef.current) {
      const clipTarget = smoothMorph > 0.55 ? 0.01 : 1.0;
      _scaleVec.setScalar(clipTarget);
      clipGroupRef.current.scale.lerp(_scaleVec, 1 - Math.exp(-8.0 * dt));
    }
  });

  const isShown = visible || isFocused;

  return (
    <group
      ref={groupRef}
      visible={isShown}
      position={anchor.treePos}
      rotation={anchor.treeRot}
      onClick={(e) => {
        if (!isShown) return;
        e.stopPropagation();
        onSelect(photo.id);
      }}
      onPointerOver={(e) => {
        if (!isShown) return;
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Subtle warm golden rim glow behind focused or hovered Polaroid */}
      {(isFocused || hovered) && (
        <mesh position={[0, 0, -0.028]}>
          <planeGeometry args={[1.04, 1.28]} />
          <meshBasicMaterial
            color={isFocused ? '#ffdf9a' : '#f2cf84'}
            transparent
            opacity={isFocused ? 0.24 : 0.16}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Cardstock Polaroid body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.96, 1.2, 0.022]} />
        <meshStandardMaterial color="#efe6d5" roughness={0.82} metalness={0.04} />
      </mesh>

      {/* Archival cream front face with crisp caption & index */}
      <mesh position={[0, 0, 0.013]}>
        <planeGeometry args={[0.96, 1.2]} />
        <meshStandardMaterial
          ref={paperMatRef}
          map={paperTex}
          roughness={0.78}
          metalness={0.02}
          emissive={isFocused ? '#fff5e0' : '#4a3d28'}
          emissiveIntensity={isFocused ? 0.22 : 0.06}
        />
      </mesh>

      {/* Glossy square inner photo window — raised cleanly forward to prevent any z-fighting */}
      <mesh position={[0, 0.115, 0.019]}>
        <planeGeometry args={[0.84, 0.84]} />
        <meshStandardMaterial
          ref={photoMatRef}
          map={photoTex}
          emissiveMap={photoTex}
          color="#ffffff"
          roughness={0.32}
          metalness={0.04}
          emissive="#f5efe4"
          emissiveIntensity={isFocused ? 0.36 : 0.20}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-1}
        />
      </mesh>

      {/* Card back */}
      <mesh position={[0, 0, -0.013]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.96, 1.2]} />
        <meshStandardMaterial color="#dfd4be" roughness={0.86} metalness={0.05} />
      </mesh>

      {/* Composite Wooden Clothespin Clip holding top center of Polaroid */}
      <group ref={clipGroupRef} position={[0, 0.62, 0.018]}>
        <mesh position={[0, 0.17, -0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.045, 0.008, 6, 14]} />
          <meshStandardMaterial color="#e0be6f" metalness={0.86} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.03, 0.03]} rotation={[0.08, 0, 0]} castShadow>
          <boxGeometry args={[0.105, 0.30, 0.034]} />
          <meshStandardMaterial color="#b98a5a" roughness={0.76} metalness={0.03} />
        </mesh>
        <mesh position={[0, 0.03, -0.03]} rotation={[-0.08, 0, 0]} castShadow>
          <boxGeometry args={[0.105, 0.30, 0.034]} />
          <meshStandardMaterial color="#9e7144" roughness={0.80} metalness={0.03} />
        </mesh>
        <mesh position={[0, 0.045, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, 0.125, 10]} />
          <meshStandardMaterial color="#d9b45b" metalness={0.92} roughness={0.22} />
        </mesh>
        <mesh position={[0.058, 0.01, 0.024]}>
          <boxGeometry args={[0.012, 0.09, 0.012]} />
          <meshStandardMaterial color="#d9b45b" metalness={0.92} roughness={0.22} />
        </mesh>
        <mesh position={[-0.058, 0.01, 0.024]}>
          <boxGeometry args={[0.012, 0.09, 0.012]} />
          <meshStandardMaterial color="#d9b45b" metalness={0.92} roughness={0.22} />
        </mesh>
      </group>
    </group>
  );
}
