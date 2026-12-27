import { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, FileText, ImagePlus, Pencil, X } from 'lucide-react';
import type { PhotoItem } from '../types';

interface FocusedCaptionBarProps {
  photo: PhotoItem;
  total: number;
  stepLabel?: string;
  isGroup?: boolean;
  isLastPhoto?: boolean;
  autoPlaying: boolean;
  onUpdateCaption: (id: number, caption: string) => void;
  onReplaceImage: (id: number, file: File) => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenEndingLetter?: () => void;
  onClose: () => void;
  onEditFocusChange: (editing: boolean) => void;
}

export function FocusedCaptionBar({
  photo,
  total,
  stepLabel,
  isGroup = false,
  isLastPhoto,
  autoPlaying,
  onUpdateCaption,
  onReplaceImage,
  onPrev,
  onNext,
  onOpenEndingLetter,
  onClose,
  onEditFocusChange,
}: FocusedCaptionBarProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(photo.caption);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(photo.caption);
    setEditing(false);
    onEditFocusChange(false);
  }, [photo.id, photo.caption, onEditFocusChange]);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const commit = () => {
    onUpdateCaption(photo.id, draft.trim());
    setEditing(false);
    onEditFocusChange(false);
  };

  const hasCaption = !isGroup && Boolean(photo.caption.trim());

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30 w-[min(460px,92vw)] pointer-events-auto">
      <div className="bg-[#031912]/90 border border-[#e8cf9b]/25 rounded-xl px-4 py-2.5 shadow-2xl">
        <div className={`flex items-center justify-between gap-3 ${editing || hasCaption ? 'mb-2' : ''}`}>
          <div className="flex items-center gap-2 text-xs text-[#e8cf9b]/75 tabular-nums min-w-0">
            <span className="whitespace-nowrap">
              {stepLabel ?? `${String(photo.id).padStart(2, '0')} / ${String(total).padStart(2, '0')}`}
            </span>
            {autoPlaying && !editing && (
              <>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap text-[#7ee0b4]">轮播中</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {isLastPhoto && onOpenEndingLetter && (
              <button
                type="button"
                onClick={onOpenEndingLetter}
                title="展开结尾信纸"
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[#e8cf9b]/15 text-[#e8cf9b] hover:bg-[#e8cf9b]/25 text-xs transition-colors whitespace-nowrap shrink-0 mr-1"
              >
                <FileText className="w-3.5 h-3.5" />
                信纸
              </button>
            )}
            <button
              type="button"
              onClick={onPrev}
              title="上一幕"
              className="p-1.5 rounded-lg text-[#f4ede0]/75 hover:text-[#e8cf9b] hover:bg-white/5 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              title="下一幕"
              className="p-1.5 rounded-lg text-[#f4ede0]/75 hover:text-[#e8cf9b] hover:bg-white/5 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            {!isGroup && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                title="替换图片"
                className="p-1.5 rounded-lg text-[#f4ede0]/75 hover:text-[#e8cf9b] hover:bg-white/5 transition-colors"
              >
                <ImagePlus className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              title="放回圣诞树"
              className="p-1.5 rounded-lg text-[#f4ede0]/75 hover:text-[#e8cf9b] hover:bg-white/5 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!isGroup && editing ? (
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={draft}
              maxLength={40}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commit();
                if (e.key === 'Escape') {
                  setDraft(photo.caption);
                  setEditing(false);
                  onEditFocusChange(false);
                }
              }}
              onBlur={commit}
              placeholder="输入照片文字说明..."
              className="flex-1 bg-[#01130e] border border-[#e8cf9b]/45 rounded-lg px-3 py-1.5 text-sm text-[#f4ede0] placeholder:text-[#f4ede0]/35 outline-none focus:border-[#e8cf9b]"
            />
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={commit}
              className="px-3 py-1.5 rounded-lg bg-[#e8cf9b] text-[#01130e] text-xs font-medium hover:bg-[#f2dfb0] transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Check className="w-3.5 h-3.5" />
              保存
            </button>
          </div>
        ) : hasCaption ? (
          <button
            type="button"
            onClick={() => {
              setEditing(true);
              onEditFocusChange(true);
            }}
            className="w-full flex items-center justify-between gap-3 text-left px-2.5 py-1.5 -mx-1 rounded-lg hover:bg-white/5 transition-colors group"
          >
            <span
              className="text-[15px] text-[#f4ede0] tracking-wide truncate"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {photo.caption}
            </span>
            <span className="flex items-center gap-1 text-xs text-[#e8cf9b]/70 group-hover:text-[#e8cf9b] whitespace-nowrap shrink-0">
              <Pencil className="w-3.5 h-3.5" />
              编辑文字
            </span>
          </button>
        ) : null}

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onReplaceImage(photo.id, f);
            e.target.value = '';
          }}
        />
      </div>
    </div>
  );
}
