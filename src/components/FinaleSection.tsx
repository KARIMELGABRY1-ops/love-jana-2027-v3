import React from 'react';
import { Heart } from 'lucide-react';
import { GENERATED_ART, SITE_CONFIG, waUrl } from '../data/loveData';
import { PapyrusLetter } from './PapyrusLetter';

interface FinaleSectionProps {
  onBurst: (x: number, y: number, count?: number) => void;
}

export function FinaleSection({ onBurst }: FinaleSectionProps) {
  const handleYes = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 46);
  };

  return (
    <footer className="relative pt-16 pb-28 px-5 border-t border-[#CFA96E]/18 bg-[#0E0306] overflow-hidden text-center">
      <img
        src={GENERATED_ART.burgundyRoseCorner}
        alt=""
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 w-64 h-64 object-cover rounded-full opacity-22 mix-blend-lighten"
      />

      <div className="relative z-10 space-y-6">
        <div className="font-serif-ar text-base text-[#D6C4BC] space-y-1 leading-relaxed">
          {SITE_CONFIG.verses.end.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {/* رسالة كريم على ورق البردي + توقيعه — آخر حاجة قبل السؤال */}
        <PapyrusLetter />

        <h2 className="font-serif-ar text-3xl font-bold text-[#F3EADE] text-balance leading-snug">
          هتكمّلي معايا ٢٠٢٧ والعمر كله يا جنجونتي؟
        </h2>

        <p className="text-xs text-[#CEBCB4]">
          ميعادنا الجاي بإذن الله <span className="text-[#E7CEA0] font-semibold">٢٧ / ٧ / ٢٠٢٧</span>
        </p>

        <a
          href={waUrl(SITE_CONFIG.yesMessage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleYes}
          className="w-full max-w-[260px] min-h-[52px] mx-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#7A1830] border border-[#CFA96E]/40 text-[#F3EADE] text-base font-medium shadow-[0_14px_40px_rgba(122,24,48,0.58)] active:scale-95 transition-transform"
        >
          <Heart className="w-5 h-5 fill-current text-[#E7CEA0]" />
          <span>موافقة</span>
        </a>

        <div className="pt-8 border-t border-[#CFA96E]/12 flex flex-col items-center gap-2 text-[11px] text-[#BCA7A0]">
          <p className="font-serif-ar text-base text-[#E7CEA0] flex items-center gap-2">
            <span>{SITE_CONFIG.hisName}</span>
            <Heart className="w-4 h-4 fill-[#96223E] text-[#96223E] heart-beat" />
            <span>{SITE_CONFIG.herName}</span>
          </p>
          <p className="tabular-nums">١ / ١ / ٢٠٢٧ · ٢٧ / ٧ / ٢٠٢٧</p>
          <p className="big-love-stroke text-[2rem] leading-snug pt-2 select-none">
            {SITE_CONFIG.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
