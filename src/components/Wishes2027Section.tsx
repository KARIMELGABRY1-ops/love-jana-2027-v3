import { useEffect, useState } from 'react';
import { Check, Heart } from 'lucide-react';
import { GENERATED_ART, SITE_CONFIG, WISHES_2027, toArabicDigits } from '../data/loveData';
import { BrideGroom3D } from './BrideGroom3D';

function useCountdown(targetIso: string) {
  const calc = () => {
    const target = new Date(targetIso).getTime();
    const now = Date.now();
    const diff = target - now;
    const isPast = diff <= 0;
    const abs = Math.abs(diff);
    return {
      days: Math.floor(abs / 86400000),
      hours: Math.floor((abs % 86400000) / 3600000),
      minutes: Math.floor((abs % 3600000) / 60000),
      seconds: Math.floor((abs % 60000) / 1000),
      isPast,
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = window.setInterval(() => setTime(calc()), 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);
  return time;
}

const STORAGE_KEY = 'kimi_jenny_wishes_2027';

export function Wishes2027Section() {
  const engagementCountdown = useCountdown(SITE_CONFIG.engagementDate);
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const toggleWish = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <section
      id="wishes"
      className="paper relative py-16 px-4 border-t border-[#CFA96E]/15 bg-[#15060B] overflow-hidden"
    >
      {/* Subtle 3D burgundy rose ornament peeking in corner */}
      <img
        src={GENERATED_ART.burgundyRoseCorner}
        alt=""
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute -top-12 -left-14 w-44 h-44 object-cover rounded-full opacity-22 mix-blend-lighten"
      />

      <div className="relative z-10 space-y-7">
        {/* Heading */}
        <div className="text-center space-y-2.5">
          <p className="text-xs text-[#E7CEA0] font-medium">
            أمنيتي الوحيدة في الـ ١٧ وسنة ٢٠٢٧
          </p>
          <h2 className="font-serif-ar text-3xl font-bold text-[#F3EADE] leading-snug text-balance">
            اللحظة اللي بحلم بيها · ٢٧ / ٧ / ٢٠٢٧
          </h2>
          <p className="text-sm text-[#D6C4BC] leading-relaxed">
            مجسم ٣D للعريس وهو بيلبّس عروسته الدبلة.. لفي المجسم بإيدك أو قربّي على الدبلة، ودي أكتر حاجة هسعى أحققها في ٢٠٢٧.
          </p>
        </div>

        {/* Interactive 3D Sculptural Bride & Groom Ring-Exchange Scene */}
        <div className="keep-dark"><BrideGroom3D /></div>

        {/* Live Countdown to 27/7/2027 */}
        <div className="rounded-2xl bg-[#1E080F] border border-[#CFA96E]/25 p-5 text-center">
          <p className="text-xs text-[#E7CEA0] mb-3.5">
            {engagementCountdown.isPast
              ? 'مرّ على يوم خطوبتنا (٢٧ / ٧ / ٢٠٢٧)'
              : 'العد التنازلي ليوم خطوبتنا · ٢٧ يوليو ٢٠٢٧'}
          </p>
          <div className="grid grid-cols-4 gap-2">
            <div>
              <p className="font-mono text-2xl font-medium text-[#E7CEA0] tabular-nums">
                {toArabicDigits(engagementCountdown.days)}
              </p>
              <p className="text-[10px] text-[#BCA7A0] mt-0.5">يوم</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-[#F3EADE] tabular-nums">
                {toArabicDigits(String(engagementCountdown.hours).padStart(2, '0'))}
              </p>
              <p className="text-[10px] text-[#BCA7A0] mt-0.5">ساعة</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-[#F3EADE] tabular-nums">
                {toArabicDigits(String(engagementCountdown.minutes).padStart(2, '0'))}
              </p>
              <p className="text-[10px] text-[#BCA7A0] mt-0.5">دقيقة</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-[#F3EADE] tabular-nums">
                {toArabicDigits(String(engagementCountdown.seconds).padStart(2, '0'))}
              </p>
              <p className="text-[10px] text-[#BCA7A0] mt-0.5">ثانية</p>
            </div>
          </div>
        </div>

        {/* 2027 Vows & Promises List */}
        <div className="space-y-3 pt-2">
          <h3 className="font-serif-ar text-2xl font-bold text-[#F3EADE] text-right">
            حاجات هحاول أحققها عشانك في ٢٠٢٧
          </h3>
          <div className="divide-y divide-[#CFA96E]/14 border-y border-[#CFA96E]/14">
            {WISHES_2027.map((wish, idx) => {
              const isDone = checkedIds.includes(wish.id);
              return (
                <button
                  key={wish.id}
                  type="button"
                  onClick={() => toggleWish(wish.id)}
                  className="w-full py-4 flex items-start gap-3.5 text-right active:bg-[#240B13]/60 transition-colors cursor-pointer"
                >
                  <span
                    className={`mt-1 w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isDone
                        ? 'bg-[#7A1830] border-[#7A1830] text-[#F3EADE]'
                        : wish.featured
                          ? 'border-[#E7CEA0] text-[#E7CEA0]'
                          : 'border-[#CFA96E]/35 text-transparent'
                    }`}
                  >
                    {isDone ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : wish.featured ? (
                      <Heart className="w-3 h-3 fill-current" />
                    ) : null}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <p
                        className={`font-serif-ar text-lg font-bold ${
                          wish.featured ? 'text-[#E7CEA0]' : 'text-[#F3EADE]'
                        } ${isDone ? 'line-through opacity-70' : ''}`}
                      >
                        {toArabicDigits(idx + 1)}. {wish.title}
                      </p>
                      <span className="text-[10px] text-[#BCA7A0] whitespace-nowrap shrink-0">
                        {wish.dateHint}
                      </span>
                    </div>
                    <p className="text-xs text-[#CEBCB4] mt-1 leading-relaxed">
                      {wish.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
