import { useEffect, useMemo, useState } from 'react';
import { Disc3 } from 'lucide-react';
import { GENERATED_ART, HER_IMGS, SITE_CONFIG, toArabicDigits } from '../data/loveData';
import type { LightboxItem } from './Lightbox';
import { GardenVines } from './GardenVines';

interface HeroSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
  onJumpToVinyl: () => void;
}

function useClockDelta(targetIso: string) {
  const calc = () => {
    const target = new Date(targetIso).getTime();
    const diff = Date.now() - target;
    const isPast = diff >= 0;
    const abs = Math.abs(diff);
    return {
      days: Math.floor(abs / 86400000),
      hours: Math.floor((abs % 86400000) / 3600000),
      minutes: Math.floor((abs % 3600000) / 60000),
      seconds: Math.floor((abs % 60000) / 1000),
      isPast,
    };
  };
  const [val, setVal] = useState(calc);
  useEffect(() => {
    const id = window.setInterval(() => setVal(calc()), 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);
  return val;
}

/**
 * Computes evenly spaced arc-length points along a parametric heart curve
 * so all 33 real photos sit smoothly with zero bunching at the tip or cleft.
 */
function buildUniformHeartPoints(count: number) {
  const samples = 720;
  const pts: { x: number; y: number }[] = [];
  const cumLen: number[] = [0];

  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    pts.push({ x, y });
    if (i > 0) {
      const dx = x - pts[i - 1].x;
      const dy = y - pts[i - 1].y;
      cumLen.push(cumLen[i - 1] + Math.hypot(dx, dy));
    }
  }

  const totalLen = cumLen[samples];
  const result: { left: number; top: number; rot: number }[] = [];

  for (let k = 0; k < count; k++) {
    const targetDist = (k / count) * totalLen;
    let idx = 0;
    while (idx < samples && cumLen[idx] < targetDist) idx++;
    const p = pts[idx];
    result.push({
      left: 50 + p.x * 2.68,
      top: 52 + p.y * 2.48,
      rot: ((k % 5) - 2) * 3.5,
    });
  }
  return result;
}

export function HeroSection({ onOpenLightbox, onJumpToVinyl }: HeroSectionProps) {
  const since2025 = useClockDelta('2025-03-24T00:00:00');
  const to2027 = useClockDelta('2027-03-24T00:00:00');

  const fullGallery: LightboxItem[] = useMemo(
    () => HER_IMGS.map((p) => ({ type: 'img', src: p.src })),
    []
  );

  // Split ALL 33 real photos into outer heart (22) + inner subtle heart ring (11)
  // so every single photo is clearly visible on a phone screen with zero muddy overlap!
  const outerPhotos = HER_IMGS.slice(0, 22);
  const innerPhotos = HER_IMGS.slice(22, 33);

  const outerPoints = useMemo(() => buildUniformHeartPoints(outerPhotos.length), [outerPhotos.length]);
  const innerPoints = useMemo(
    () =>
      buildUniformHeartPoints(innerPhotos.length).map((pt) => ({
        left: 50 + (pt.left - 50) * 0.66,
        top: 52 + (pt.top - 52) * 0.66,
        rot: pt.rot,
      })),
    [innerPhotos.length]
  );

  return (
    <section
      id="hero"
      className="paper relative pt-20 pb-12 px-4 overflow-hidden"
    >
      {/* Lush 3D burgundy roses hero backdrop */}
      <div className="absolute inset-0 pointer-events-none hidden">
        <img
          src={GENERATED_ART.burgundyRosesBg}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-52"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#120508]/88 via-[#19060C]/65 to-[#120508]" />
        <div className="absolute inset-0 film-grain opacity-50" />
      </div>

      {/* Subtle swaying corner rose vines */}
      <GardenVines opacityClass="opacity-55" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="text-xs text-[#E7CEA0] font-medium mb-3">
          أول يوم في السنة الجديدة <span aria-hidden="true">·</span> ١ / ١ / ٢٠٢٧
        </p>

        <h1 className="font-serif-ar font-bold text-[#F3EADE] text-balance leading-[1.22] text-[2.25rem] px-1">
          {SITE_CONFIG.headline}
        </h1>

        <p className="text-sm text-[#DFCFC7] leading-relaxed mt-3 max-w-[360px]">
          {SITE_CONFIG.tagline} — كل سنة وإنتي أحلى ما في أيامي، وأمنيتي الوحيدة في الـ ١٧ وسنة ٢٠٢٧ إني أخطبك يوم <span className="text-[#E7CEA0] font-semibold">٢٧ / ٧ / ٢٠٢٧</span>.
        </p>

        {/* FULL 33-PHOTO HEART CONSTELLATION around Jenny's cutout portrait */}
        <div className="relative w-full max-w-[392px] aspect-square mx-auto my-6 select-none heart-live">
          {/* Warm burgundy/gold halo behind portrait */}
          <div className="absolute inset-[18%] rounded-full bg-radial from-[#7A1830]/45 via-[#CFA96E]/10 to-transparent blur-2xl pointer-events-none" />

          {/* Center transparent cutout */}
          <button
            type="button"
            onClick={() => onOpenLightbox([{ type: 'img', src: '/assets/img/jenny-cutout.png' }], 0)}
            aria-label="صورة جني الرئيسية"
            className="absolute left-1/2 top-[57%] -translate-x-1/2 -translate-y-1/2 h-[64%] z-20 active:scale-95 transition-transform cursor-pointer"
          >
            <img src="/assets/img/jenny-cutout.png" alt="جني" className="cutout-float h-full w-auto max-w-none" />
          </button>

          {/* Inner heart layer (11 real photos) */}
          {innerPhotos.map((photo, idx) => {
            const pt = innerPoints[idx];
            const globalIdx = 22 + idx;
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => onOpenLightbox(fullGallery, globalIdx)}
                aria-label={`صورة جني ${globalIdx + 1}`}
                style={{
                  left: `${pt.left}%`,
                  top: `${pt.top}%`,
                  transform: `translate(-50%, -50%) rotate(${pt.rot}deg)`,
                  animationDelay: `${idx * 70}ms`,
                }}
                className="heart-pop absolute w-[10.5%] aspect-[3/4] rounded-md overflow-hidden border border-[#E7CEA0]/40 bg-[#1F080F] shadow-[0_8px_18px_rgba(0,0,0,0.68)] z-10 hover:z-30 hover:scale-150 transition-transform duration-200 cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </button>
            );
          })}

          {/* Outer heart perimeter (22 real photos) */}
          {outerPhotos.map((photo, idx) => {
            const pt = outerPoints[idx];
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => onOpenLightbox(fullGallery, idx)}
                aria-label={`صورة جني ${idx + 1}`}
                style={{
                  left: `${pt.left}%`,
                  top: `${pt.top}%`,
                  transform: `translate(-50%, -50%) rotate(${pt.rot}deg)`,
                  animationDelay: `${idx * 70}ms`,
                }}
                className="heart-pop absolute w-[11.2%] aspect-[3/4] rounded-md overflow-hidden border border-[#CFA96E]/45 bg-[#1F080F] shadow-[0_10px_22px_rgba(0,0,0,0.72)] z-10 hover:z-30 hover:scale-150 transition-transform duration-200 cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-[#CFA96E] mb-4">
          القلب ده فيه كل صورك الـ {toArabicDigits(HER_IMGS.length)}.. دوسي على أي صورة تكبر
        </p>

        {/* Verse */}
        <div className="font-serif-ar text-base text-[#D7C5BC] space-y-1 mb-6 leading-relaxed">
          {SITE_CONFIG.verses.hero.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        <button
          type="button"
          onClick={onJumpToVinyl}
          className="w-full max-w-[280px] min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#7A1830] text-[#F3EADE] text-sm font-medium border border-[#CFA96E]/30 shadow-[0_12px_32px_rgba(122,24,48,0.5)] active:scale-[0.98] transition-transform cursor-pointer"
        >
          <Disc3 className="w-4 h-4 text-[#E7CEA0]" />
          <span>اسمعي أسطوانتنا الكلاسيكية</span>
        </button>

        {/* Dual First-Glance Live Counters: 24/03/2025 & 24/03/2027 */}
        <div className="w-full mt-9 pt-6 border-t border-[#CFA96E]/18 space-y-3.5 text-right">
          <div className="rounded-2xl bg-[#1D080E]/82 border border-[#CFA96E]/20 p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-[#E7CEA0]">من ساعة أول نظرة</span>
              <span className="font-mono text-[11px] text-[#BCA7A0] tabular-nums">24 / 03 / 2025</span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div>
                <p className="font-mono text-xl font-medium text-[#F3EADE] tabular-nums">
                  {toArabicDigits(since2025.days)}
                </p>
                <p className="text-[10px] text-[#BCA7A0]">يوم</p>
              </div>
              <div>
                <p className="font-mono text-xl font-medium text-[#F3EADE] tabular-nums">
                  {toArabicDigits(String(since2025.hours).padStart(2, '0'))}
                </p>
                <p className="text-[10px] text-[#BCA7A0]">ساعة</p>
              </div>
              <div>
                <p className="font-mono text-xl font-medium text-[#F3EADE] tabular-nums">
                  {toArabicDigits(String(since2025.minutes).padStart(2, '0'))}
                </p>
                <p className="text-[10px] text-[#BCA7A0]">دقيقة</p>
              </div>
              <div>
                <p className="font-mono text-xl font-medium text-[#E7CEA0] tabular-nums">
                  {toArabicDigits(String(since2025.seconds).padStart(2, '0'))}
                </p>
                <p className="text-[10px] text-[#BCA7A0]">ثانية</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#1D080E]/82 border border-[#CFA96E]/20 p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-[#E7CEA0]">
                {to2027.isPast ? 'منذ ذكرى أول نظرة ٢٠٢٧' : 'باقي على ذكرى أول نظرة ٢٠٢٧'}
              </span>
              <span className="font-mono text-[11px] text-[#BCA7A0] tabular-nums">24 / 03 / 2027</span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div>
                <p className="font-mono text-xl font-medium text-[#F3EADE] tabular-nums">
                  {toArabicDigits(to2027.days)}
                </p>
                <p className="text-[10px] text-[#BCA7A0]">يوم</p>
              </div>
              <div>
                <p className="font-mono text-xl font-medium text-[#F3EADE] tabular-nums">
                  {toArabicDigits(String(to2027.hours).padStart(2, '0'))}
                </p>
                <p className="text-[10px] text-[#BCA7A0]">ساعة</p>
              </div>
              <div>
                <p className="font-mono text-xl font-medium text-[#F3EADE] tabular-nums">
                  {toArabicDigits(String(to2027.minutes).padStart(2, '0'))}
                </p>
                <p className="text-[10px] text-[#BCA7A0]">دقيقة</p>
              </div>
              <div>
                <p className="font-mono text-xl font-medium text-[#E7CEA0] tabular-nums">
                  {toArabicDigits(String(to2027.seconds).padStart(2, '0'))}
                </p>
                <p className="text-[10px] text-[#BCA7A0]">ثانية</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
