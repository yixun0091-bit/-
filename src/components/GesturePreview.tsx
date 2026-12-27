import type { RefObject } from 'react';
import { X } from 'lucide-react';
import type { GestureKind, HandControlState } from '../types';

const GESTURE_LABELS: Record<GestureKind, string> = {
  none: '移动手掌控制旋转',
  open_palm: '张开手掌 · 粒子散落',
  closed_fist: '握拳 · 聚合成树',
  pinch: '捏合 · 放大/收回照片',
  point: '移动手掌控制旋转',
};

interface GesturePreviewProps {
  handState: HandControlState;
  videoRef: RefObject<HTMLVideoElement | null>;
  overlayRef: RefObject<HTMLCanvasElement | null>;
  onClose: () => void;
  onDismissError: () => void;
}

export function GesturePreview({
  handState,
  videoRef,
  overlayRef,
  onClose,
  onDismissError,
}: GesturePreviewProps) {
  return (
    <>
      {/* Hidden/live video element stays mounted so startCamera can attach stream immediately */}
      <div
        className={`fixed z-30 transition-opacity duration-200 ${
          handState.active
            ? 'top-5 right-5 opacity-100 pointer-events-auto'
            : '-left-[9999px] top-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-[#031912]/90 border border-[#e8cf9b]/30 rounded-xl overflow-hidden shadow-2xl w-[196px]">
          <div className="relative w-full h-[132px] bg-[#01130e]">
            <video
              ref={videoRef}
              playsInline
              muted
              className="w-full h-full object-cover scale-x-[-1] opacity-80"
            />
            <canvas
              ref={overlayRef}
              width={196}
              height={132}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />
            <button
              type="button"
              onClick={onClose}
              title="关闭手势识别"
              className="absolute top-1.5 right-1.5 p-1 rounded-md bg-black/55 text-[#f4ede0]/85 hover:text-[#e8cf9b] transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="px-2.5 py-2 text-[11px] text-[#e8cf9b]/90 flex flex-col gap-0.5">
            <span className="font-medium truncate">
              {handState.handDetected ? GESTURE_LABELS[handState.gesture] : '未检测到手部'}
            </span>
            <span className="text-[10px] text-[#f4ede0]/50">
              张开散落 · 握拳成树 · 捏合看图
            </span>
          </div>
        </div>
      </div>

      {/* Clear permission / camera error prompt */}
      {handState.error && (
        <div className="fixed top-5 right-5 z-40 max-w-[300px] bg-[#2a1216]/95 border border-[#e8cf9b]/30 rounded-xl px-4 py-3 shadow-2xl pointer-events-auto">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-[#f6d6d6] mb-1">手势摄像头提示</p>
              <p className="text-xs text-[#f4ede0]/80 leading-relaxed">{handState.error}</p>
            </div>
            <button
              type="button"
              onClick={onDismissError}
              className="p-1 text-[#f4ede0]/60 hover:text-[#f4ede0]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
