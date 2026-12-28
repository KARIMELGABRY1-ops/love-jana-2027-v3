import { SITE_CONFIG, TIMELINE_EVENTS, toArabicDigits } from '../data/loveData';

function getDaysDeltaLabel(dateStr: string): string {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  const diffDays = Math.round((target.getTime() - now.getTime()) / 86400000);
  if (diffDays === 0) return 'اليوم';
  if (diffDays > 0) return `باقي ${toArabicDigits(diffDays)} يوم`;
  return `منذ ${toArabicDigits(Math.abs(diffDays))} يوم`;
}

function getNextBirthdayInfo(dateStr: string) {
  const [, monthStr, dayStr] = dateStr.split('-');
  const birthYear = Number(dateStr.slice(0, 4));
  const m = Number(monthStr) - 1;
  const d = Number(dayStr);

  const now = new Date();
  now.setHours(0, 0, 0, 0);
  let next = new Date(now.getFullYear(), m, d);
  if (next.getTime() < now.getTime()) {
    next = new Date(now.getFullYear() + 1, m, d);
  }
  const daysLeft = Math.round((next.getTime() - now.getTime()) / 86400000);
  const ageTurning = next.getFullYear() - birthYear;

  const monthsAr = [
    'يناير',
    'فبراير',
    'مارس',
    'أبريل',
    'مايو',
    'يونيو',
    'يوليو',
    'أغسطس',
    'سبتمبر',
    'أكتوبر',
    'نوفمبر',
    'ديسمبر',
  ];
  return {
    daysLeft,
    ageTurning,
    formatted: `${toArabicDigits(d)} ${monthsAr[m]} ${toArabicDigits(birthYear)}`,
  };
}

export function TimelineSection() {
  return (
    <section
      id="dates"
      className="paper py-16 px-4 border-t border-[#CFA96E]/15 bg-[#120508]"
    >
      {/* July 2027 save-the-date card */}
      <div className="keep-dark date-card" aria-label="الثلاثاء ٢٧ يوليو ٢٠٢٧">
        <p className="font-serif-ar text-2xl mb-3">يوليو ٢٠٢٧</p>
        <div className="grid grid-cols-7 gap-y-1.5 text-xs text-center">
          {['سبت', 'أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة'].map((d) => (
            <span key={d} className="text-[10px] text-[#E7CEA0]">{d}</span>
          ))}
          {Array.from({ length: 36 }, (_, i) => i - 4).map((d) => (
            <span key={d} className={d === 27 ? 'day-love' : ''}>{d > 0 ? d.toLocaleString('ar-EG') : ''}</span>
          ))}
        </div>
      </div>
      <div className="space-y-12">
        <div className="text-center space-y-2">
          <p className="text-xs text-[#E7CEA0] font-medium">سجل الأيام اللي في قلبي</p>
          <h2 className="font-serif-ar text-3xl font-bold text-[#F3EADE]">
            أيام عمري ما هنساها
          </h2>
          <p className="font-serif-ar text-sm text-[#D6C4BC]">
            {SITE_CONFIG.verses.dates[0]}
          </p>
        </div>

        <ol className="divide-y divide-[#CFA96E]/15 border-y border-[#CFA96E]/15">
          {TIMELINE_EVENTS.map((ev) => (
            <li
              key={ev.date}
              className={`py-4 px-2.5 space-y-1 text-right ${
                ev.highlight ? 'bg-[#220911]/85' : ''
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3
                  className={`font-serif-ar text-xl font-bold ${
                    ev.highlight ? 'text-[#E7CEA0]' : 'text-[#F3EADE]'
                  }`}
                >
                  {ev.title}
                </h3>
                <span className="text-[11px] text-[#CFA96E] font-medium whitespace-nowrap shrink-0 tabular-nums">
                  {getDaysDeltaLabel(ev.date)}
                </span>
              </div>
              <p className="text-xs text-[#CEBCB4] leading-relaxed">{ev.note}</p>
            </li>
          ))}
        </ol>

        <div className="space-y-4">
          <div className="text-center space-y-1">
            <h3 className="font-serif-ar text-2xl font-bold text-[#F3EADE]">ميلادنا</h3>
            <p className="text-xs text-[#BCA7A0]">اليوم اللي الدنيا اتغيرت فيه بسببنا</p>
          </div>

          <div className="space-y-3">
            {SITE_CONFIG.birthdays.map((b) => {
              const info = getNextBirthdayInfo(b.date);
              return (
                <div
                  key={b.who}
                  className="rounded-2xl bg-[#1D080E] border border-[#CFA96E]/20 p-4 text-right space-y-1.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-serif-ar text-2xl font-bold text-[#E7CEA0]">
                      {b.who}
                    </h4>
                    <span className="font-mono text-[11px] text-[#BCA7A0] tabular-nums">
                      {info.daysLeft === 0
                        ? 'كل سنة وإنت طيب'
                        : `باقي ${toArabicDigits(info.daysLeft)} يوم`}
                    </span>
                  </div>
                  <p className="text-sm text-[#F3EADE] font-medium">{info.formatted}</p>
                  <p className="text-xs text-[#BCA7A0]">
                    {b.note} · عيد ميلاد الـ {toArabicDigits(info.ageTurning)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
