import { useEffect, useRef, useState } from 'react';
import { Check, Cloud, Pencil, RotateCcw, Sparkles, X } from 'lucide-react';
import type { EndingLetterContent } from '../types';

interface EndingLetterModalProps {
  open: boolean;
  content: EndingLetterContent;
  onChange: (next: EndingLetterContent) => void;
  onReplaySlideshow: () => void;
  onClose: () => void;
  isOwnerSignedIn?: boolean;
  cloudStatus?: 'idle' | 'syncing' | 'saved' | 'error';
  cloudMessage?: string;
  onPublishToCloud?: () => void;
}

export function EndingLetterModal({
  open,
  content,
  onChange,
  onReplaySlideshow,
  onClose,
  isOwnerSignedIn,
  cloudStatus,
  cloudMessage,
  onPublishToCloud,
}: EndingLetterModalProps) {
  const [editing, setEditing] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) {
      setEditing(false);
    }
  }, [open]);

  useEffect(() => {
    if (open && editing) {
      textareaRef.current?.focus();
    }
  }, [open, editing]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center px-4 py-6 overflow-y-auto"
      style={{ backgroundColor: 'rgba(1, 15, 11, 0.74)' }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[600px] rounded-[12px] shadow-[0_30px_90px_rgba(0,0,0,0.68),0_0_0_1px_rgba(212,175,90,0.36)] overflow-hidden"
        style={{
          background:
            'linear-gradient(165deg, #fcf8ee 0%, #f5ecda 55%, #ece0c8 100%)',
        }}
      >
        {/* Inner antique gold double border */}
        <div className="pointer-events-none absolute inset-[10px] rounded-[7px] border border-[#b89249]/40" />
        <div className="pointer-events-none absolute inset-[14px] rounded-[5px] border border-[#b89249]/20" />

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          title="返回圣诞树"
          className="absolute top-5 right-5 z-10 p-1.5 rounded-full text-[#7a6042] hover:text-[#2e2216] hover:bg-[#b89249]/15 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Stationery body */}
        <div className="relative px-7 sm:px-11 pt-8 pb-7">
          {/* Decorative wax-crimson star seal header */}
          <div className="flex flex-col items-center mb-5">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center shadow-sm mb-2.5"
              style={{
                background:
                  'radial-gradient(circle at 32% 30%, #a53237 0%, #7d2024 60%, #511216 100%)',
                boxShadow: '0 0 0 2px rgba(196,152,74,0.45)',
              }}
            >
              <Sparkles className="w-4 h-4 text-[#f5e1b0]" />
            </div>
            <span className="text-[10px] tracking-[0.28em] text-[#9b7638] uppercase">
              A Note For You
            </span>
          </div>

          {/* Salutation */}
          {editing ? (
            <input
              type="text"
              value={content.salutation}
              maxLength={40}
              onChange={(e) => onChange({ ...content, salutation: e.target.value })}
              placeholder="例如：亲爱的 Annie："
              className="w-full bg-transparent border-b border-[#b89249]/45 pb-1.5 mb-4 text-xl sm:text-[22px] text-[#2d2115] placeholder:text-[#9c8468]/60 outline-none focus:border-[#9e742b]"
              style={{ fontFamily: 'var(--font-display)' }}
            />
          ) : (
            <h2
              onClick={() => setEditing(true)}
              title="点击编辑"
              className="mb-4 text-xl sm:text-[22px] text-[#2d2115] tracking-[0.06em] cursor-text"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {content.salutation || '亲爱的 Annie：'}
            </h2>
          )}

          {/* Ruled stationery writing area */}
          <div
            className="relative rounded-md px-1"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(168, 134, 78, 0.28) 32px)',
              backgroundPosition: '0 6px',
            }}
          >
            {editing ? (
              <textarea
                ref={textareaRef}
                value={content.body}
                onChange={(e) => onChange({ ...content, body: e.target.value })}
                rows={8}
                maxLength={1200}
                placeholder="在这里写下你想说的话..."
                className="w-full min-h-[256px] bg-transparent text-[15px] sm:text-base leading-[32px] tracking-[0.04em] text-[#3a2b1c] placeholder:text-[#9c8468]/60 outline-none resize-none py-1"
                style={{ fontFamily: 'var(--font-display)' }}
              />
            ) : (
              <div
                onClick={() => setEditing(true)}
                title="点击编辑这段话"
                className="min-h-[256px] whitespace-pre-wrap text-[15px] sm:text-base leading-[32px] tracking-[0.04em] text-[#3a2b1c] py-1 cursor-text"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {content.body || '点击这里写下你想说的话...'}
              </div>
            )}
          </div>

          {/* Signature & date aligned right */}
          <div className="mt-6 flex flex-col items-end gap-1.5">
            {editing ? (
              <>
                <input
                  type="text"
                  value={content.signature}
                  maxLength={32}
                  onChange={(e) => onChange({ ...content, signature: e.target.value })}
                  placeholder="署名"
                  className="w-48 text-right bg-transparent border-b border-[#b89249]/40 text-base text-[#2d2115] placeholder:text-[#9c8468]/60 outline-none focus:border-[#9e742b] pb-0.5"
                  style={{ fontFamily: 'var(--font-display)' }}
                />
                <input
                  type="text"
                  value={content.dateText}
                  maxLength={32}
                  onChange={(e) => onChange({ ...content, dateText: e.target.value })}
                  placeholder="日期"
                  className="w-48 text-right bg-transparent border-b border-[#b89249]/30 text-xs tracking-[0.14em] text-[#7a6042] placeholder:text-[#9c8468]/60 outline-none focus:border-[#9e742b] pb-0.5"
                />
              </>
            ) : (
              <div
                onClick={() => setEditing(true)}
                title="点击编辑署名与日期"
                className="text-right cursor-text"
              >
                <p
                  className="text-base sm:text-lg text-[#2d2115] tracking-[0.08em]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {content.signature}
                </p>
                <p className="text-xs tracking-[0.16em] text-[#836640] mt-0.5">
                  {content.dateText}
                </p>
              </div>
            )}
          </div>

          {/* Bottom actions */}
          <div className="mt-7 pt-4 border-t border-[#b89249]/25 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] text-[#8b6f47]/85">
              {cloudMessage
                ? cloudMessage
                : editing
                  ? '修改自动保存到本地；点击「发布到云端」可同步给所有打开链接的人'
                  : '点击信纸任意文字即可编辑'}
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {editing ? (
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#7b2326] text-[#faf3e6] text-xs font-medium hover:bg-[#8f2a2e] transition-colors whitespace-nowrap shrink-0"
                >
                  <Check className="w-3.5 h-3.5" />
                  完成编辑
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2e2216] text-[#f6ebd6] text-xs font-medium hover:bg-[#433221] transition-colors whitespace-nowrap shrink-0"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  编辑信纸
                </button>
              )}

              {onPublishToCloud && (
                <button
                  type="button"
                  disabled={cloudStatus === 'syncing'}
                  onClick={onPublishToCloud}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#a87e34] text-[#fffaf0] text-xs font-medium hover:bg-[#966e2a] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                >
                  <Cloud className="w-3.5 h-3.5" />
                  {cloudStatus === 'syncing'
                    ? '同步中...'
                    : isOwnerSignedIn
                      ? '发布到云端'
                      : '登录并发布'}
                </button>
              )}

              <button
                type="button"
                onClick={onReplaySlideshow}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#b89249]/45 text-xs text-[#5d472c] hover:bg-[#b89249]/15 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                重新轮播
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-3 py-2 rounded-lg border border-[#b89249]/30 text-xs text-[#6d5438] hover:bg-[#b89249]/12 transition-colors whitespace-nowrap shrink-0"
              >
                返回圣诞树
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
