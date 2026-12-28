import { useState } from 'react';
import { Heart, Play } from 'lucide-react';
import {
  HER_IMGS,
  HER_VIDS,
  HIS_IMGS,
  HIS_VIDS,
  SITE_CONFIG,
  US_IMGS,
  US_VIDS,
  formatDuration,
  toArabicDigits,
} from '../data/loveData';
import type { LightboxItem } from './Lightbox';

interface MemoriesSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

type GalleryTab = 'photos' | 'videos' | 'us' | 'him';

interface ClotheslineVideo {
  src: string;
  poster: string;
  dur: number;
}

function chunkItems<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

interface ClotheslineRowProps {
  videos: ClotheslineVideo[];
  startIndex: number;
  allLightboxItems: LightboxItem[];
  variant: 'cream' | 'burgundy';
  labelPrefix: string;
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

function ClotheslineRow({
  videos,
  startIndex,
  allLightboxItems,
  variant,
  labelPrefix,
  onOpenLightbox,
}: ClotheslineRowProps) {
  const isBurgundy = variant === 'burgundy';

  return (
    <div className="relative pt-2 pb-1">
      {/* Swipeable hanging rope clothesline */}
      <div className="overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-6 pt-5">
        <div className="relative flex gap-5 w-max min-w-full px-1">
          {/* Curved champagne clothesline rope spanning full row width */}
          <svg
            viewBox="0 0 100 20"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-0 w-full h-7 z-0"
          >
            <path
              d="M0,4 Q50,18 100,4"
              fill="none"
              stroke={isBurgundy ? 'rgba(231,206,160,0.52)' : 'rgba(207,169,110,0.58)'}
              strokeWidth="0.9"
            />
          </svg>

          {videos.map((vid, localIdx) => {
            const globalIdx = startIndex + localIdx;
            const swayDur = `${4.7 + (localIdx % 4) * 0.65}s`;
            const swayDelay = `${-(localIdx * 0.8)}s`;
            return (
              <div
                key={vid.src}
                className="relative shrink-0 w-[142px] pt-3 snap-center polaroid-swing"
                style={{ '--sw': swayDur, '--dl': swayDelay } as React.CSSProperties}
              >
                {/* Clothespin gripping rope */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-[8px] left-1/2 -translate-x-1/2 w-[13px] h-[28px] rounded-[3px] z-20 ${
                    isBurgundy ? 'clothespin-brass' : 'clothespin-burgundy'
                  }`}
                />

                {/* Polaroid frame */}
                <button
                  type="button"
                  onClick={() => onOpenLightbox(allLightboxItems, globalIdx)}
                  className={`relative block w-full p-2 pb-7 rounded-[4px] shadow-[0_18px_28px_-10px_rgba(0,0,0,0.78)] active:scale-95 transition-transform cursor-pointer text-right ${
                    isBurgundy
                      ? 'bg-[#4C1020] text-[#F3EADE] outline outline-1 outline-[#E7CEA0]/35 -outline-offset-4'
                      : 'bg-[#F3EADE] text-[#2B0C14]'
                  }`}
                >
                  <div className="relative aspect-[9/14] w-full overflow-hidden rounded-[2px] bg-[#16060B]">
                    <img
                      src={vid.poster}
                      alt={`${labelPrefix} ${globalIdx + 1}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center border ${
                          isBurgundy
                            ? 'bg-[#120508]/78 border-[#E7CEA0]/65 text-[#F3EADE]'
                            : 'bg-[#6E162C]/88 border-[#F3EADE]/70 text-[#F3EADE]'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </span>
                    </span>
                    <span className="absolute bottom-1.5 left-1.5 font-mono text-[9px] text-[#F3EADE]/95 bg-black/45 px-1.5 py-0.5 rounded tabular-nums">
                      {formatDuration(vid.dur)}
                    </span>
                  </div>

                  <span
                    className={`absolute bottom-2 left-2.5 text-[10px] font-serif-ar font-bold ${
                      isBurgundy ? 'text-[#E7CEA0]' : 'text-[#5A1426]'
                    }`}
                  >
                    {labelPrefix} {toArabicDigits(globalIdx + 1)}
                  </span>

                  <Heart
                    className={`absolute bottom-2 right-2.5 w-3.5 h-3.5 fill-current ${
                      isBurgundy ? 'text-[#E7CEA0]' : 'text-[#7A1830]'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function MemoriesSection({ onOpenLightbox }: MemoriesSectionProps) {
  const [tab, setTab] = useState<GalleryTab>('photos');
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [showAllVideos, setShowAllVideos] = useState(false);

  const visiblePhotos = showAllPhotos ? HER_IMGS : HER_IMGS.slice(0, 10);
  const visibleVideoRows = chunkItems(showAllVideos ? HER_VIDS : HER_VIDS.slice(0, 16), 8);

  const photoItems: LightboxItem[] = HER_IMGS.map((m) => ({ type: 'img', src: m.src }));
  const videoItems: LightboxItem[] = HER_VIDS.map((v) => ({
    type: 'vid',
    src: v.src,
    poster: v.poster,
  }));
  const usItems: LightboxItem[] = [
    ...US_IMGS.map((m) => ({ type: 'img' as const, src: m.src })),
    ...US_VIDS.map((v) => ({ type: 'vid' as const, src: v.src, poster: v.poster })),
  ];
  const himPhotoItems: LightboxItem[] = HIS_IMGS.map((m) => ({ type: 'img', src: m.src }));
  const himVideoItems: LightboxItem[] = HIS_VIDS.map((v) => ({
    type: 'vid',
    src: v.src,
    poster: v.poster,
  }));

  return (
    <section
      id="memories"
      className="paper py-16 px-4 border-t border-[#CFA96E]/15 bg-[#120508] overflow-hidden"
    >
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <p className="text-xs text-[#E7CEA0] font-medium">أرشيفنا الكامل</p>
          <h2 className="font-serif-ar text-3xl font-bold text-[#F3EADE]">
            ذكرياتنا كلها
          </h2>
          <p className="font-serif-ar text-sm text-[#D6C4BC]">
            {tab === 'us' ? SITE_CONFIG.verses.us[0] : SITE_CONFIG.verses.videos[0]}
          </p>
        </div>

        {/* Thumb-friendly 4-way segmented tabs */}
        <div
          role="tablist"
          aria-label="أقسام الذكريات"
          className="grid grid-cols-4 gap-1 p-1 bg-[#1D080E] rounded-xl border border-[#CFA96E]/20"
        >
          {[
            { id: 'photos' as const, label: 'صورك' },
            { id: 'videos' as const, label: 'فيديوهات' },
            { id: 'us' as const, label: 'إحنا' },
            { id: 'him' as const, label: 'كيمي' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`min-h-[40px] px-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                tab === item.id
                  ? 'bg-[#7A1830] text-[#F3EADE]'
                  : 'text-[#CBB7AF]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'photos' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              {visiblePhotos.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => onOpenLightbox(photoItems, i)}
                  className="aspect-[3/4] rounded-xl overflow-hidden bg-[#1D080E] border border-[#CFA96E]/18 active:scale-[0.98] transition-transform cursor-pointer"
                >
                  <img
                    src={img.src}
                    alt={`جني ${i + 1}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
            {HER_IMGS.length > 10 && (
              <button
                type="button"
                onClick={() => setShowAllPhotos((v) => !v)}
                className="w-full min-h-[44px] rounded-full border border-[#CFA96E]/35 text-[#E7CEA0] text-xs font-medium cursor-pointer"
              >
                {showAllPhotos
                  ? 'عرض صور أقل'
                  : `عرض كل الصور (${toArabicDigits(HER_IMGS.length)})`}
              </button>
            )}
          </div>
        )}

        {tab === 'videos' && (
          <div className="space-y-3">
            <p className="text-center text-[11px] text-[#CFA96E]">
              غسيل الذكريات.. اسحبي الحبل يمين وشمال ودوسي على أي بولارويد
            </p>

            <div className="space-y-2">
              {visibleVideoRows.map((row, rowIdx) => (
                <ClotheslineRow
                  key={`jenny-row-${rowIdx}`}
                  videos={row}
                  startIndex={rowIdx * 8}
                  allLightboxItems={videoItems}
                  variant="cream"
                  labelPrefix="فيديو"
                  onOpenLightbox={onOpenLightbox}
                />
              ))}
            </div>

            {HER_VIDS.length > 16 && (
              <button
                type="button"
                onClick={() => setShowAllVideos((v) => !v)}
                className="w-full min-h-[44px] rounded-full border border-[#CFA96E]/35 text-[#E7CEA0] text-xs font-medium cursor-pointer"
              >
                {showAllVideos
                  ? 'عرض أول حبلين فقط'
                  : `افردي كل الفيديوهات على الحبال (${toArabicDigits(HER_VIDS.length)})`}
              </button>
            )}
          </div>
        )}

        {tab === 'us' && (
          <div className="space-y-4">
            <p className="text-center text-[11px] text-[#CFA96E]">
              كل لحظة جمعتنا جوه قلب واحد
            </p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-5 px-1">
              {usItems.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => onOpenLightbox(usItems, i)}
                  className="heart-frame-shadow group relative aspect-[32/29] w-full active:scale-95 transition-transform cursor-pointer"
                >
                  <div className="heart-mask w-full h-full bg-[#2A0B14] relative overflow-hidden">
                    <img
                      src={item.type === 'vid' ? item.poster : item.src}
                      alt={`إحنا ${i + 1}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120508]/60 via-transparent to-transparent" />
                    {item.type === 'vid' && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full bg-[#7A1830]/92 border border-[#E7CEA0]/65 text-[#F3EADE] flex items-center justify-center">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </span>
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === 'him' && (
          <div className="space-y-7">
            {/* Tilted vintage burgundy polaroids for Kimi's photos */}
            <div className="grid grid-cols-3 gap-3 px-1 pt-1">
              {HIS_IMGS.map((img, i) => {
                const rot = i === 0 ? '-rotate-3' : i === 1 ? 'rotate-2 -translate-y-1' : '-rotate-2';
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => onOpenLightbox(himPhotoItems, i)}
                    className={`relative p-1.5 pb-5 rounded-[4px] bg-[#4C1020] outline outline-1 outline-[#E7CEA0]/35 -outline-offset-3 shadow-[0_14px_24px_-8px_rgba(0,0,0,0.75)] active:scale-95 transition-transform cursor-pointer ${rot}`}
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#16060B]">
                      <img
                        src={img.src}
                        alt={`كيمي ${i + 1}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <Heart className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 fill-current text-[#E7CEA0]" />
                  </button>
                );
              })}
            </div>

            {/* Burgundy polaroids with antique brass clothespins for Kimi's videos */}
            <div className="space-y-1">
              <p className="text-center text-[11px] text-[#E7CEA0]">
                حبل كيمي البرجندي بمشابك نحاس
              </p>
              <ClotheslineRow
                videos={HIS_VIDS}
                startIndex={0}
                allLightboxItems={himVideoItems}
                variant="burgundy"
                labelPrefix="كيمي"
                onOpenLightbox={onOpenLightbox}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
