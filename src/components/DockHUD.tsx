import {
  Camera,
  CameraOff,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Images,
  Move,
  Music,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trees,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { HandControlState, TreeMode } from '../types';

interface DockHUDProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mode: TreeMode;
  onToggleMode: () => void;
  showPhotos: boolean;
  onTogglePhotos: () => void;
  autoPlayActive: boolean;
  panoramaCountdown: number | null;
  onToggleAutoPlay: () => void;
  onOpenManager: () => void;
  positionOpen: boolean;
  onTogglePosition: () => void;
  handState: HandControlState;
  onToggleCamera: () => void;
  isPlayingMusic: boolean;
  muted: boolean;
  trackLabel: string;
  onToggleMusic: () => void;
  onToggleMute: () => void;
  onResetView: () => void;
}

export function DockHUD({
  collapsed,
  onToggleCollapse,
  mode,
  onToggleMode,
  showPhotos,
  onTogglePhotos,
  autoPlayActive,
  panoramaCountdown,
  onToggleAutoPlay,
  onOpenManager,
  positionOpen,
  onTogglePosition,
  handState,
  onToggleCamera,
  isPlayingMusic,
  muted,
  trackLabel,
  onToggleMusic,
  onToggleMute,
  onResetView,
}: DockHUDProps) {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center max-w-[96vw] pointer-events-none">
      {/* Subtle collapse toggle tab */}
      <button
        type="button"
        onClick={onToggleCollapse}
        className="pointer-events-auto mb-1.5 flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-[#031912]/85 border border-[#e8cf9b]/20 text-[11px] text-[#e8cf9b]/80 hover:text-[#f4ede0] transition-colors whitespace-nowrap shrink-0"
      >
        {collapsed ? (
          <>
            <ChevronUp className="w-3.5 h-3.5" />
            展开控制栏
          </>
        ) : (
          <>
            <ChevronDown className="w-3.5 h-3.5" />
            收起
          </>
        )}
      </button>

      {/* Main unified bottom dock */}
      <div
        className={`pointer-events-auto transition-all duration-200 ease-out origin-bottom ${
          collapsed
            ? 'opacity-0 scale-95 translate-y-4 pointer-events-none h-0 overflow-hidden'
            : 'opacity-100 scale-100 translate-y-0'
        }`}
      >
        <div className="flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#031912]/88 border border-[#e8cf9b]/22 shadow-2xl overflow-x-auto max-w-[96vw]">
          {/* Tree <-> Scatter toggle */}
          <button
            type="button"
            onClick={onToggleMode}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === 'scattered'
                ? 'bg-[#e8cf9b] text-[#01130e]'
                : 'text-[#f4ede0] hover:bg-white/8'
            }`}
          >
            {mode === 'tree' ? (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[#e8cf9b]" />
                粒子散落
              </>
            ) : (
              <>
                <Trees className="w-3.5 h-3.5" />
                聚合成树
              </>
            )}
          </button>

          <div className="w-px h-5 bg-[#e8cf9b]/18 mx-0.5 shrink-0" />

          {/* Polaroid visibility toggle */}
          <button
            type="button"
            onClick={onTogglePhotos}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-[#f4ede0]/88 hover:text-[#e8cf9b] hover:bg-white/8 transition-colors whitespace-nowrap shrink-0"
          >
            {showPhotos ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {showPhotos ? '隐藏照片' : '显示照片'}
          </button>

          {/* Auto slideshow toggle */}
          <button
            type="button"
            onClick={onToggleAutoPlay}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 ${
              autoPlayActive
                ? 'bg-[#124a35] text-[#f4ede0]'
                : 'text-[#f4ede0]/88 hover:text-[#e8cf9b] hover:bg-white/8'
            }`}
          >
            {autoPlayActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {autoPlayActive
              ? '暂停轮播'
              : panoramaCountdown !== null
                ? `${panoramaCountdown}s 后轮播`
                : '自动轮播'}
          </button>

          {/* Photo & Music manager */}
          <button
            type="button"
            onClick={onOpenManager}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-[#f4ede0]/88 hover:text-[#e8cf9b] hover:bg-white/8 transition-colors whitespace-nowrap shrink-0"
          >
            <Images className="w-3.5 h-3.5" />
            照片与音乐
          </button>

          {/* Edit tree & title position */}
          <button
            type="button"
            onClick={onTogglePosition}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 ${
              positionOpen
                ? 'bg-[#124a35] text-[#e8cf9b]'
                : 'text-[#f4ede0]/88 hover:text-[#e8cf9b] hover:bg-white/8'
            }`}
          >
            <Move className="w-3.5 h-3.5" />
            位置
          </button>

          {/* Hand Gesture Camera */}
          <button
            type="button"
            onClick={onToggleCamera}
            disabled={handState.loading}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 ${
              handState.active
                ? 'bg-[#124a35] text-[#e8cf9b]'
                : 'text-[#f4ede0]/88 hover:text-[#e8cf9b] hover:bg-white/8'
            } disabled:opacity-50`}
          >
            {handState.active ? (
              <CameraOff className="w-3.5 h-3.5" />
            ) : (
              <Camera className="w-3.5 h-3.5" />
            )}
            {handState.loading ? '识别启动中' : handState.active ? '关闭手势' : '手势控制'}
          </button>

          {/* Reset camera */}
          <button
            type="button"
            onClick={onResetView}
            title="重置视角"
            className="p-2 rounded-lg text-[#f4ede0]/72 hover:text-[#e8cf9b] hover:bg-white/8 transition-colors shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <div className="w-px h-5 bg-[#e8cf9b]/18 mx-0.5 shrink-0" />

          {/* Music controls */}
          <div className="flex items-center gap-1 shrink-0 pl-0.5">
            <button
              type="button"
              onClick={onToggleMusic}
              title={isPlayingMusic ? '暂停音乐' : '播放音乐'}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs text-[#e8cf9b] hover:bg-white/8 transition-colors whitespace-nowrap shrink-0"
            >
              {isPlayingMusic ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Music className="w-3.5 h-3.5" />
              )}
              <span className="max-w-[96px] truncate">{trackLabel}</span>
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              title={muted ? '取消静音' : '静音'}
              className="p-2 rounded-lg text-[#f4ede0]/72 hover:text-[#e8cf9b] hover:bg-white/8 transition-colors shrink-0"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
