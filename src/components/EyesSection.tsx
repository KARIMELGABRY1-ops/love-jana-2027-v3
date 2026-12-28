import { EYES_IMGS, SITE_CONFIG } from '../data/loveData';
import type { LightboxItem } from './Lightbox';

interface EyesSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

export function EyesSection({ onOpenLightbox }: EyesSectionProps) {
  const galleryItems: LightboxItem[] = EYES_IMGS.map((img) => ({ type: 'img', src: img.src }));

  // Seamless gap-free math: repeat all 7 photos 4x per half-cycle (28 per row total)
  // so translating by -50% always wraps cleanly with ZERO empty space on any screen!
  const rowA = [...EYES_IMGS, ...EYES_IMGS, ...EYES_IMGS, ...EYES_IMGS];
  const reversed = [...EYES_IMGS].reverse();
  const rowB = [...reversed, ...reversed, ...reversed, ...reversed];

  return (
    <section
      id="eyes"
      className="py-16 border-t border-[#CFA96E]/15 bg-[#15060B] overflow-hidden"
    >
      <div className="px-4 text-center space-y-2 mb-8">
        <p className="text-xs text-[#E7CEA0] font-medium">
          أكتر حاجة بحبها فيكي
        </p>
        <h2 className="font-serif-ar text-3xl font-bold text-[#F3EADE]">
          عيونك
        </h2>
        <div className="font-serif-ar text-sm text-[#D6C4BC] space-y-0.5 pt-1 leading-relaxed">
          {SITE_CONFIG.verses.eyes.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>

      {/* Gap-free dual opposite-scrolling ribbons with arched cathedral frames */}
      <div className="eyes-ribbon-wrap relative space-y-5 overflow-hidden py-4" dir="ltr">
        {/* Soft burgundy side vignettes */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-9 bg-gradient-to-r from-[#15060B] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-9 bg-gradient-to-l from-[#15060B] to-transparent z-10" />

        {/* Row 1: gliding left continuously */}
        <div className="eyes-track-left gap-4 pr-4 items-center">
          {rowA.map((img, i) => {
            const origIdx = i % EYES_IMGS.length;
            const isOdd = i % 2 === 1;
            return (
              <button
                key={`rowA-${i}`}
                type="button"
                onClick={() => onOpenLightbox(galleryItems, origIdx)}
                aria-label={`عيونك ${origIdx + 1}`}
                style={{
                  transform: isOdd
                    ? 'translateY(8px) rotate(-1.6deg)'
                    : 'translateY(-4px) rotate(1.6deg)',
                }}
                className="relative w-[132px] aspect-[3/4] shrink-0 rounded-t-[999px] rounded-b-[18px] p-[3px] bg-gradient-to-b from-[#F3EADE] via-[#E7CEA0] to-[#CFA96E]/80 shadow-[0_18px_30px_-10px_rgba(0,0,0,0.78)] active:scale-95 transition-transform cursor-pointer"
              >
                <span className="block w-full h-full rounded-t-[999px] rounded-b-[15px] overflow-hidden bg-[#220911] ring-1 ring-[#6E162C]/50">
                  <img
                    src={img.src}
                    alt="عيون جني"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Row 2: gliding right continuously (opposite direction) */}
        <div className="eyes-track-right gap-4 pr-4 items-center">
          {rowB.map((img, i) => {
            const origIdx = EYES_IMGS.findIndex((x) => x.src === img.src);
            const isOdd = i % 2 === 1;
            return (
              <button
                key={`rowB-${i}`}
                type="button"
                onClick={() => onOpenLightbox(galleryItems, Math.max(0, origIdx))}
                aria-label={`عيونك ${origIdx + 1}`}
                style={{
                  transform: isOdd
                    ? 'translateY(-5px) rotate(1.5deg)'
                    : 'translateY(7px) rotate(-1.5deg)',
                }}
                className="relative w-[132px] aspect-[3/4] shrink-0 rounded-t-[999px] rounded-b-[18px] p-[3px] bg-gradient-to-b from-[#E7CEA0] via-[#CFA96E] to-[#8C6635]/80 shadow-[0_18px_30px_-10px_rgba(0,0,0,0.78)] active:scale-95 transition-transform cursor-pointer"
              >
                <span className="block w-full h-full rounded-t-[999px] rounded-b-[15px] overflow-hidden bg-[#220911] ring-1 ring-[#6E162C]/55">
                  <img
                    src={img.src}
                    alt="عيون جني"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-center text-[11px] text-[#BCA7A0] mt-5 px-4">
        إطارات مقوّسة وصفّين متواصلين من غير أي فراغ.. المسـي أي صورة للتكبير
      </p>
    </section>
  );
}
