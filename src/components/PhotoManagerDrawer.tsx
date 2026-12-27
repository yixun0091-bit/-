import { useRef } from 'react';
import { Cloud, Eye, FileText, ImagePlus, LogOut, Mail, Music, RotateCcw, Upload, X } from 'lucide-react';
import type { PhotoItem } from '../types';

interface PhotoManagerDrawerProps {
  open: boolean;
  onClose: () => void;
  photos: PhotoItem[];
  onFocusPhoto: (id: number) => void;
  onUpdateCaption: (id: number, caption: string) => void;
  onReplaceImage: (id: number, file: File) => void;
  onResetPhoto: (id: number) => void;
  onResetAll: () => void;
  musicName: string;
  isCustomMusic: boolean;
  onUploadMusic: (file: File) => void;
  onResetMusic: () => void;
  onReplayLetter?: () => void;
  onOpenEndingLetter?: () => void;
  isOwnerSignedIn?: boolean;
  ownerEmail?: string | null;
  cloudStatus?: 'idle' | 'syncing' | 'saved' | 'error';
  cloudMessage?: string;
  onPublishToCloud?: () => void;
  onSignOutCloud?: () => void;
}

export function PhotoManagerDrawer({
  open,
  onClose,
  photos,
  onFocusPhoto,
  onUpdateCaption,
  onReplaceImage,
  onResetPhoto,
  onResetAll,
  musicName,
  isCustomMusic,
  onUploadMusic,
  onResetMusic,
  onReplayLetter,
  onOpenEndingLetter,
  isOwnerSignedIn,
  ownerEmail,
  cloudStatus,
  cloudMessage,
  onPublishToCloud,
  onSignOutCloud,
}: PhotoManagerDrawerProps) {
  const musicInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end pointer-events-auto">
      {/* Subtle scrim */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <aside className="relative z-10 w-full max-w-[440px] h-full bg-[#021710] border-l border-[#e8cf9b]/20 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#e8cf9b]/15">
          <div>
            <h2
              className="text-xl text-[#f4ede0] tracking-wide"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              照片与音乐管理
            </h2>
            <p className="text-xs text-[#e8cf9b]/65 mt-0.5">
              修改实时保存到浏览器本地 · 共 {photos.length} 张拍立得
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#f4ede0]/70 hover:text-[#f4ede0] hover:bg-white/8 transition-colors"
            title="关闭"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar px-5 py-4 space-y-6">
          {/* Cloud save & share sync section */}
          {onPublishToCloud && (
            <section className="p-3.5 rounded-xl bg-[#041f16] border border-[#e8cf9b]/25">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 text-sm text-[#e8cf9b] font-medium">
                  <Cloud className="w-4 h-4" />
                  云端保存（共享给好友）
                </div>
                {isOwnerSignedIn && onSignOutCloud && (
                  <button
                    type="button"
                    onClick={onSignOutCloud}
                    className="text-[11px] text-[#f4ede0]/55 hover:text-[#e8cf9b] transition-colors flex items-center gap-1"
                  >
                    <LogOut className="w-3 h-3" />
                    退出
                  </button>
                )}
              </div>
              <p className="text-[11px] text-[#f4ede0]/62 leading-relaxed mb-3">
                {isOwnerSignedIn
                  ? `已登录（${ownerEmail ?? ''}），之后的修改会自动同步，也可点击下方立即发布全部照片与信纸。`
                  : '登录创建者 Google 账号并点击同步，其他人打开分享链接即可看到你替换的照片、所有文字和结尾信纸。'}
              </p>
              <button
                type="button"
                disabled={cloudStatus === 'syncing'}
                onClick={onPublishToCloud}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#e8cf9b] text-[#01130e] text-xs font-medium hover:bg-[#f2dfb0] disabled:opacity-60 transition-colors"
              >
                <Cloud className="w-3.5 h-3.5" />
                {cloudStatus === 'syncing'
                  ? '正在同步到云端...'
                  : isOwnerSignedIn
                    ? '立即同步全部内容到云端'
                    : '登录并保存发布到云端'}
              </button>
              {cloudMessage && (
                <p
                  className={`mt-2 text-[11px] ${
                    cloudStatus === 'error' ? 'text-[#f29e9e]' : 'text-[#7ee0b4]'
                  }`}
                >
                  {cloudMessage}
                </p>
              )}
            </section>
          )}

          {/* Background music section */}
          <section className="pb-5 border-b border-[#e8cf9b]/15">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sm text-[#e8cf9b] font-medium">
                <Music className="w-4 h-4" />
                背景音乐
              </div>
              {isCustomMusic && (
                <button
                  type="button"
                  onClick={onResetMusic}
                  className="text-xs text-[#f4ede0]/60 hover:text-[#e8cf9b] transition-colors flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  恢复默认
                </button>
              )}
            </div>
            <p className="text-xs text-[#f4ede0]/80 truncate mb-3">{musicName}</p>
            {!isCustomMusic && (
              <p className="text-[11px] text-[#f4ede0]/50 mb-3 leading-relaxed">
                默认曲目：郭一凡《有我呢》（已内置上传音频），也可上传本地 MP3 / WAV / M4A 文件替换播放。
              </p>
            )}
            <button
              type="button"
              onClick={() => musicInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#e8cf9b]/35 text-xs text-[#e8cf9b] hover:bg-[#e8cf9b]/10 transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              上传并替换背景音乐
            </button>
            <input
              ref={musicInputRef}
              type="file"
              accept="audio/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onUploadMusic(file);
                e.target.value = '';
              }}
            />
            {onReplayLetter && (
              <button
                type="button"
                onClick={onReplayLetter}
                className="mt-2.5 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#e8cf9b]/18 text-xs text-[#f4ede0]/75 hover:text-[#e8cf9b] hover:bg-white/5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                重看信封开场（给Annie的一封信）
              </button>
            )}
            {onOpenEndingLetter && (
              <button
                type="button"
                onClick={onOpenEndingLetter}
                className="mt-2 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#e8cf9b]/25 text-xs text-[#e8cf9b]/90 hover:bg-[#e8cf9b]/10 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                查看 / 编辑结尾信纸
              </button>
            )}
          </section>

          {/* 12 Polaroid photos list */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#e8cf9b] font-medium">拍立得照片列表</span>
              <button
                type="button"
                onClick={onResetAll}
                className="text-xs text-[#f4ede0]/55 hover:text-[#e8cf9b] transition-colors flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                全部恢复默认
              </button>
            </div>

            <div className="space-y-2.5">
              {photos.map((photo) => {
                const src = photo.customUrl || photo.defaultUrl;
                return (
                  <div
                    key={photo.id}
                    className="flex gap-3 p-2.5 rounded-xl bg-[#041f16] border border-[#e8cf9b]/12"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onFocusPhoto(photo.id);
                        onClose();
                      }}
                      title="在圣诞树上放大查看"
                      className="relative w-16 h-16 rounded-md overflow-hidden bg-[#0a2d21] shrink-0 group"
                    >
                      <img
                        src={src}
                        alt={photo.caption}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <Eye className="w-4 h-4 text-[#f4ede0]" />
                      </span>
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#e8cf9b]/65 tabular-nums">
                        <span>
                          {String(photo.id).padStart(2, '0')} · {photo.filename}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <label className="cursor-pointer hover:text-[#e8cf9b] transition-colors flex items-center gap-0.5">
                            <ImagePlus className="w-3 h-3" />
                            <span>换图</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) onReplaceImage(photo.id, f);
                                e.target.value = '';
                              }}
                            />
                          </label>
                          {photo.customUrl && (
                            <button
                              type="button"
                              onClick={() => onResetPhoto(photo.id)}
                              title="恢复默认图片"
                              className="hover:text-[#e8cf9b] transition-colors"
                            >
                              <RotateCcw className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>

                      <input
                        type="text"
                        value={photo.caption}
                        maxLength={40}
                        onChange={(e) => onUpdateCaption(photo.id, e.target.value)}
                        placeholder="写下一句回忆..."
                        className="w-full bg-[#01130e] border border-[#e8cf9b]/20 rounded-md px-2.5 py-1.5 text-xs text-[#f4ede0] placeholder:text-[#f4ede0]/30 outline-none focus:border-[#e8cf9b]/60"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
