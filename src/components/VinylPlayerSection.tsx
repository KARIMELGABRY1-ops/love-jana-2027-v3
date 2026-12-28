import { useState } from 'react';
import { Disc3, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { GENERATED_ART, formatDuration, toArabicDigits } from '../data/loveData';
import type { VinylTrack } from '../utils/audioStore';

interface VinylPlayerSectionProps {
  tracks: VinylTrack[];
  activeTrackId: string;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  rpm: 33 | 45;
  crackleOn: boolean;
  onSelectTrack: (trackId: string, autoPlay?: boolean) => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
  onToggleRpm: (rpm: 33 | 45) => void;
  onToggleCrackle: () => void;
}

export function VinylPlayerSection({
  tracks,
  activeTrackId,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  rpm,
  crackleOn,
  onSelectTrack,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleRpm,
  onToggleCrackle,
}: VinylPlayerSectionProps) {
  const activeTrack = tracks.find((t) => t.id === activeTrackId) || tracks[0];
  const [discSwapping, setDiscSwapping] = useState(false);

  // Calibrated tonearm angle: rests cleanly at -14deg, drops onto grooves at +10deg → +30deg
  const progress = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;
  const tonearmAngle = isPlaying ? 10 + progress * 20 : -14;

  const handleRecordClick = (trackId: string) => {
    if (trackId === activeTrackId) {
      onTogglePlay();
      return;
    }
    setDiscSwapping(true);
    setTimeout(() => {
      onSelectTrack(trackId, true);
      setDiscSwapping(false);
    }, 220);
  };

  return (
    <section
      id="vinyl"
      className="relative py-16 px-4 border-t border-[#CFA96E]/15 overflow-hidden"
    >
      {/* Candlelit listening room backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={GENERATED_ART.vinylBg}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-26"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#120508] via-[#120508]/80 to-[#120508]" />
      </div>

      <div className="relative z-10 space-y-6">
        <div className="text-center space-y-2">
          <p className="text-xs text-[#E7CEA0] font-medium">
            على ذوق زمان <span aria-hidden="true">·</span> إهداء ليكي
          </p>
          <h2 className="font-serif-ar text-3xl font-bold text-[#F3EADE]">
            جهاز الأسطوانات بتاعنا
          </h2>
          <p className="text-xs text-[#CBB7AF] leading-relaxed">
            دوسي على الأسطوانة عشان الإبرة تنزل وتلف بصوت زمان الدافي.
          </p>
        </div>

        {/* Classic Dark Walnut & Brushed Brass Console (Gift Edition — zero upload controls) */}
        <div className="relative walnut-cabinet rounded-3xl p-4 border border-[#CFA96E]/28 space-y-5">
          {/* Corner brushed brass screws */}
          <span aria-hidden="true" className="absolute top-3 right-3 w-2 h-2 rounded-full brass-surface opacity-75" />
          <span aria-hidden="true" className="absolute top-3 left-3 w-2 h-2 rounded-full brass-surface opacity-75" />

          {/* Turntable Deck (LTR internally so tonearm sits on right like classic players) */}
          <div dir="ltr" className="relative w-full aspect-[5/4] rounded-2xl bg-gradient-to-br from-[#2B201C] via-[#1A1210] to-[#110B0A] border border-[#CFA96E]/22 shadow-[inset_0_2px_16px_rgba(0,0,0,0.85)] p-3 flex items-center overflow-hidden">
            <div className="absolute top-2.5 left-3.5 text-[9px] font-mono tracking-[0.16em] text-[#CFA96E]/75">
              KIMI &amp; JENNY · 2027
            </div>

            {/* Power indicator + toggle */}
            <div className="absolute bottom-3 left-3 flex items-center gap-2 z-20">
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'إيقاف' : 'تشغيل'}
                className="w-9 h-9 rounded-full brass-surface flex items-center justify-center text-[#1A100D] active:scale-95 transition-transform cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
              </button>
              <span
                className={`w-2 h-2 rounded-full transition-colors ${
                  isPlaying ? 'bg-[#E5A94C] shadow-[0_0_8px_#E5A94C]' : 'bg-[#463631]'
                }`}
              />
            </div>

            {/* Speed Selector (33 / 45 RPM) */}
            <div className="absolute bottom-3 right-3 flex items-center gap-0.5 bg-[#0E0807] p-0.5 rounded-md border border-[#CFA96E]/20 z-20">
              <button
                type="button"
                onClick={() => onToggleRpm(33)}
                className={`px-2 py-1 text-[10px] font-mono rounded cursor-pointer ${
                  rpm === 33 ? 'bg-[#CFA96E] text-[#1A100D] font-semibold' : 'text-[#BCA7A0]'
                }`}
              >
                33⅓
              </button>
              <button
                type="button"
                onClick={() => onToggleRpm(45)}
                className={`px-2 py-1 text-[10px] font-mono rounded cursor-pointer ${
                  rpm === 45 ? 'bg-[#CFA96E] text-[#1A100D] font-semibold' : 'text-[#BCA7A0]'
                }`}
              >
                45
              </button>
            </div>

            {/* Heavy Brushed Platter & Rotating Vinyl LP */}
            <div className="relative w-[78%] aspect-square ml-1 flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-[#8D7E70] via-[#3A2F29] to-[#1A1311] p-1.5 shadow-[0_16px_36px_rgba(0,0,0,0.88)] relative">
                <div
                  className="absolute inset-0 rounded-full opacity-45 pointer-events-none"
                  style={{
                    background:
                      'repeating-conic-gradient(from 0deg, rgba(231,206,160,0.5) 0deg 1.5deg, transparent 1.5deg 6deg)',
                    WebkitMask:
                      'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))',
                    mask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))',
                  }}
                />

                <div
                  onClick={onTogglePlay}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onTogglePlay();
                    }
                  }}
                  aria-label={isPlaying ? 'إيقاف الأسطوانة' : 'تشغيل الأسطوانة'}
                  className={`relative w-full h-full rounded-full vinyl-disc cursor-pointer transition-all duration-300 ${
                    discSwapping ? 'scale-90 opacity-40 -translate-x-5' : 'scale-100 opacity-100'
                  }`}
                >
                  <div
                    className={`relative w-full h-full rounded-full flex items-center justify-center ${
                      rpm === 45 ? 'vinyl-spinning-45' : 'vinyl-spinning'
                    } ${isPlaying ? '' : 'vinyl-paused'}`}
                  >
                    <div className="absolute inset-0 rounded-full vinyl-sheen pointer-events-none" />

                    {/* Burgundy & Gold Center Label */}
                    <div
                      className="relative w-[37%] h-[37%] rounded-full border-2 border-[#CFA96E]/60 overflow-hidden flex flex-col items-center justify-center text-center p-1"
                      style={{ backgroundColor: activeTrack?.labelColor || '#6E162C' }}
                    >
                      {activeTrack?.cover && (
                        <img
                          src={activeTrack.cover}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover object-top opacity-55"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/30" />
                      <span className="relative z-10 text-[7px] font-bold text-[#F3EADE] line-clamp-1 px-1 mt-3">
                        {activeTrack?.title}
                      </span>
                      <span className="relative z-10 text-[6px] font-mono text-[#E7CEA0]/90">
                        {rpm === 45 ? '45 RPM' : '33⅓'}
                      </span>
                    </div>
                  </div>
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full brass-surface border border-[#1E1410] z-20 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Pivoting Brass Tonearm */}
            <div className="absolute right-[9%] top-[12%] w-12 h-12 z-30 pointer-events-none">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3C312C] to-[#17110F] border border-[#CFA96E]/40 shadow-lg flex items-center justify-center">
                <div className="w-7 h-7 rounded-full brass-surface flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#1C1411]" />
                </div>
              </div>
              <div
                className="absolute left-1/2 top-1/2 transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: '0 0',
                  transform: `rotate(${tonearmAngle}deg)`,
                }}
              >
                <div className="absolute -top-7 -left-2.5 w-5 h-6 rounded-sm bg-gradient-to-r from-[#2A201D] via-[#7A6859] to-[#231B18] border border-[#CFA96E]/30" />
                <div className="absolute top-0 -left-[2.5px] w-[5px] h-[142px] rounded-full bg-gradient-to-r from-[#8C6635] via-[#F2E0C0] to-[#98723E] shadow-md" />
                <div
                  className="absolute top-[134px] -left-[8px] w-4 h-8 rounded-sm bg-[#211815] border border-[#CFA96E]/55"
                  style={{ transformOrigin: '50% 0', transform: 'rotate(24deg)' }}
                >
                  <div className="w-2 h-1.5 rounded-b-sm bg-[#7A1830] mx-auto mt-5" />
                  <div
                    className={`w-1.5 h-1.5 rounded-full mx-auto mt-0.5 transition-opacity ${
                      isPlaying ? 'bg-[#FFE4B5] shadow-[0_0_8px_#FFD285] opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Track Meta & Controls */}
          <div className="text-center space-y-1">
            <p className="text-[11px] text-[#CFA96E]">
              {isPlaying ? 'الإبرة على الأسطوانة الآن' : 'اضغطي تشغيل'} · {rpm === 45 ? '45 RPM' : '33⅓ RPM'}
            </p>
            <h3 className="font-serif-ar text-2xl font-bold text-[#F3EADE]">
              {activeTrack?.title}
            </h3>
            <p className="text-xs text-[#CBB7AF]">{activeTrack?.artist}</p>
            {activeTrack?.note && (
              <p className="font-serif-ar text-sm text-[#E7CEA0]/90 pt-1 max-w-[320px] mx-auto leading-relaxed">
                «{activeTrack.note}»
              </p>
            )}
          </div>

          {/* Scrubber */}
          <div className="space-y-1.5 px-1">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={Math.min(currentTime, duration || 100)}
              onChange={(e) => onSeek(Number(e.target.value))}
              aria-label="تقديم وتأخير الأغنية"
              className="w-full brass-slider cursor-pointer"
            />
            <div className="flex items-center justify-between text-[11px] font-mono text-[#BCA7A0] tabular-nums">
              <span>{formatDuration(currentTime)}</span>
              <span>{formatDuration(duration)}</span>
            </div>
          </div>

          {/* Mobile Thumb-Friendly Transport Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={onPrev}
              aria-label="السابقة"
              className="w-11 h-11 rounded-full border border-[#CFA96E]/28 text-[#E7CEA0] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
            >
              <SkipForward className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
              className="w-14 h-14 rounded-full bg-[#7A1830] border border-[#CFA96E]/40 text-[#F3EADE] flex items-center justify-center shadow-[0_10px_28px_rgba(122,24,48,0.55)] active:scale-95 transition-transform cursor-pointer"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current mr-[-2px]" />}
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label="التالية"
              className="w-11 h-11 rounded-full border border-[#CFA96E]/28 text-[#E7CEA0] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
            >
              <SkipBack className="w-4 h-4" />
            </button>
          </div>

          {/* Volume + Crackle row */}
          <div className="flex items-center gap-3 pt-3 border-t border-[#CFA96E]/14">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#E7CEA0] cursor-pointer"
            >
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={isMuted ? 0 : volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="مستوى الصوت"
              className="flex-1 brass-slider cursor-pointer"
            />
            <button
              type="button"
              onClick={onToggleCrackle}
              className={`min-h-[36px] px-3 rounded-lg text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                crackleOn
                  ? 'bg-[#CFA96E] text-[#1A100D] border-[#CFA96E]'
                  : 'text-[#CBB7AF] border-[#CFA96E]/25'
              }`}
            >
              {crackleOn ? 'خشخشة: شغالة' : 'صوت زمان'}
            </button>
          </div>
        </div>

        {/* Finished Gift Record Crate (no upload button, no empty dashed slot) */}
        <div className="space-y-3 pt-1">
          <p className="text-xs text-[#E7CEA0] font-medium">
            الأسطوانات المجهزة ليكي ({toArabicDigits(tracks.length)})
          </p>
          <div className="space-y-2.5">
            {tracks.map((track) => {
              const selected = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleRecordClick(track.id)}
                  className={`w-full rounded-2xl p-3 border transition-all flex items-center gap-3.5 text-right cursor-pointer ${
                    selected
                      ? 'bg-[#250B13] border-[#CFA96E]/55'
                      : 'bg-[#19070D]/90 border-[#CFA96E]/18'
                  }`}
                >
                  <div className="relative w-16 h-16 shrink-0">
                    <div
                      className={`absolute top-1 bottom-1 left-0 w-14 h-14 rounded-full vinyl-disc transition-transform duration-500 ${
                        selected ? '-translate-x-3.5' : '-translate-x-1.5'
                      }`}
                    >
                      <div
                        className="absolute inset-[34%] rounded-full"
                        style={{ backgroundColor: track.labelColor }}
                      />
                    </div>
                    <div className="relative z-10 w-14 h-14 mt-1 rounded-md overflow-hidden border border-[#CFA96E]/35 ml-auto bg-[#1B090F]">
                      <img
                        src={track.cover}
                        alt={track.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                      {selected && isPlaying && (
                        <Disc3 className="absolute bottom-1 right-1 w-3.5 h-3.5 text-[#E7CEA0] vinyl-spinning" />
                      )}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif-ar text-lg font-bold text-[#F3EADE] truncate">
                      {track.title}
                    </p>
                    <p className="text-xs text-[#CBB7AF] truncate">{track.artist}</p>
                  </div>
                  <span className="text-[11px] text-[#E7CEA0] whitespace-nowrap shrink-0">
                    {selected ? (isPlaying ? 'شغالة' : 'جاهزة') : 'شغّلي'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
