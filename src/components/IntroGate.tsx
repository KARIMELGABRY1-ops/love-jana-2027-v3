import React, { useState } from 'react';
import { Heart, Send } from 'lucide-react';
import { GENERATED_ART, QUIZ_QUESTIONS, SITE_CONFIG, waUrl } from '../data/loveData';
import { GardenVines } from './GardenVines';

interface IntroGateProps {
  onStartMusic: () => void;
  onUnlock: () => void;
  onBurst: (x: number, y: number, count?: number) => void;
}

export function IntroGate({ onStartMusic, onUnlock, onBurst }: IntroGateProps) {
  const [stage, setStage] = useState<'doors' | 'opening' | 'quiz' | 'exiting'>('doors');
  const [qIndex, setQIndex] = useState(0);
  const [misses, setMisses] = useState(0);
  const [hint, setHint] = useState('');
  const [completedHearts, setCompletedHearts] = useState(0);
  const [fleeOffsets, setFleeOffsets] = useState<Record<number, { x: number; y: number }>>({});
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  const openDoors = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
    setStage('opening');
    onStartMusic();
    setTimeout(() => setStage('quiz'), 850);
  };

  const finishIntro = () => {
    setStage('exiting');
    setTimeout(() => onUnlock(), 500);
  };

  const handleSkipAll = () => {
    onStartMusic();
    finishIntro();
  };

  const handleFlee = (idx: number, qMisses: string[], lastHint: string) => {
    const nextMiss = misses + 1;
    setMisses(nextMiss);
    setHint(nextMiss >= 5 ? lastHint : qMisses[(nextMiss - 1) % qMisses.length]);
    const angle = Math.random() * Math.PI * 2;
    const x = Math.max(-75, Math.min(75, Math.cos(angle) * 68));
    const y = Math.max(-55, Math.min(55, Math.sin(angle) * 48));
    setFleeOffsets((prev) => ({ ...prev, [idx]: { x, y } }));
  };

  const handleCorrect = (e: React.MouseEvent<HTMLButtonElement>, goodHint: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
    setHint(goodHint);
    setCompletedHearts((c) => c + 1);
    setTimeout(() => {
      setQIndex((prev) => prev + 1);
      setMisses(0);
      setHint('');
      setFleeOffsets({});
    }, 800);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = msg.trim();
    if (!trimmed) {
      setHint('اكتبي أي حاجة من قلبك الأول');
      return;
    }
    setCompletedHearts(3);
    setSent(true);
    setHint('');
    const a = document.createElement('a');
    a.href = waUrl(trimmed);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#120508] transition-opacity duration-500 ${
        stage === 'exiting' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="بوابة هدية ٢٠٢٧"
    >
      {/* Lush 3D burgundy roses gate background */}
      <div className="absolute inset-0">
        <img
          src={GENERATED_ART.burgundyRosesBg}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-58"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120508] via-[#1B060D]/72 to-[#120508]/85" />
      </div>

      {/* Swaying corner botanical rose vines */}
      <GardenVines opacityClass="opacity-65" zClass="z-[25]" />

      {/* Envelope flaps that open away from the wax seal */}
      {(['top', 'left', 'right', 'bottom'] as const).map((side) => (
        <div key={side} aria-hidden="true" className={`flap flap-${side} ${stage === 'doors' ? '' : 'flap-open'}`} />
      ))}

      {stage === 'doors' && (
        <div className="relative z-30 h-full w-full max-w-[390px] flex flex-col items-center justify-between text-center px-6 py-6">
          <div>
            <img src="/assets/img/jenny-cutout.png" alt="جني" className="h-[15vh] mx-auto mb-1" />
            <p className="text-xs text-[#E7CEA0] mb-2">١ يناير ٢٠٢٧ · هدية من كيمي لجنجونتي</p>
            <h1 className="font-serif-ar text-xl font-bold text-[#F3EADE] text-balance leading-snug">
              جنجونتي.. فيه ليلة كاملة مستنياكي ورا البوابة
            </h1>
          </div>

          <button type="button" onClick={openDoors} aria-label="افتحي هدية ٢٠٢٧" className="wax-seal absolute left-1/2 top-1/2">
            <span className="font-serif-ar text-2xl font-bold">ك ♥ ج</span>
          </button>

          <div>
            <p className="text-sm text-[#E7CEA0] mb-3">دوسي على الختم تفتحي هدية ٢٠٢٧</p>
            <div className="font-serif-ar text-sm text-[#F3EADE] leading-relaxed">
              {SITE_CONFIG.verses.gate.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <button type="button" onClick={handleSkipAll} className="min-h-[40px] text-xs text-[#E7CEA0] underline underline-offset-4 cursor-pointer">
              ادخلي على الهدية مباشرة
            </button>
          </div>
        </div>
      )}

      {(stage === 'opening' || stage === 'quiz') && (
        <div
          className={`relative z-10 w-full max-w-[380px] mx-4 rounded-3xl bg-[#1D080E]/94 border border-[#CFA96E]/28 p-6 text-center shadow-[0_28px_80px_rgba(0,0,0,0.85)] transition-all duration-600 ${
            stage === 'quiz' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <div className="w-20 h-20 rounded-full mx-auto mb-4 p-1 border border-[#CFA96E]/45">
            <img
              src={SITE_CONFIG.portrait}
              alt="جني"
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover object-top"
            />
          </div>

          <div className="flex items-center justify-center gap-2 mb-4" aria-label="تقدم الأسئلة">
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={`w-4 h-4 transition-colors ${
                  i < completedHearts ? 'fill-[#96223E] text-[#96223E]' : 'text-[#CFA96E]/35'
                }`}
              />
            ))}
          </div>

          {qIndex < QUIZ_QUESTIONS.length ? (
            <>
              <h2 className="font-serif-ar text-2xl font-bold text-[#F3EADE] mb-5">
                {QUIZ_QUESTIONS[qIndex].q}
              </h2>

              <div className="flex flex-col gap-2.5 min-h-[168px] justify-center">
                {QUIZ_QUESTIONS[qIndex].options.map((opt, idx) => {
                  const isCorrect = idx === QUIZ_QUESTIONS[qIndex].correctIndex;
                  const offset = fleeOffsets[idx];
                  return (
                    <button
                      key={opt}
                      type="button"
                      style={
                        offset ? { transform: `translate(${offset.x}px, ${offset.y}px)` } : undefined
                      }
                      onMouseEnter={() => {
                        if (!isCorrect) {
                          handleFlee(idx, QUIZ_QUESTIONS[qIndex].misses, QUIZ_QUESTIONS[qIndex].lastHint);
                        }
                      }}
                      onClick={(e) => {
                        if (isCorrect) {
                          handleCorrect(e, QUIZ_QUESTIONS[qIndex].goodHint);
                        } else {
                          handleFlee(idx, QUIZ_QUESTIONS[qIndex].misses, QUIZ_QUESTIONS[qIndex].lastHint);
                        }
                      }}
                      className={`w-full min-h-[46px] px-4 py-3 rounded-xl text-sm font-medium border transition-transform duration-200 cursor-pointer ${
                        isCorrect
                          ? 'bg-[#2C0C16] border-[#CFA96E]/45 text-[#F3EADE]'
                          : 'bg-[#19070D] border-[#CFA96E]/18 text-[#CBB7AF]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </>
          ) : !sent ? (
            <>
              <h2 className="font-serif-ar text-2xl font-bold text-[#F3EADE] mb-1.5">
                إيه أكتر حاجة بتحبيها فيا؟
              </h2>
              <p className="text-xs text-[#BCA7A0] mb-4">اكتبيها وهتوصل لكيمي على واتساب</p>
              <form onSubmit={handleSendMessage} className="space-y-3 text-right">
                <textarea
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  rows={4}
                  maxLength={700}
                  placeholder="اكتبي من قلبك يا جنجونتي.."
                  className="w-full rounded-xl bg-[#120508] border border-[#CFA96E]/22 p-3 text-sm text-[#F3EADE] placeholder:text-[#7D6660] focus:outline-none focus:border-[#CFA96E]/60 resize-none"
                />
                <button
                  type="submit"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7A1830] text-[#F3EADE] text-sm font-medium cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>إرسال لكيمي</span>
                </button>
              </form>
            </>
          ) : (
            <div className="space-y-4">
              <h2 className="font-serif-ar text-2xl font-bold text-[#F3EADE]">
                وصلت لقلب كيمي
              </h2>
              <p className="text-sm text-[#D6C4BC]">
                جاهزة تشوفي هديتك في أول يوم من ٢٠٢٧؟
              </p>
              <button
                type="button"
                onClick={finishIntro}
                className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#7A1830] text-[#F3EADE] text-sm font-medium cursor-pointer"
              >
                ادخلي ليلة ٢٠٢٧
              </button>
              <a
                href={waUrl(msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-[#E7CEA0] underline underline-offset-4"
              >
                لو الواتساب ما فتحش دوسي هنا
              </a>
            </div>
          )}

          <div className="min-h-[22px] mt-3 text-xs text-[#E7CEA0]" role="status">
            {hint}
          </div>

          <button
            type="button"
            onClick={handleSkipAll}
            className="mt-1 min-h-[36px] text-xs text-[#9D857E] hover:text-[#E7CEA0] cursor-pointer"
          >
            تخطي الأسئلة والدخول مباشرة
          </button>
        </div>
      )}
    </div>
  );
}
