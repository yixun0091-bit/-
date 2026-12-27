import { RotateCcw, X } from 'lucide-react';
import type { TitlePlacement, TreeOffset } from '../types';

interface PositionPopoverProps {
  open: boolean;
  onClose: () => void;
  treeOffset: TreeOffset;
  onChangeTreeOffset: (next: TreeOffset) => void;
  onResetTreeOffset: () => void;
  titlePlacement: TitlePlacement;
  onChangeTitlePlacement: (next: TitlePlacement) => void;
  onResetTitlePlacement: () => void;
}

export function PositionPopover({
  open,
  onClose,
  treeOffset,
  onChangeTreeOffset,
  onResetTreeOffset,
  titlePlacement,
  onChangeTitlePlacement,
  onResetTitlePlacement,
}: PositionPopoverProps) {
  if (!open) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30 w-[min(380px,92vw)] pointer-events-auto">
      <div className="bg-[#031912]/94 border border-[#e8cf9b]/28 rounded-xl px-4 py-3.5 shadow-2xl space-y-3.5">
        <div className="flex items-center justify-between border-b border-[#e8cf9b]/15 pb-2">
          <h3
            className="text-sm text-[#e8cf9b] tracking-wide"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            调整圣诞树与标题位置
          </h3>
          <button
            type="button"
            onClick={onClose}
            title="关闭"
            className="p-1 rounded-md text-[#f4ede0]/65 hover:text-[#f4ede0] hover:bg-white/8 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3D Tree Offset Controls */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#f4ede0]/85 font-medium">3D 圣诞树位置</span>
            <button
              type="button"
              onClick={onResetTreeOffset}
              className="text-[11px] text-[#e8cf9b]/75 hover:text-[#e8cf9b] flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              复位
            </button>
          </div>

          <label className="flex items-center gap-3 text-[11px] text-[#e8cf9b]/80">
            <span className="w-10 shrink-0">左右 X</span>
            <input
              type="range"
              min={-4.5}
              max={4.5}
              step={0.05}
              value={treeOffset.x}
              onChange={(e) =>
                onChangeTreeOffset({ ...treeOffset, x: Number(e.target.value) })
              }
              className="flex-1 gold-slider"
            />
            <span className="w-10 text-right tabular-nums text-[#f4ede0]/80">
              {treeOffset.x.toFixed(1)}
            </span>
          </label>

          <label className="flex items-center gap-3 text-[11px] text-[#e8cf9b]/80">
            <span className="w-10 shrink-0">上下 Y</span>
            <input
              type="range"
              min={-2.2}
              max={2.6}
              step={0.05}
              value={treeOffset.y}
              onChange={(e) =>
                onChangeTreeOffset({ ...treeOffset, y: Number(e.target.value) })
              }
              className="flex-1 gold-slider"
            />
            <span className="w-10 text-right tabular-nums text-[#f4ede0]/80">
              {treeOffset.y.toFixed(1)}
            </span>
          </label>

          <label className="flex items-center gap-3 text-[11px] text-[#e8cf9b]/80">
            <span className="w-10 shrink-0">前后 Z</span>
            <input
              type="range"
              min={-5.0}
              max={3.5}
              step={0.05}
              value={treeOffset.z}
              onChange={(e) =>
                onChangeTreeOffset({ ...treeOffset, z: Number(e.target.value) })
              }
              className="flex-1 gold-slider"
            />
            <span className="w-10 text-right tabular-nums text-[#f4ede0]/80">
              {treeOffset.z.toFixed(1)}
            </span>
          </label>
        </div>

        {/* Title Text & Free Drag Position */}
        <div className="pt-2.5 border-t border-[#e8cf9b]/15 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#f4ede0]/85 font-medium">标题文字与位置</span>
            <button
              type="button"
              onClick={onResetTitlePlacement}
              className="text-[11px] text-[#e8cf9b]/75 hover:text-[#e8cf9b] flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              复位
            </button>
          </div>

          <input
            type="text"
            value={titlePlacement.text}
            maxLength={24}
            onChange={(e) =>
              onChangeTitlePlacement({ ...titlePlacement, text: e.target.value })
            }
            placeholder="输入标题文字..."
            className="w-full bg-[#01130e] border border-[#e8cf9b]/25 rounded-lg px-2.5 py-1.5 text-xs text-[#f4ede0] placeholder:text-[#f4ede0]/30 outline-none focus:border-[#e8cf9b]/60"
          />

          <p className="text-[11px] text-[#f4ede0]/55">
            可直接用鼠标按住屏幕上的标题文字拖动到任意位置，修改会自动保存。
          </p>
        </div>
      </div>
    </div>
  );
}
