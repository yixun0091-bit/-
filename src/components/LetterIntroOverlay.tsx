import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { Sparkles } from 'lucide-react';

interface LetterIntroOverlayProps {
  onBeginOpen: () => void;
  onOpened: () => void;
}

type Stage = 'sealed' | 'opening' | 'exiting';

interface Spark {
  id: number;
  xPct: number;
  dx: number;
  dy: number;
  size: number;
}

export function LetterIntroOverlay({ onBeginOpen, onOpened }: LetterIntroOverlayProps) {
  const [stage, setStage] = useState<Stage>('sealed');
  const [tearProgress, setTearProgress] = useState(0);
  const [sparks, setSparks] = useState<Spark[]>([]);

  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const lastXRef = useRef<number | null>(null);
  const openedRef = useRef(false);
  const sparkIdRef = useRef(1);
  const timeoutsRef = useRef<number[]>([]);

  // Deterministic delicate snow/stardust particles on the emerald night backdrop
  const backdropFlakes = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const seed = (i * 9301 + 49297) % 233280;
        const r1 = seed / 233280;
        const r2 = ((seed * 7 + 131) % 233280) / 233280;
        const r3 = ((seed * 13 + 73) % 233280) / 233280;
        return {
          id: i,
          left: `${(r1 * 100).toFixed(2)}%`,
          size: 1.8 + r2 * 3.4,
          duration: `${(10 + r3 * 12).toFixed(1)}s`,
          delay: `${(-r2 * 18).toFixed(1)}s`,
          gold: i % 4 === 0,
        };
      }),
    []
  );

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const spawnSparks = useCallback((xPct: number, count = 4) => {
    const batch: Spark[] = Array.from({ length: count }, (_, idx) => {
      const id = sparkIdRef.current++;
      const angle = (Math.random() - 0.5) * Math.PI * 1.4 - Math.PI * 0.5;
      const dist = 16 + Math.random() * 30;
      return {
        id,
        xPct: Math.max(2, Math.min(98, xPct + (idx - count / 2) * 1.5)),
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist,
        size: 3 + Math.random() * 3.5,
      };
    });
    setSparks((prev) => [...prev.slice(-26), ...batch]);
  }, []);

  const triggerOpen = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    progressRef.current = 1;
    setTearProgress(1);
    spawnSparks(50, 12);
    setStage('opening');
    onBeginOpen();

    const t1 = window.setTimeout(() => {
      setStage('exiting');
    }, 980);
    const t2 = window.setTimeout(() => {
      onOpened();
    }, 1580);
    timeoutsRef.current.push(t1, t2);
  }, [onBeginOpen, onOpened, spawnSparks]);

  const updateTearFromPointer = useCallback(
    (clientX: number, isSweep: boolean) => {
      if (openedRef.current || !trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      if (rect.width <= 0) return;

      const xRatio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));

      if (lastXRef.current === null) {
        lastXRef.current = xRatio;
        if (isSweep) {
          const bump = Math.max(progressRef.current, Math.min(0.28, xRatio * 0.4));
          progressRef.current = bump;
          setTearProgress(bump);
          spawnSparks(xRatio * 100, 2);
        }
        return;
      }

      const delta = Math.abs(xRatio - lastXRef.current);
      lastXRef.current = xRatio;

      if (delta > 0.004) {
        // Combine cumulative swept distance and direct left-to-right progress for forgiving feel
        const next = Math.min(1, Math.max(progressRef.current + delta * 1.15, xRatio > 0.12 ? xRatio * 0.92 : progressRef.current));
        progressRef.current = next;
        setTearProgress(next);
        if (delta > 0.025) {
          spawnSparks(xRatio * 100, 3);
        }
        if (next >= 0.68) {
          triggerOpen();
        }
      }
    },
    [spawnSparks, triggerOpen]
  );

  const handleTrackPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (openedRef.current) return;
    // Respond to both mouse hover sweeps ("鼠标划过") and touch/pen drags
    updateTearFromPointer(e.clientX, true);
  };

  const handleTrackPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (openedRef.current) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    lastXRef.current = null;
    updateTearFromPointer(e.clientX, true);
  };

  const handleTrackPointerLeave = () => {
    lastXRef.current = null;
  };

  const isOpening = stage === 'opening' || stage === 'exiting';
  const isExiting = stage === 'exiting';

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-4 select-none transition-opacity duration-600 ease-out ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(ellipse 70% 60% at 50% 48%, rgba(16, 62, 45, 0.92) 0%, rgba(3, 25, 18, 0.96) 52%, rgba(1, 14, 10, 0.98) 100%)',
      }}
    >
      {/* Subtle falling snow & gold stardust */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {backdropFlakes.map((flake) => (
          <span
            key={flake.id}
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              backgroundColor: flake.gold ? '#e8cf9b' : '#f4ede0',
              boxShadow: flake.gold
                ? '0 0 8px rgba(232, 207, 155, 0.65)'
                : '0 0 6px rgba(244, 237, 224, 0.45)',
              animation: `letterSnowDrift ${flake.duration} linear ${flake.delay} infinite`,
            }}
            className="absolute top-0 rounded-full opacity-0"
          />
        ))}
      </div>

      {/* Center warm halo behind the envelope */}
      <div
        className={`pointer-events-none absolute w-[min(90vw,540px)] h-[360px] rounded-full transition-all duration-700 ${
          isOpening ? 'scale-125 opacity-65' : 'scale-100 opacity-35'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(232, 207, 155, 0.32) 0%, rgba(212, 175, 90, 0.08) 48%, rgba(1, 19, 14, 0) 76%)',
        }}
      />

      {/* Envelope container with gentle floating when sealed */}
      <div
        className={`relative w-full max-w-[490px] transition-transform duration-700 ease-out ${
          isExiting ? 'scale-105 -translate-y-6' : 'scale-100'
        }`}
        style={{
          perspective: '1300px',
          animation: stage === 'sealed' ? 'letterEnvelopeFloat 5.2s ease-in-out infinite' : 'none',
        }}
      >
        <div className="relative w-full aspect-[1.46/1] min-h-[245px]">
          {/* Envelope back body */}
          <div
            className="absolute inset-0 rounded-[10px] shadow-[0_28px_80px_rgba(0,0,0,0.68),0_0_0_1px_rgba(212,175,90,0.32)]"
            style={{
              background:
                'linear-gradient(155deg, #e7d9be 0%, #dac7a4 58%, #cfb88f 100%)',
            }}
          />

          {/* Inner handwritten letter card sliding up when opened */}
          <div
            className={`absolute left-[6%] right-[6%] top-[10%] bottom-[8%] rounded-[6px] flex flex-col items-center justify-center px-6 text-center shadow-[0_10px_28px_rgba(28,18,8,0.18)] border border-[#d6c29d]/80 transition-all duration-700 ease-out ${
              isOpening
                ? '-translate-y-[42%] opacity-100 scale-[1.02] z-30'
                : 'translate-y-2 opacity-90 z-10'
            }`}
            style={{
              background:
                'repeating-linear-gradient(to bottom, #fdf9f0 0px, #fdf9f0 27px, rgba(188,158,108,0.18) 28px)',
            }}
          >
            <Sparkles className="w-4 h-4 text-[#c29742] mb-2" />
            <p
              className="text-xl sm:text-2xl text-[#3c2d1d] tracking-[0.08em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              亲爱的 Annie
            </p>
            <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#6b5339] tracking-[0.05em]">
              愿这棵星河圣诞树与每一张照片
              <br />
              替我珍藏所有闪闪发光的冬夜回忆
            </p>
            <span className="mt-3 text-[11px] tracking-[0.22em] text-[#a78038]">
              MERRY CHRISTMAS
            </span>
          </div>

          {/* Envelope front lower pocket */}
          <div
            className="absolute inset-0 rounded-[10px] z-20 overflow-hidden"
            style={{
              background:
                'linear-gradient(168deg, #f7f0e1 0%, #efe3cc 52%, #e5d5b6 100%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.65)',
            }}
          >
            {/* Decorative diagonal fold lines */}
            <svg
              viewBox="0 0 100 68"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
            >
              <path
                d="M0 0 L50 38 L100 0"
                fill="none"
                stroke="#b79658"
                strokeWidth="0.35"
              />
              <path
                d="M0 68 L36 33 M100 68 L64 33"
                fill="none"
                stroke="#b79658"
                strokeWidth="0.3"
              />
            </svg>

            {/* Delicate gold inner border */}
            <div className="absolute inset-[10px] rounded-[6px] border border-[#be974b]/35 pointer-events-none" />

            {/* Vintage corner postage stamp */}
            <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 w-14 h-16 sm:w-16 sm:h-[72px] rounded-[3px] border border-dashed border-[#a67d39]/60 bg-[#fcf6e9]/90 flex flex-col items-center justify-center shadow-sm pointer-events-none rotate-[4deg]">
              <span className="text-[8px] tracking-[0.18em] text-[#8d6728]">DEC</span>
              <span
                className="text-lg sm:text-xl leading-none text-[#7b2326] font-semibold my-0.5"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                25
              </span>
              <span className="text-[8px] tracking-[0.12em] text-[#8d6728]">TO ANNIE</span>
            </div>

            {/* Cover handwritten title */}
            <div className="absolute inset-x-0 bottom-[18%] sm:bottom-[19%] flex flex-col items-center justify-center px-6 pointer-events-none">
              <p className="text-[10px] sm:text-[11px] tracking-[0.28em] text-[#9a7332] mb-1.5 uppercase">
                A Christmas Letter
              </p>
              <h1
                className="text-[clamp(1.75rem,5.2vw,2.5rem)] leading-tight tracking-[0.12em] text-[#2e2216] font-medium"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                给Annie的一封信
              </h1>
              <div className="mt-2.5 w-16 h-px bg-[#b89249]/55" />
            </div>
          </div>

          {/* Top triangular flap that folds open in 3D */}
          <div
            className={`absolute left-0 right-0 top-0 h-[56%] origin-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none ${
              isOpening ? 'z-10' : 'z-30'
            }`}
            style={{
              transformStyle: 'preserve-3d',
              transform: isOpening ? 'rotateX(-170deg)' : 'rotateX(0deg)',
            }}
          >
            <svg
              viewBox="0 0 100 56"
              preserveAspectRatio="none"
              className="w-full h-full drop-shadow-[0_6px_12px_rgba(32,20,8,0.16)]"
            >
              <defs>
                <linearGradient id="flapPaperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f8f2e4" />
                  <stop offset="55%" stopColor="#efe2c9" />
                  <stop offset="100%" stopColor="#e2d1b1" />
                </linearGradient>
              </defs>
              <path
                d="M1,0 L99,0 L50,53.5 Z"
                fill="url(#flapPaperGrad)"
                stroke="#bf9b54"
                strokeWidth="0.45"
              />
              <path
                d="M10,2 L90,2 L50,45.5 Z"
                fill="none"
                stroke="#be974b"
                strokeOpacity="0.28"
                strokeWidth="0.35"
                strokeDasharray="1.8 1.4"
              />
            </svg>
          </div>

          {/* Interactive perforated tear-seal seam */}
          <div
            ref={trackRef}
            onPointerMove={handleTrackPointerMove}
            onPointerDown={handleTrackPointerDown}
            onPointerLeave={handleTrackPointerLeave}
            style={{ touchAction: 'none' }}
            className={`absolute left-[-6px] right-[-6px] top-[46%] -translate-y-1/2 h-20 z-40 flex items-center justify-center transition-opacity duration-300 ${
              isOpening ? 'opacity-0 pointer-events-none' : 'opacity-100 cursor-ew-resize'
            }`}
            aria-label="划开信封封口"
          >
            {/* Subtle glowing tear slit */}
            <div className="relative w-full h-7 flex items-center">
              {/* Background perforated dashed gold seam */}
              <div className="absolute inset-x-3 h-[2px] border-t-2 border-dashed border-[#a67c35]/55" />

              {/* Progressive golden torn-open seam */}
              <div
                className="absolute left-3 h-[4px] rounded-full transition-all duration-75"
                style={{
                  width: `calc(${(tearProgress * 100).toFixed(1)}% - 18px)`,
                  minWidth: tearProgress > 0.01 ? '6px' : '0px',
                  background:
                    'linear-gradient(90deg, rgba(232,207,155,0.2) 0%, #f7e4b2 75%, #fff8df 100%)',
                  boxShadow:
                    tearProgress > 0.01
                      ? '0 0 14px rgba(244, 212, 134, 0.9), 0 0 4px #fff7dd'
                      : 'none',
                }}
              />

              {/* Subtle notch chevron cues on both ends */}
              <span className="absolute left-0.5 text-[11px] text-[#e8cf9b]/90 font-semibold pointer-events-none drop-shadow">
                ▸
              </span>
              <span className="absolute right-0.5 text-[11px] text-[#e8cf9b]/90 font-semibold pointer-events-none drop-shadow">
                ◂
              </span>

              {/* Golden sparks generated while tearing */}
              {sparks.map((spark) => (
                <span
                  key={spark.id}
                  className="pointer-events-none absolute top-1/2 rounded-full bg-[#fae6ad]"
                  style={
                    {
                      left: `${spark.xPct}%`,
                      width: `${spark.size}px`,
                      height: `${spark.size}px`,
                      boxShadow: '0 0 8px rgba(250, 230, 173, 0.95)',
                      '--dx': `${spark.dx}px`,
                      '--dy': `${spark.dy}px`,
                      animation: 'letterSparkBurst 620ms ease-out forwards',
                    } as CSSProperties
                  }
                />
              ))}
            </div>

            {/* Embossed crimson wax seal centered over the seam */}
            <button
              type="button"
              onClick={triggerOpen}
              title="点击或划开蜡封"
              style={{
                transform: `scale(${(1 - tearProgress * 0.14).toFixed(3)}) rotate(${(tearProgress * 8).toFixed(1)}deg)`,
                opacity: Math.max(0.18, 1 - tearProgress * 0.72),
                background:
                  'radial-gradient(circle at 32% 30%, #a53237 0%, #7d2024 55%, #511216 100%)',
                boxShadow:
                  '0 6px 18px rgba(45, 10, 12, 0.55), inset 0 1px 2px rgba(255, 210, 185, 0.35), 0 0 0 2px rgba(196, 152, 74, 0.45)',
              }}
              className="absolute left-1/2 -translate-x-1/2 w-[58px] h-[58px] sm:w-[64px] sm:h-[64px] rounded-full flex items-center justify-center transition-transform duration-150 cursor-pointer hover:brightness-110 focus:outline-none"
            >
              <div className="w-[44px] h-[44px] sm:w-[49px] sm:h-[49px] rounded-full border border-[#e5c17d]/55 flex flex-col items-center justify-center">
                <span
                  className="text-xl sm:text-2xl leading-none text-[#f3dfb0] font-medium"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  A
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Concise single-line gesture hint below the envelope */}
      <p
        className={`mt-8 text-xs sm:text-[13px] tracking-[0.2em] text-[#e8cf9b]/85 transition-opacity duration-300 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {tearProgress > 0.08
          ? `继续划开封口 · ${Math.min(100, Math.round((tearProgress / 0.68) * 100))}%`
          : '鼠标划过封口 · 撕开这份圣诞来信'}
      </p>
    </div>
  );
}
