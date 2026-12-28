import { Pause, Play } from 'lucide-react';

interface TopBarProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  scrolled: boolean;
}

export function TopBar({ isPlaying, onTogglePlay, scrolled }: TopBarProps) {
  return (
    <header
      className={`sticky top-0 z-40 h-14 px-4 flex items-center justify-between gap-4 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#14050A]/94 backdrop-blur-md border-b border-[#CFA96E]/20'
          : 'bg-[#14050A]/80 border-b border-transparent'
      }`}
    >
      <a
        href="#hero"
        className="font-serif-ar text-lg font-bold text-[#F3EADE] whitespace-nowrap shrink-0"
      >
        كيمي وجني
      </a>

      <button
        type="button"
        onClick={onTogglePlay}
        className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-full bg-[#7A1830] border border-[#CFA96E]/35 text-[#F3EADE] active:scale-95 transition-transform whitespace-nowrap shrink-0 cursor-pointer"
      >
        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
        <span>{isPlaying ? 'إيقاف' : 'تشغيل الأغنية'}</span>
      </button>
    </header>
  );
}
