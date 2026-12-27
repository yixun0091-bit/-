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
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './firebase';
import {
  compressImageToDataUrl,
  fetchSharedTreeData,
  isVerifiedOwner,
  publishAllToCloud,
  publishTreeMeta,
  publishTreePhoto,
  signInOwnerWithGoogle,
  signOutOwner,
} from './utils/cloudSync';
import { PositionPopover } from './components/PositionPopover';
import { LetterIntroOverlay } from './components/LetterIntroOverlay';
import { EndingLetterModal } from './components/EndingLetterModal';

const DEFAULT_MUSIC_LABEL = '有我呢 · 郭一凡';
const DEFAULT_MUSIC_FULL = '《有我呢》 · 郭一凡';
const PANORAMA_WAIT_SECONDS = 5;
const SLIDE_INTERVAL_MS = 6000;

export default function App() {
  const [photos, setPhotos] = useState<PhotoItem[]>(DEFAULT_PHOTOS);
  const [mode, setMode] = useState<TreeMode>('tree');
  const [showPhotos, setShowPhotos] = useState(true);
  const [focusedPhotoId, setFocusedPhotoId] = useState<number | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [managerOpen, setManagerOpen] = useState(false);
  const [positionOpen, setPositionOpen] = useState(false);
  const [isEditingCaption, setIsEditingCaption] = useState(false);
  const [letterOpened, setLetterOpened] = useState(false);
  const [endingLetterOpen, setEndingLetterOpen] = useState(false);
  const [endingLetter, setEndingLetter] = useState<EndingLetterContent>(() => loadEndingLetter());

  // Cloud persistence state (public read for all link viewers; verified owner writes/publishes)
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [cloudStatus, setCloudStatus] = useState<'idle' | 'syncing' | 'saved' | 'error'>('idle');
  const [cloudMessage, setCloudMessage] = useState<string>('');
  const metaSyncTimerRef = useRef<number | null>(null);
  const captionSyncTimersRef = useRef<Map<number, number>>(new Map());
  const isOwnerSignedIn = isVerifiedOwner(authUser);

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

  // Panorama 5s wait (starts after opening letter) -> auto-slideshow (6s each)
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

  // Track Firebase Auth user for owner publishing permissions
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
    });
    return () => unsub();
  }, []);

  // Hydrate persisted captions, replaced photos, and uploaded audio, then overlay published cloud data
  useEffect(() => {
    let active = true;
    const loadAll = async () => {
      const localPhotos = await hydrateInitialPhotos();
      if (!active) return;
      setPhotos(localPhotos);

      try {
        const snapshot = await fetchSharedTreeData();
        if (!active) return;

        if (snapshot.hasMeta) {
          if (snapshot.titleText) {
            setTitlePlacement((prev) => ({ ...prev, text: snapshot.titleText! }));
          }
          if (snapshot.endingLetter) {
            setEndingLetter(snapshot.endingLetter);
          }
        }

        if (Object.keys(snapshot.photoOverrides).length > 0) {
          setPhotos((prev) =>
            prev.map((p) => {
              const ov = snapshot.photoOverrides[p.id];
              if (!ov) return p;
              return {
                ...p,
                caption: ov.caption || p.caption,
                subtitle: ov.subtitle || p.subtitle,
                customUrl: ov.imageDataUrl ? ov.imageDataUrl : p.customUrl ?? null,
              };
            })
          );
        }
      } catch {
        // Keep local/default state smoothly if cloud read fails
      }
    };
    void loadAll();
    return () => {
      active = false;
    };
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

  // 5-second panorama countdown after opening the letter -> automatically begins slideshow
  useEffect(() => {
    if (!letterOpened || hasClickedPhoto || autoPlayActive || !showPhotos) return;
    if (panoramaCountdown === null) return;

    if (panoramaCountdown <= 0) {
      setPanoramaCountdown(null);
      setAutoPlayActive(true);
      autoIndexRef.current = 0;
      setFocusedPhotoId(photos[0]?.id ?? 1);
      return;
    }

    const timer = window.setTimeout(() => {
      setPanoramaCountdown((prev) => (prev === null ? null : prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [letterOpened, panoramaCountdown, hasClickedPhoto, autoPlayActive, showPhotos, photos]);

  // 6-second per-photo auto-slideshow: after the last photo, display the editable ending letter paper
  useEffect(() => {
    if (!autoPlayActive || !showPhotos || isEditingCaption || managerOpen || endingLetterOpen) {
      return;
    }

    const timer = window.setInterval(() => {
      const nextIdx = autoIndexRef.current + 1;
      if (nextIdx >= photos.length) {
        setAutoPlayActive(false);
        setFocusedPhotoId(null);
        setEndingLetterOpen(true);
        return;
      }
      autoIndexRef.current = nextIdx;
      setFocusedPhotoId(photos[nextIdx]?.id ?? 1);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [autoPlayActive, showPhotos, isEditingCaption, managerOpen, endingLetterOpen, photos]);

  // Keep autoIndexRef synced with focusedPhotoId
  useEffect(() => {
    if (focusedPhotoId === null) return;
    const idx = photos.findIndex((p) => p.id === focusedPhotoId);
    if (idx >= 0) autoIndexRef.current = idx;
  }, [focusedPhotoId, photos]);

  const handleSelectPhoto = useCallback(
    (id: number) => {
      setHasClickedPhoto(true);
      setPanoramaCountdown(null);
      setAutoPlayActive(false);
      setFocusedPhotoId((prev) => (prev === id ? null : id));
    },
    []
  );

  const handleClearFocus = useCallback(() => {
    setFocusedPhotoId(null);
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
    const currentIdx = focusedPhotoId !== null ? photos.findIndex((p) => p.id === focusedPhotoId) : -1;
    const startIdx = currentIdx >= 0 ? currentIdx : 0;
    autoIndexRef.current = startIdx;
    setFocusedPhotoId(photos[startIdx]?.id ?? 1);
  }, [autoPlayActive, focusedPhotoId, photos]);

  const handleStepPhoto = useCallback(
    (dir: -1 | 1) => {
      if (photos.length === 0) return;
      const idx = focusedPhotoId !== null ? photos.findIndex((p) => p.id === focusedPhotoId) : 0;
      const nextIdx = (idx + dir + photos.length) % photos.length;
      autoIndexRef.current = nextIdx;
      setFocusedPhotoId(photos[nextIdx].id);
    },
    [focusedPhotoId, photos]
  );

  const scheduleMetaSync = useCallback(
    (nextTitle: string, nextLetter: EndingLetterContent) => {
      if (!isVerifiedOwner(auth.currentUser)) return;
      if (metaSyncTimerRef.current !== null) {
        window.clearTimeout(metaSyncTimerRef.current);
      }
      setCloudStatus('syncing');
      metaSyncTimerRef.current = window.setTimeout(() => {
        void publishTreeMeta({ titleText: nextTitle, endingLetter: nextLetter })
          .then(() => {
            setCloudStatus('saved');
            setCloudMessage('已同步到云端');
          })
          .catch(() => {
            setCloudStatus('error');
            setCloudMessage('云端同步失败，请稍后重试');
          });
      }, 1200);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (metaSyncTimerRef.current !== null) {
        window.clearTimeout(metaSyncTimerRef.current);
      }
      captionSyncTimersRef.current.forEach((id) => window.clearTimeout(id));
      captionSyncTimersRef.current.clear();
    };
  }, []);

  const handleUpdateCaption = useCallback((id: number, caption: string) => {
    setPhotos((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, caption } : p));
      saveCaptions(next);
      const updated = next.find((p) => p.id === id);
      if (updated && isVerifiedOwner(auth.currentUser)) {
        const oldTimer = captionSyncTimersRef.current.get(id);
        if (oldTimer !== undefined) window.clearTimeout(oldTimer);
        setCloudStatus('syncing');
        const t = window.setTimeout(() => {
          void publishTreePhoto(updated)
            .then(() => {
              setCloudStatus('saved');
              setCloudMessage('文字已同步到云端');
            })
            .catch(() => {
              setCloudStatus('error');
              setCloudMessage('同步失败，请稍后重试');
            });
        }, 1200);
        captionSyncTimersRef.current.set(id, t);
      }
      return next;
    });
  }, []);

  const handleReplaceImage = useCallback((id: number, file: File) => {
    void compressImageToDataUrl(file).then((dataUrl) => {
      if (!dataUrl) return;
      setPhotos((prev) => {
        const next = prev.map((p) => (p.id === id ? { ...p, customUrl: dataUrl } : p));
        const updated = next.find((p) => p.id === id);
        if (updated && isVerifiedOwner(auth.currentUser)) {
          setCloudStatus('syncing');
          void publishTreePhoto(updated)
            .then(() => {
              setCloudStatus('saved');
              setCloudMessage('照片已同步到云端');
            })
            .catch(() => {
              setCloudStatus('error');
              setCloudMessage('照片同步失败，请重试');
            });
        }
        return next;
      });
      void saveCustomPhoto(id, dataUrl);
    });
  }, []);

  const handleResetPhoto = useCallback((id: number) => {
    setPhotos((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, customUrl: null } : p));
      const updated = next.find((p) => p.id === id);
      if (updated && isVerifiedOwner(auth.currentUser)) {
        setCloudStatus('syncing');
        void publishTreePhoto(updated)
          .then(() => {
            setCloudStatus('saved');
            setCloudMessage('已恢复默认并同步');
          })
          .catch(() => {
            setCloudStatus('error');
            setCloudMessage('同步失败，请重试');
          });
      }
      return next;
    });
    void clearCustomPhoto(id);
  }, []);

  const handleResetAll = useCallback(() => {
    setPhotos(DEFAULT_PHOTOS);
    void clearAllCustomMedia();
    if (isVerifiedOwner(auth.currentUser)) {
      setCloudStatus('syncing');
      void publishAllToCloud({
        photos: DEFAULT_PHOTOS,
        titleText: titlePlacement.text,
        endingLetter,
      })
        .then(() => {
          setCloudStatus('saved');
          setCloudMessage('已恢复默认并同步');
        })
        .catch(() => {
          setCloudStatus('error');
          setCloudMessage('同步失败，请重试');
        });
    }
  }, [titlePlacement.text, endingLetter]);

  const handlePublishToCloud = useCallback(async () => {
    setCloudStatus('syncing');
    setCloudMessage('正在保存并同步到云端...');
    try {
      let user = auth.currentUser;
      if (!isVerifiedOwner(user)) {
        user = await signInOwnerWithGoogle();
        setAuthUser(user);
      }
      if (!isVerifiedOwner(user)) {
        setCloudStatus('error');
        setCloudMessage('仅创建者账号可发布到云端');
        return;
      }
      await publishAllToCloud({
        photos,
        titleText: titlePlacement.text,
        endingLetter,
      });
      setCloudStatus('saved');
      setCloudMessage('全部照片、文字与信纸已发布到云端');
    } catch {
      setCloudStatus('error');
      setCloudMessage('登录或保存失败，请重试');
    }
  }, [photos, titlePlacement.text, endingLetter]);

  const handleSignOutCloud = useCallback(async () => {
    await signOutOwner();
    setCloudStatus('idle');
    setCloudMessage('');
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

  // Reveal the scene and begin the 10-second full Christmas tree panorama timer
  const handleLetterOpened = useCallback(() => {
    setLetterOpened(true);
    setHasClickedPhoto(false);
    setAutoPlayActive(false);
    setFocusedPhotoId(null);
    setPanoramaCountdown(PANORAMA_WAIT_SECONDS);
  }, []);

  const handleReplayLetter = useCallback(() => {
    setManagerOpen(false);
    setPositionOpen(false);
    setEndingLetterOpen(false);
    setFocusedPhotoId(null);
    setAutoPlayActive(false);
    setHasClickedPhoto(false);
    setPanoramaCountdown(PANORAMA_WAIT_SECONDS);
    setLetterOpened(false);
  }, []);

  const handleOpenEndingLetter = useCallback(() => {
    setManagerOpen(false);
    setPositionOpen(false);
    setAutoPlayActive(false);
    setFocusedPhotoId(null);
    setEndingLetterOpen(true);
  }, []);

  const handleReplaySlideshow = useCallback(() => {
    setEndingLetterOpen(false);
    setPositionOpen(false);
    setShowPhotos(true);
    setHasClickedPhoto(true);
    setPanoramaCountdown(null);
    autoIndexRef.current = 0;
    setFocusedPhotoId(photos[0]?.id ?? 1);
    setAutoPlayActive(true);
  }, [photos]);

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
        else if (focusedPhotoId !== null) handleClearFocus();
      } else if (e.key === 'ArrowRight' && focusedPhotoId !== null) {
        handleStepPhoto(1);
      } else if (e.key === 'ArrowLeft' && focusedPhotoId !== null) {
        handleStepPhoto(-1);
      } else if (e.key === ' ') {
        e.preventDefault();
        setMode((prev) => (prev === 'tree' ? 'scattered' : 'tree'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [endingLetterOpen, managerOpen, focusedPhotoId, handleClearFocus, handleStepPhoto]);

  const focusedPhoto = useMemo(
    () => (focusedPhotoId !== null ? photos.find((p) => p.id === focusedPhotoId) ?? null : null),
    [focusedPhotoId, photos]
  );

  const shortTrackLabel = isCustomMusic ? musicName : DEFAULT_MUSIC_LABEL;

  return (
    <main className="relative w-full h-full overflow-hidden bg-[#01130e]">
      {/* Full-viewport 3D Interactive Christmas Tree */}
      <SceneErrorBoundary>
        <ChristmasTreeScene
          mode={mode}
          photos={photos}
          showPhotos={showPhotos}
          focusedPhotoId={focusedPhotoId}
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

      {/* Editable caption bar directly beneath focused Polaroid */}
      {letterOpened && focusedPhoto && !endingLetterOpen && (
        <FocusedCaptionBar
          photo={focusedPhoto}
          total={photos.length}
          isLastPhoto={focusedPhoto.id === photos[photos.length - 1]?.id}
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
          onChangeTitlePlacement={(next) => {
            setTitlePlacement(next);
            if (next.text !== titlePlacement.text) {
              scheduleMetaSync(next.text, endingLetter);
            }
          }}
          onResetTitlePlacement={() => {
            setTitlePlacement(DEFAULT_TITLE_PLACEMENT);
            scheduleMetaSync(DEFAULT_TITLE_PLACEMENT.text, endingLetter);
          }}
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
                setFocusedPhotoId(null);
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
            setFocusedPhotoId(null);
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
          setFocusedPhotoId(id);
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
        isOwnerSignedIn={isOwnerSignedIn}
        ownerEmail={authUser?.email ?? null}
        cloudStatus={cloudStatus}
        cloudMessage={cloudMessage}
        onPublishToCloud={() => {
          void handlePublishToCloud();
        }}
        onSignOutCloud={() => {
          void handleSignOutCloud();
        }}
      />

      {/* Editable ending letter paper shown after the last photo */}
      {letterOpened && (
        <EndingLetterModal
          open={endingLetterOpen}
          content={endingLetter}
          onChange={(next) => {
            setEndingLetter(next);
            scheduleMetaSync(titlePlacement.text, next);
          }}
          isOwnerSignedIn={isOwnerSignedIn}
          cloudStatus={cloudStatus}
          cloudMessage={cloudMessage}
          onPublishToCloud={() => {
            void handlePublishToCloud();
          }}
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
