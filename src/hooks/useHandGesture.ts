import { useCallback, useEffect, useRef, useState } from 'react';
import { FilesetResolver, HandLandmarker, type NormalizedLandmark } from '@mediapipe/tasks-vision';
import type { GestureKind, HandControlState, TreeMode } from '../types';

interface UseHandGestureOptions {
  onModeGesture: (mode: TreeMode) => void;
  onPinchToggle: () => void;
}

const HAND_CONNECTIONS: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

function dist2D(a: NormalizedLandmark, b: NormalizedLandmark): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function classifyGesture(landmarks: NormalizedLandmark[]): GestureKind {
  const wrist = landmarks[0];
  const thumbTip = landmarks[4];
  const indexTip = landmarks[8];
  const indexMcp = landmarks[5];
  const middleTip = landmarks[12];
  const middleMcp = landmarks[9];
  const ringTip = landmarks[16];
  const ringMcp = landmarks[13];
  const pinkyTip = landmarks[20];
  const pinkyMcp = landmarks[17];

  const palmSize = Math.max(0.08, dist2D(wrist, middleMcp));

  // Pinch detection: thumb tip & index tip close together relative to palm size
  const pinchDist = dist2D(thumbTip, indexTip) / palmSize;
  const middleExtended = dist2D(wrist, middleTip) > dist2D(wrist, middleMcp) * 1.18;
  const ringExtended = dist2D(wrist, ringTip) > dist2D(wrist, ringMcp) * 1.15;
  const pinkyExtended = dist2D(wrist, pinkyTip) > dist2D(wrist, pinkyMcp) * 1.12;
  const indexExtended = dist2D(wrist, indexTip) > dist2D(wrist, indexMcp) * 1.18;

  if (pinchDist < 0.36) {
    return 'pinch';
  }

  const extendedCount =
    (indexExtended ? 1 : 0) +
    (middleExtended ? 1 : 0) +
    (ringExtended ? 1 : 0) +
    (pinkyExtended ? 1 : 0);

  if (extendedCount >= 4 && dist2D(thumbTip, indexMcp) > palmSize * 0.52) {
    return 'open_palm';
  }
  if (extendedCount === 0) {
    return 'closed_fist';
  }
  return 'none';
}

export function useHandGesture({ onModeGesture, onPinchToggle }: UseHandGestureOptions) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const landmarkerRef = useRef<HandLandmarker | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);
  const lastGestureRef = useRef<GestureKind>('none');
  const pinchCooldownRef = useRef<number>(0);
  const lastVideoTimeRef = useRef<number>(-1);
  const callbacksRef = useRef({ onModeGesture, onPinchToggle });

  useEffect(() => {
    callbacksRef.current = { onModeGesture, onPinchToggle };
  }, [onModeGesture, onPinchToggle]);

  const [state, setState] = useState<HandControlState>({
    active: false,
    loading: false,
    error: null,
    gesture: 'none',
    handDetected: false,
    palmX: 0,
    palmY: 0,
  });

  const stopCamera = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setState({
      active: false,
      loading: false,
      error: null,
      gesture: 'none',
      handDetected: false,
      palmX: 0,
      palmY: 0,
    });
  }, []);

  const drawLandmarks = (landmarks: NormalizedLandmark[] | null) => {
    const canvas = overlayRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!landmarks) return;

    ctx.strokeStyle = 'rgba(232, 207, 155, 0.8)';
    ctx.lineWidth = 2;
    for (const [a, b] of HAND_CONNECTIONS) {
      const p1 = landmarks[a];
      const p2 = landmarks[b];
      ctx.beginPath();
      ctx.moveTo((1 - p1.x) * canvas.width, p1.y * canvas.height);
      ctx.lineTo((1 - p2.x) * canvas.width, p2.y * canvas.height);
      ctx.stroke();
    }
    ctx.fillStyle = '#5ad9a0';
    for (let i = 0; i < landmarks.length; i++) {
      const p = landmarks[i];
      const r = i === 4 || i === 8 ? 4.2 : 2.6;
      ctx.beginPath();
      ctx.arc((1 - p.x) * canvas.width, p.y * canvas.height, r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const startCamera = useCallback(async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setState((prev) => ({
        ...prev,
        active: false,
        loading: false,
        error: '当前浏览器不支持摄像头访问，请使用新版 Chrome / Edge / Safari。',
      }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 320 }, height: { ideal: 240 } },
        audio: false,
      });
      streamRef.current = stream;

      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        await video.play();
      }

      if (!landmarkerRef.current) {
        const vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/wasm'
        );
        landmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          numHands: 1,
        });
      }

      setState((prev) => ({ ...prev, active: true, loading: false, error: null }));

      const detectLoop = () => {
        const vid = videoRef.current;
        const lm = landmarkerRef.current;
        if (!vid || !lm || !streamRef.current) return;

        if (vid.readyState >= 2 && vid.currentTime !== lastVideoTimeRef.current) {
          lastVideoTimeRef.current = vid.currentTime;
          const nowMs = performance.now();
          try {
            const results = lm.detectForVideo(vid, nowMs);
            if (results.landmarks && results.landmarks.length > 0) {
              const pts = results.landmarks[0];
              drawLandmarks(pts);
              const gesture = classifyGesture(pts);
              // Mirror X so moving hand right moves view right naturally
              const palmCenter = pts[9];
              const palmX = (0.5 - palmCenter.x) * 2.0;
              const palmY = (palmCenter.y - 0.5) * 2.0;

              if (gesture === 'open_palm' && lastGestureRef.current !== 'open_palm') {
                callbacksRef.current.onModeGesture('scattered');
              } else if (gesture === 'closed_fist' && lastGestureRef.current !== 'closed_fist') {
                callbacksRef.current.onModeGesture('tree');
              } else if (
                gesture === 'pinch' &&
                lastGestureRef.current !== 'pinch' &&
                nowMs > pinchCooldownRef.current
              ) {
                pinchCooldownRef.current = nowMs + 1100;
                callbacksRef.current.onPinchToggle();
              }

              lastGestureRef.current = gesture;
              setState((prev) => ({
                ...prev,
                handDetected: true,
                gesture,
                palmX,
                palmY,
              }));
            } else {
              drawLandmarks(null);
              lastGestureRef.current = 'none';
              setState((prev) =>
                prev.handDetected
                  ? { ...prev, handDetected: false, gesture: 'none' }
                  : prev
              );
            }
          } catch {
            // Skip occasional transient detection frame errors
          }
        }
        rafRef.current = requestAnimationFrame(detectLoop);
      };
      rafRef.current = requestAnimationFrame(detectLoop);
    } catch (err) {
      stopCamera();
      let message = '无法启动摄像头或加载手势识别模型，请稍后重试。';
      if (err instanceof DOMException) {
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          message = '摄像头权限被拒绝，请在浏览器地址栏允许访问后重试。';
        } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
          message = '未检测到可用的前置摄像头设备。';
        } else if (err.name === 'NotReadableError') {
          message = '摄像头正被其他应用占用，请关闭后重试。';
        }
      }
      setState({
        active: false,
        loading: false,
        error: message,
        gesture: 'none',
        handDetected: false,
        palmX: 0,
        palmY: 0,
      });
    }
  }, [stopCamera]);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
      if (landmarkerRef.current) {
        landmarkerRef.current.close();
        landmarkerRef.current = null;
      }
    };
  }, [stopCamera]);

  return {
    handState: state,
    videoRef,
    overlayRef,
    startCamera,
    stopCamera,
    clearError,
  };
}
