import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LETTER_PARAGRAPHS } from '../data/letter';
import { SIGNATURE_PATHS, SIGNATURE_TRANSFORM, SIGNATURE_VIEWBOX } from '../data/signature';

/**
 * ورق بردي مجسّم: الرسالة مكتوبة على ورقة بردية بتتكسر مع الصفحة،
 * وفي آخرها توقيع كريم بخط الإيد قبل سؤال «هتكمّلي معايا؟».
 */
export function PapyrusLetter() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const node = stageRef.current;
    // شبكة أمان: تظهر الورقة في كل الأحوال حتى لو مفيش IntersectionObserver
    const fallback = window.setTimeout(() => setVisible(true), 2000);
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return () => window.clearTimeout(fallback);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(node);
    return () => {
      window.clearTimeout(fallback);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const check = () => {
      setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 6);
    };
    check();
    el.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      el.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  const nudge = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ top: Math.round(el.clientHeight * 0.82), behavior: 'smooth' });
  };

  return (
    <div
      ref={stageRef}
      className={`papyrus-stage${visible ? ' is-visible' : ''}${atEnd ? ' is-at-end' : ''}`}
    >
      <div className="papyrus-3d">
        <div className="papyrus-rod papyrus-rod-top" aria-hidden="true" />

        <div className="papyrus-sheet">
          <div
            ref={scrollRef}
            className="papyrus-inner"
            role="region"
            aria-label="رسالة كريم لجنجونتي"
            tabIndex={0}
          >
            {LETTER_PARAGRAPHS.map((paragraph, i) => (
              <p key={i} className="papyrus-p">
                {paragraph}
              </p>
            ))}

            <div className="papyrus-sign">
              <svg
                className="papyrus-sign-ink"
                viewBox={SIGNATURE_VIEWBOX}
                role="img"
                aria-label="توقيع كريم"
              >
                <defs>
                  <linearGradient id="papyrus-ink" x1="0.05" y1="0.95" x2="0.85" y2="0.05">
                    <stop offset="0" stopColor="#57101F" />
                    <stop offset="0.5" stopColor="#7E1B32" />
                    <stop offset="1" stopColor="#A9743A" />
                  </linearGradient>
                </defs>
                <g
                  transform={SIGNATURE_TRANSFORM}
                  fill="url(#papyrus-ink)"
                  stroke="url(#papyrus-ink)"
                  strokeWidth="6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  {SIGNATURE_PATHS.map((d, i) => (
                    <path key={i} d={d} />
                  ))}
                </g>
              </svg>
            </div>
          </div>

          <div className="papyrus-fade" aria-hidden="true" />
        </div>

        <div className="papyrus-rod papyrus-rod-bottom" aria-hidden="true" />

        <button
          type="button"
          onClick={nudge}
          className="papyrus-cue"
          aria-label="اقرأي باقي الرسالة"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
