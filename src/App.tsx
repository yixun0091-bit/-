import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_PHOTOS } from './data/defaultPhotos';
import type { EndingLetterContent, PhotoItem, TitlePlacement, TreeMode, TreeOffset } from './types';
import {
  DEFAULT_TITLE_PLACEMENT,
  DEFAULT_TREE_OFFSET,
  clearAllCustomMedia,
  clearCustomAudio,
  clearCustomPhoto,
  hydrateInitialPhotos,
  loadCustomAudio,
  loadEndingLetter,
  loadSavedLayout,
  saveCaptions,
  saveCustomAudio,
  saveCustomPhoto,
  saveEndingLetter,
  saveLayout,
} from './utils/storage';
import { BackgroundMusicEngine } from './audio/christmasAudio';
import { useHandGesture } from './hooks/useHandGesture';
import { ChristmasTreeScene } from './components/scene/ChristmasTreeScene';
import { DockHUD } from './components/DockHUD';
import { FocusedCaptionBar } from './components/FocusedCaptionBar';
import { PhotoManagerDrawer } from './components/PhotoManagerDrawer';
import { GesturePreview } from './components/GesturePreview';
import { SceneErrorBoundary } from './components/SceneErrorBoundary';
import { PositionPopover } from './components/PositionPopover';
import { LetterIntroOverlay } from './components/LetterIntroOverlay';
import { EndingLetterModal } from './components/EndingLetterModal';

const DEFAULT_MUSIC_LABEL = '有我呢 · 郭一凡';
const DEFAULT_MUSIC_FULL = '《有我呢》 · 郭一凡';
const PANORAMA_WAIT_SECONDS = 5;
const SLIDE_INTERVAL_MS = 5000;

/**
 * Slideshow storyboard sequence (5s per step):
 * - Photos 1–6 (ids 1..6): solo with caption
 * - Filenames 8, 9, 10, 11 (ids 7, 8, 9, 10): 4 photos together
 * - Filenames 12, 13, 14, 15 (ids 11, 12, 13, 14): 4 photos together
 * - Filename 16 (id 15): solo finale, then ending letter paper opens
 */
const SLIDE_GROUPS: Array<{ ids: number[]; label?: string }> = [
  { ids: [1] },
  { ids: [2] },
  { ids: [3] },
  { ids: [4] },
  { ids: [5] },
  { ids: [6] },
  { ids: [7, 8, 9, 10], label: '第 8–11 张 · 合影展示' },
  { ids: [11, 12, 13, 14], label: '第 12–15 张 · 合影展示' },
  { ids: [15] },
];

export default function App() {
  const [photos, setPhotos] = useState<PhotoItem[]>(DEFAULT_PHOTOS);
  const [mode, setMode] = useState<TreeMode>('tree');
  const [showPhotos, setShowPhotos] = useState(true);
  const [focusedPhotoIds, setFocusedPhotoIds] = useState<number[]>([]);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [managerOpen, setManagerOpen] = useState(false);
  const [positionOpen, setPositionOpen] = useState(false);
  const [isEditingCaption, setIsEditingCaption] = useState(false);
  const [letterOpened, setLetterOpened] = useState(false);
  const [endingLetterOpen, setEndingLetterOpen] = useState(false);
  const [endingLetter, setEndingLetter] = useState<EndingLetterContent>(() => loadEndingLetter());

  // Editable 3D tree position & draggable/editable title text
  const initialLayout = useMemo(() => loadSavedLayout(), []);
  const [treeOffset, setTreeOffset] = useState<TreeOffset>(initialLayout.treeOffset);
  const [titlePlacement, setTitlePlacement] = useState<TitlePlacement>(
    initialLayout.titlePlacement
  );
  const titleDragRef = useRef<{
    dragging: boolean;
    offsetX: number;
    offsetY: number;
  }>({ dragging: false, offsetX: 0, offsetY: 0 });
  const [isDraggingTitle, setIsDraggingTitle] = useState(false);

  // Panorama 5s wait (starts after opening letter) -> storyboard slideshow (5s each step)
  const [panoramaCountdown, setPanoramaCountdown] = useState<number | null>(PANORAMA_WAIT_SECONDS);
  const [autoPlayActive, setAutoPlayActive] = useState(false);
  const [hasClickedPhoto, setHasClickedPhoto] = useState(false);
  const autoIndexRef = useRef<number>(0);

  // Gesture triggers
  const [pinchToggleTick, setPinchToggleTick] = useState(0);
  const [resetCameraTick, setResetCameraTick] = useState(0);

  // Music state
  const audioEngineRef = useRef<BackgroundMusicEngine | null>(null);
  const customAudioUrlRef = useRef<string | null>(null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [muted, setMuted] = useState(false);
  const [musicName, setMusicName] = useState(DEFAULT_MUSIC_FULL);
  const [isCustomMusic, setIsCustomMusic] = useState(false);

  // Persist layout changes (3D tree offset + title text/position)
  useEffect(() => {
    saveLayout(treeOffset, titlePlacement);
  }, [treeOffset, titlePlacement]);

  // Persist ending letter edits automatically
  useEffect(() => {
    saveEndingLetter(endingLetter);
  }, [endingLetter]);

  // Global pointer listeners while dragging the title text smoothly
  useEffect(() => {
    if (!isDraggingTitle) return;
    const onMove = (e: PointerEvent) => {
      if (!titleDragRef.current.dragging) return;
      const nextX = Math.max(8, Math.min(window.innerWidth - 120, e.clientX - titleDragRef.current.offsetX));
      const nextY = Math.max(8, Math.min(window.innerHeight - 100, e.clientY - titleDragRef.current.offsetY));
      setTitlePlacement((prev) => ({ ...prev, x: nextX, y: nextY }));
    };
    const onUp = () => {
      titleDragRef.current.dragging = false;
      setIsDraggingTitle(false);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [isDraggingTitle]);

  // Hydrate persisted captions, replaced photos, and uploaded audio
  useEffect(() => {
    void hydrateInitialPhotos().then((loaded) => {
      setPhotos(loaded);
    });
  }, []);

  // Initialize audio engine & attempt default autoplay (with silent unlock on first interaction)
  useEffect(() => {
    const engine = new BackgroundMusicEngine();
    audioEngineRef.current = engine;
    let disposed = false;

    const tryAutoPlay = async () => {
      const ok = await engine.play();
      if (!disposed) setIsPlayingMusic(ok);
      return ok;
    };

    void loadCustomAudio().then(async (saved) => {
      if (disposed) return;
      if (saved) {
        const blobUrl = URL.createObjectURL(saved.blob);
        customAudioUrlRef.current = blobUrl;
        engine.setCustomTrack(blobUrl);
        setMusicName(saved.name);
        setIsCustomMusic(true);
      }
      await tryAutoPlay();
    });

    const unlockOnGesture = () => {
      if (!audioEngineRef.current) return;
      void audioEngineRef.current.play().then((ok) => {
        if (!disposed && ok) {
          setIsPlayingMusic(true);
          window.removeEventListener('pointerdown', unlockOnGesture);
          window.removeEventListener('keydown', unlockOnGesture);
          window.removeEventListener('touchstart', unlockOnGesture);
        }
      });
    };

    window.addEventListener('pointerdown', unlockOnGesture);
    window.addEventListener('keydown', unlockOnGesture);
    window.addEventListener('touchstart', unlockOnGesture);

    return () => {
      disposed = true;
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      window.removeEventListener('touchstart', unlockOnGesture);
      engine.dispose();
      if (customAudioUrlRef.current) {
        URL.revokeObjectURL(customAudioUrlRef.current);
        customAudioUrlRef.current = null;
      }
    };
  }, []);

  // 5-second panorama countdown after opening the letter -> automatically begins storyboard slideshow
  useEffect(() => {
    if (!letterOpened || hasClickedPhoto || autoPlayActive || !showPhotos) return;
    if (panoramaCountdown === null) return;

    if (panoramaCountdown <= 0) {
      setPanoramaCountdown(null);
      setAutoPlayActive(true);
      autoIndexRef.current = 0;
      setFocusedPhotoIds(SLIDE_GROUPS[0].ids);
      return;
    }

    const timer = window.setTimeout(() => {
      setPanoramaCountdown((prev) => (prev === null ? null : prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [letterOpened, panoramaCountdown, hasClickedPhoto, autoPlayActive, showPhotos]);

  // 5-second per-step storyboard slideshow: after final photo 16, display the editable ending letter paper
  useEffect(() => {
    if (!autoPlayActive || !showPhotos || isEditingCaption || managerOpen || endingLetterOpen) {
      return;
    }

    const timer = window.setInterval(() => {
      const nextIdx = autoIndexRef.current + 1;
      if (nextIdx >= SLIDE_GROUPS.length) {
        setAutoPlayActive(false);
        setFocusedPhotoIds([]);
        setEndingLetterOpen(true);
        return;
      }
      autoIndexRef.current = nextIdx;
      setFocusedPhotoIds(SLIDE_GROUPS[nextIdx].ids);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [autoPlayActive, showPhotos, isEditingCaption, managerOpen, endingLetterOpen]);

  // Keep autoIndexRef synced with active single/group focus
  useEffect(() => {
    if (focusedPhotoIds.length === 0) return;
    const matchIdx = SLIDE_GROUPS.findIndex(
      (g) =>
        g.ids.length === focusedPhotoIds.length &&
        g.ids.every((id, i) => id === focusedPhotoIds[i])
    );
    if (matchIdx >= 0) {
      autoIndexRef.current = matchIdx;
      return;
    }
    const containingIdx = SLIDE_GROUPS.findIndex((g) => g.ids.includes(focusedPhotoIds[0]));
    if (containingIdx >= 0) autoIndexRef.current = containingIdx;
  }, [focusedPhotoIds]);

  const handleSelectPhoto = useCallback((id: number) => {
    setHasClickedPhoto(true);
    setPanoramaCountdown(null);
    setAutoPlayActive(false);
    setFocusedPhotoIds((prev) => (prev.length === 1 && prev[0] === id ? [] : [id]));
  }, []);

  const handleClearFocus = useCallback(() => {
    setFocusedPhotoIds([]);
    setAutoPlayActive(false);
    setIsEditingCaption(false);
  }, []);

  const handleToggleAutoPlay = useCallback(() => {
    if (autoPlayActive) {
      setAutoPlayActive(false);
      return;
    }
    setShowPhotos(true);
    setPanoramaCountdown(null);
    setHasClickedPhoto(true);
    setAutoPlayActive(true);
    const startIdx =
      focusedPhotoIds.length > 0
        ? Math.max(0, Math.min(SLIDE_GROUPS.length - 1, autoIndexRef.current))
        : 0;
    autoIndexRef.current = startIdx;
    setFocusedPhotoIds(SLIDE_GROUPS[startIdx].ids);
  }, [autoPlayActive, focusedPhotoIds.length]);

  const handleStepPhoto = useCallback((dir: -1 | 1) => {
    const nextIdx = (autoIndexRef.current + dir + SLIDE_GROUPS.length) % SLIDE_GROUPS.length;
    autoIndexRef.current = nextIdx;
    setFocusedPhotoIds(SLIDE_GROUPS[nextIdx].ids);
  }, []);

  const handleUpdateCaption = useCallback((id: number, caption: string) => {
    setPhotos((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, caption } : p));
      saveCaptions(next);
      return next;
    });
  }, []);

  const handleReplaceImage = useCallback((id: number, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : null;
      if (!dataUrl) return;
      setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, customUrl: dataUrl } : p)));
      void saveCustomPhoto(id, dataUrl);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleResetPhoto = useCallback((id: number) => {
    setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, customUrl: null } : p)));
    void clearCustomPhoto(id);
  }, []);

  const handleResetAll = useCallback(() => {
    setPhotos(DEFAULT_PHOTOS);
    void clearAllCustomMedia();
  }, []);

  const handleUploadMusic = useCallback(async (file: File) => {
    if (customAudioUrlRef.current) {
      URL.revokeObjectURL(customAudioUrlRef.current);
    }
    const blobUrl = URL.createObjectURL(file);
    customAudioUrlRef.current = blobUrl;
    setMusicName(file.name.replace(/\.[^.]+$/, ''));
    setIsCustomMusic(true);
    await saveCustomAudio(file.name.replace(/\.[^.]+$/, ''), file);
    if (audioEngineRef.current) {
      audioEngineRef.current.setCustomTrack(blobUrl);
      const ok = await audioEngineRef.current.play();
      setIsPlayingMusic(ok);
    }
  }, []);

  const handleResetMusic = useCallback(async () => {
    if (customAudioUrlRef.current) {
      URL.revokeObjectURL(customAudioUrlRef.current);
      customAudioUrlRef.current = null;
    }
    await clearCustomAudio();
    setMusicName(DEFAULT_MUSIC_FULL);
    setIsCustomMusic(false);
    if (audioEngineRef.current) {
      audioEngineRef.current.setCustomTrack(null);
      const ok = await audioEngineRef.current.play();
      setIsPlayingMusic(ok);
    }
  }, []);

  const handleToggleMusic = useCallback(() => {
    const engine = audioEngineRef.current;
    if (!engine) return;
    if (isPlayingMusic) {
      engine.pause();
      setIsPlayingMusic(false);
    } else {
      void engine.play().then((ok) => setIsPlayingMusic(ok));
    }
  }, [isPlayingMusic]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      audioEngineRef.current?.setMuted(next);
      return next;
    });
  }, []);

  // Immediately unlock and play default MP3 on the tear-seal gesture
  const handleBeginLetterOpen = useCallback(() => {
    if (!audioEngineRef.current) return;
    void audioEngineRef.current.play().then((ok) => {
      if (ok) setIsPlayingMusic(true);
    });
  }, []);

  // Reveal the scene and begin the 5-second full Christmas tree panorama timer
  const handleLetterOpened = useCallback(() => {
    setLetterOpened(true);
    setHasClickedPhoto(false);
    setAutoPlayActive(false);
    setFocusedPhotoIds([]);
    setPanoramaCountdown(PANORAMA_WAIT_SECONDS);
  }, []);

  const handleReplayLetter = useCallback(() => {
    setManagerOpen(false);
    setPositionOpen(false);
    setEndingLetterOpen(false);
    setFocusedPhotoIds([]);
    setAutoPlayActive(false);
    setHasClickedPhoto(false);
    setPanoramaCountdown(PANORAMA_WAIT_SECONDS);
    setLetterOpened(false);
  }, []);

  const handleOpenEndingLetter = useCallback(() => {
    setManagerOpen(false);
    setPositionOpen(false);
    setAutoPlayActive(false);
    setFocusedPhotoIds([]);
    setEndingLetterOpen(true);
  }, []);

  const handleReplaySlideshow = useCallback(() => {
    setEndingLetterOpen(false);
    setPositionOpen(false);
    setShowPhotos(true);
    setHasClickedPhoto(true);
    setPanoramaCountdown(null);
    autoIndexRef.current = 0;
    setFocusedPhotoIds(SLIDE_GROUPS[0].ids);
    setAutoPlayActive(true);
  }, []);

  // MediaPipe Hand Gesture Control
  const { handState, videoRef, overlayRef, startCamera, stopCamera, clearError } = useHandGesture({
    onModeGesture: (nextMode) => setMode(nextMode),
    onPinchToggle: () => {
      setHasClickedPhoto(true);
      setPanoramaCountdown(null);
      setAutoPlayActive(false);
      setPinchToggleTick((t) => t + 1);
    },
  });

  const handleToggleCamera = useCallback(() => {
    if (handState.active) {
      stopCamera();
    } else {
      void startCamera();
    }
  }, [handState.active, startCamera, stopCamera]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'h' || e.key === 'H') {
        setDockCollapsed((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (endingLetterOpen) setEndingLetterOpen(false);
        else if (managerOpen) setManagerOpen(false);
        else if (focusedPhotoIds.length > 0) handleClearFocus();
      } else if (e.key === 'ArrowRight' && focusedPhotoIds.length > 0) {
        handleStepPhoto(1);
      } else if (e.key === 'ArrowLeft' && focusedPhotoIds.length > 0) {
        handleStepPhoto(-1);
      } else if (e.key === ' ') {
        e.preventDefault();
        setMode((prev) => (prev === 'tree' ? 'scattered' : 'tree'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [endingLetterOpen, managerOpen, focusedPhotoIds.length, handleClearFocus, handleStepPhoto]);

  const focusedPhoto = useMemo(
    () =>
      focusedPhotoIds.length > 0
        ? photos.find((p) => p.id === focusedPhotoIds[0]) ?? null
        : null,
    [focusedPhotoIds, photos]
  );

  const activeGroup = useMemo(
    () =>
      focusedPhotoIds.length > 1
        ? SLIDE_GROUPS.find(
            (g) =>
              g.ids.length === focusedPhotoIds.length &&
              g.ids.every((id, i) => id === focusedPhotoIds[i])
          ) ?? null
        : null,
    [focusedPhotoIds]
  );

  const isGroupFocused = focusedPhotoIds.length > 1;
  const activeStepNumber = useMemo(() => {
    const idx = SLIDE_GROUPS.findIndex(
      (g) =>
        g.ids.length === focusedPhotoIds.length &&
        g.ids.every((id, i) => id === focusedPhotoIds[i])
    );
    return idx >= 0 ? idx + 1 : null;
  }, [focusedPhotoIds]);

  const activeStepLabel = isGroupFocused
    ? `${String(activeStepNumber ?? 1).padStart(2, '0')} / ${String(SLIDE_GROUPS.length).padStart(2, '0')} · ${activeGroup?.label ?? '合影展示'}`
    : activeStepNumber !== null
      ? `${String(activeStepNumber).padStart(2, '0')} / ${String(SLIDE_GROUPS.length).padStart(2, '0')}`
      : undefined;

  const shortTrackLabel = isCustomMusic ? musicName : DEFAULT_MUSIC_LABEL;

  return (
    <main className="relative w-full h-full overflow-hidden bg-[#01130e]">
      {/* Full-viewport 3D Interactive Christmas Tree */}
      <SceneErrorBoundary>
        <ChristmasTreeScene
          mode={mode}
          photos={photos}
          showPhotos={showPhotos}
          focusedPhotoIds={focusedPhotoIds}
          handState={handState}
          treeOffset={treeOffset}
          onSelectPhoto={handleSelectPhoto}
          onUserInteract={() => {
            // Keep gentle camera freedom; don't interrupt active focus manually
          }}
          onClearFocus={handleClearFocus}
          pinchToggleTick={pinchToggleTick}
          resetCameraTick={resetCameraTick}
        />
      </SceneErrorBoundary>

      {/* Directly draggable & editable editorial title */}
      {letterOpened && (
        <header
          style={{ left: `${titlePlacement.x}px`, top: `${titlePlacement.y}px` }}
          onPointerDown={(e) => {
            e.stopPropagation();
            titleDragRef.current = {
              dragging: true,
              offsetX: e.clientX - titlePlacement.x,
              offsetY: e.clientY - titlePlacement.y,
            };
            setIsDraggingTitle(true);
          }}
          title="按住拖动可调整位置，点击底部「位置」可编辑文字与圣诞树坐标"
          className={`fixed z-20 max-w-[68vw] rounded-lg px-2 py-1 -mx-2 -my-1 border transition-colors ${
            isDraggingTitle
              ? 'cursor-grabbing border-[#e8cf9b]/45 bg-[#031912]/45'
              : positionOpen
                ? 'cursor-grab border-[#e8cf9b]/40 bg-[#031912]/35'
                : 'cursor-grab border-transparent hover:border-[#e8cf9b]/25 hover:bg-[#031912]/25'
          }`}
        >
          <h1
            className="text-[clamp(1.6rem,2.6vw,2.45rem)] leading-tight tracking-[0.06em] text-[#f4ede0] font-normal drop-shadow-md"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {titlePlacement.text || '星河圣诞树'}
          </h1>
          <p className="text-xs tracking-[0.12em] text-[#e8cf9b]/72 mt-1">
            {mode === 'tree' ? '拖拽旋转缩放 · 点击照片放大' : '粒子散落态 · 点击聚合成树'}
            {panoramaCountdown !== null && !hasClickedPhoto && showPhotos
              ? ` · ${panoramaCountdown}s 后自动播放回忆`
              : ''}
          </p>
        </header>
      )}

      {/* Live hand gesture preview & permission toast */}
      {letterOpened && (
        <GesturePreview
          handState={handState}
          videoRef={videoRef}
          overlayRef={overlayRef}
          onClose={stopCamera}
          onDismissError={clearError}
        />
      )}

      {/* Editable caption bar directly beneath focused Polaroid or group showcase */}
      {letterOpened && focusedPhoto && !endingLetterOpen && (
        <FocusedCaptionBar
          photo={focusedPhoto}
          total={photos.length}
          stepLabel={activeStepLabel}
          isGroup={isGroupFocused}
          isLastPhoto={!isGroupFocused && focusedPhoto.id === photos[photos.length - 1]?.id}
          autoPlaying={autoPlayActive}
          onUpdateCaption={handleUpdateCaption}
          onReplaceImage={handleReplaceImage}
          onPrev={() => handleStepPhoto(-1)}
          onNext={() => handleStepPhoto(1)}
          onOpenEndingLetter={handleOpenEndingLetter}
          onClose={handleClearFocus}
          onEditFocusChange={setIsEditingCaption}
        />
      )}

      {/* Editable 3D tree & title position popover */}
      {letterOpened && !focusedPhoto && (
        <PositionPopover
          open={positionOpen}
          onClose={() => setPositionOpen(false)}
          treeOffset={treeOffset}
          onChangeTreeOffset={setTreeOffset}
          onResetTreeOffset={() => setTreeOffset(DEFAULT_TREE_OFFSET)}
          titlePlacement={titlePlacement}
          onChangeTitlePlacement={setTitlePlacement}
          onResetTitlePlacement={() => setTitlePlacement(DEFAULT_TITLE_PLACEMENT)}
        />
      )}

      {/* Unified collapsible bottom dock */}
      {letterOpened && (
        <DockHUD
          collapsed={dockCollapsed}
          onToggleCollapse={() => setDockCollapsed((prev) => !prev)}
          mode={mode}
          onToggleMode={() => setMode((prev) => (prev === 'tree' ? 'scattered' : 'tree'))}
          showPhotos={showPhotos}
          onTogglePhotos={() => {
            setShowPhotos((prev) => {
              const next = !prev;
              if (!next) {
                setFocusedPhotoIds([]);
                setAutoPlayActive(false);
              }
              return next;
            });
          }}
          autoPlayActive={autoPlayActive}
          panoramaCountdown={hasClickedPhoto || !showPhotos ? null : panoramaCountdown}
          onToggleAutoPlay={handleToggleAutoPlay}
          onOpenManager={() => {
            setPositionOpen(false);
            setManagerOpen(true);
          }}
          positionOpen={positionOpen}
          onTogglePosition={() => {
            setFocusedPhotoIds([]);
            setAutoPlayActive(false);
            setPositionOpen((prev) => !prev);
          }}
          handState={handState}
          onToggleCamera={handleToggleCamera}
          isPlayingMusic={isPlayingMusic}
          muted={muted}
          trackLabel={shortTrackLabel}
          onToggleMusic={handleToggleMusic}
          onToggleMute={handleToggleMute}
          onResetView={() => setResetCameraTick((t) => t + 1)}
        />
      )}

      {/* Photo & Music Manager Drawer */}
      <PhotoManagerDrawer
        open={managerOpen}
        onClose={() => setManagerOpen(false)}
        photos={photos}
        onFocusPhoto={(id) => {
          setShowPhotos(true);
          setHasClickedPhoto(true);
          setPanoramaCountdown(null);
          setAutoPlayActive(false);
          setFocusedPhotoIds([id]);
        }}
        onUpdateCaption={handleUpdateCaption}
        onReplaceImage={handleReplaceImage}
        onResetPhoto={handleResetPhoto}
        onResetAll={handleResetAll}
        musicName={musicName}
        isCustomMusic={isCustomMusic}
        onUploadMusic={(file) => {
          void handleUploadMusic(file);
        }}
        onResetMusic={() => {
          void handleResetMusic();
        }}
        onReplayLetter={handleReplayLetter}
        onOpenEndingLetter={handleOpenEndingLetter}
      />

      {/* Editable ending letter paper shown after the last photo */}
      {letterOpened && (
        <EndingLetterModal
          open={endingLetterOpen}
          content={endingLetter}
          onChange={setEndingLetter}
          onReplaySlideshow={handleReplaySlideshow}
          onClose={() => setEndingLetterOpen(false)}
        />
      )}

      {/* Opening handwritten letter envelope ("给Annie的一封信") */}
      {!letterOpened && (
        <LetterIntroOverlay
          onBeginOpen={handleBeginLetterOpen}
          onOpened={handleLetterOpened}
        />
      )}
    </main>
  );
}
