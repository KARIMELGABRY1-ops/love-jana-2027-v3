import { LoveRain } from './components/LoveRain';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CalendarDays, Disc3, Heart, Images, Sparkles } from 'lucide-react';
import { GENERATED_ART, SITE_CONFIG } from './data/loveData';
import { VinylCrackleEngine, type VinylTrack } from './utils/audioStore';
import { TopBar } from './components/TopBar';
import { IntroGate } from './components/IntroGate';
import { HeroSection } from './components/HeroSection';
import { Wishes2027Section } from './components/Wishes2027Section';
import { VinylPlayerSection } from './components/VinylPlayerSection';
import { TimelineSection } from './components/TimelineSection';
import { EyesSection } from './components/EyesSection';
import { MemoriesSection } from './components/MemoriesSection';
import { FinaleSection } from './components/FinaleSection';
import { Lightbox, type LightboxItem } from './components/Lightbox';

interface Petal {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  size: number;
  color: string;
}

const STATIC_PLAYLIST: VinylTrack[] = [
  {
    id: 'waadtak',
    title: 'وعدتك',
    artist: 'إهداء ليلة ٢٠٢٧',
    src: '/assets/audio/02_-_Waadtak.mp3',
    cover: '/assets/img/jenny.webp',
    labelColor: '#6E162C',
    year: '2027',
    isDefault: true,
    note: 'وعدي ليكي في أول يوم من ٢٠٢٧.. يوم ٢٧ / ٧ / ٢٠٢٧ بإذن الله.',
  },
  {
    id: 'el-leila',
    title: 'الليلة',
    artist: 'سهرة ١ / ١ / ٢٠٢٧',
    src: '/assets/audio/07.El_Leila.mp3',
    cover: '/assets/img/p001.webp',
    labelColor: '#7E5228',
    year: '2027',
    note: 'الليلة دي بتفكّرني بضحكتك وأحلى بداية لسنتنا الجديدة.',
  },
  {
    id: 'ma3-el-ayam',
    title: 'مع الأيام',
    artist: 'من كيمي لجنجونتي',
    src: '/assets/audio/10_-_Ma3_El_Ayam.mp3',
    cover: '/assets/img/p013.webp',
    labelColor: '#233545',
    year: '2027',
    note: 'كل يوم بيعدي وإحنا سوا بيزوّد حبك جوه قلبي.',
  },
  {
    id: 'zay-el-asl',
    title: 'زي العسل',
    artist: 'أسطوانة كلاسيكية',
    src: '/assets/audio/32_-_Zay_Elasl.mp3',
    cover: '/assets/img/p030.webp',
    labelColor: '#213D31',
    year: '2027',
    note: 'الروح القديمة والأغاني اللي تروق البال وتستاهلك.',
  },
  {
    id: 'special-track',
    title: 'أغنية خاصة ليكي',
    artist: 'من اختيار كيمي',
    src: '/assets/audio/29Iw38OG.mp3',
    cover: '/assets/img/p042.webp',
    labelColor: '#4F1020',
    year: '2027',
    note: 'أسطوانة مخصوصة ليكي وسط كل ذكرياتنا الحلوة.',
  },
  {
    ...SITE_CONFIG.defaultSong,
    id: 'love-j-original',
    title: 'أغنية جنجونتي',
    artist: 'أرشيف حكايتنا',
    cover: '/assets/img/p046.webp',
    labelColor: '#6D512C',
    note: 'الأغنية الأصلية اللي بدأت بيها حكايتنا.',
  },
];

export default function App() {
  const skipIntro =
    typeof window !== 'undefined' && /[?&]skip/.test(window.location.search);
  const [unlocked, setUnlocked] = useState(skipIntro);
  const [scrolled, setScrolled] = useState(false);

  // Shared single audio engine (pure gift mode)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const crackleRef = useRef<VinylCrackleEngine | null>(null);
  const wasPlayingBeforeVideoRef = useRef(false);

  const tracks = STATIC_PLAYLIST;
  const [activeTrackId, setActiveTrackId] = useState(tracks[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [rpm, setRpm] = useState<33 | 45>(33);
  const [crackleOn, setCrackleOn] = useState(false);

  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  const [petals, setPetals] = useState<Petal[]>([]);
  const petalSeq = useRef(0);

  const triggerBurst = useCallback((x: number, y: number, count = 24) => {
    const colors = ['#E7CEA0', '#CFA96E', '#96223E', '#7A1830'];
    const batch: Petal[] = Array.from({ length: count }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 65 + Math.random() * 125;
      return {
        id: ++petalSeq.current,
        x,
        y,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 18,
        rot: (Math.random() - 0.5) * 320,
        size: 6 + Math.random() * 7,
        color: colors[i % colors.length],
      };
    });
    setPetals((prev) => [...prev, ...batch]);
    setTimeout(() => {
      const ids = new Set(batch.map((p) => p.id));
      setPetals((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1350);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
    audio.playbackRate = rpm === 45 ? 1.18 : 1;
  }, [volume, isMuted, rpm]);

  useEffect(() => {
    if (!crackleRef.current) {
      crackleRef.current = new VinylCrackleEngine();
    }
    if (crackleOn && isPlaying) {
      crackleRef.current.start();
    } else {
      crackleRef.current.stop();
    }
    return () => {
      crackleRef.current?.stop();
    };
  }, [crackleOn, isPlaying]);

  const activeTrack = tracks.find((t) => t.id === activeTrackId) || tracks[0];

  const playAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, []);

  const pauseAudio = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) pauseAudio();
    else playAudio();
  }, [isPlaying, pauseAudio, playAudio]);

  const handleSelectTrack = useCallback(
    (trackId: string, autoPlay = true) => {
      setActiveTrackId(trackId);
      const next = tracks.find((t) => t.id === trackId);
      const audio = audioRef.current;
      if (audio && next) {
        audio.src = next.src;
        audio.load();
        audio.playbackRate = rpm === 45 ? 1.18 : 1;
        setCurrentTime(0);
        setDuration(0);
        if (autoPlay) {
          audio
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        }
      }
    },
    [tracks, rpm]
  );

  const handleNext = useCallback(() => {
    const idx = tracks.findIndex((t) => t.id === activeTrackId);
    const next = tracks[(idx + 1) % tracks.length];
    if (next) handleSelectTrack(next.id, true);
  }, [tracks, activeTrackId, handleSelectTrack]);

  const handlePrev = useCallback(() => {
    const idx = tracks.findIndex((t) => t.id === activeTrackId);
    const prev = tracks[(idx - 1 + tracks.length) % tracks.length];
    if (prev) handleSelectTrack(prev.id, true);
  }, [tracks, activeTrackId, handleSelectTrack]);

  const handleSeek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
  }, []);

  const openLightbox = useCallback(
    (items: LightboxItem[], index: number) => {
      setLightbox({ items, index });
      if (items[index]?.type === 'vid' && isPlaying) {
        wasPlayingBeforeVideoRef.current = true;
        pauseAudio();
      }
    },
    [isPlaying, pauseAudio]
  );

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    if (wasPlayingBeforeVideoRef.current) {
      wasPlayingBeforeVideoRef.current = false;
      playAudio();
    }
  }, [playAudio]);

  const stepLightbox = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      return { ...prev, index: (prev.index + delta + prev.items.length) % prev.items.length };
    });
  }, []);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0D0306] text-[#F3EADE] relative">
      {/* Full-bleed desktop atmospheric 3D burgundy roses background */}
      <div className="hidden sm:block fixed inset-0 pointer-events-none z-0">
        <img
          src={GENERATED_ART.burgundyRosesBg}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-32 blur-[3px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0306]/75 via-[#18050B]/55 to-[#0D0306]/88" />
      </div>

      <LoveRain />


      {/* Shared HTML5 audio engine */}
      <audio
        ref={audioRef}
        src={activeTrack.src}
        preload="metadata"
        loop={tracks.length === 1}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={() => {
          if (tracks.length > 1) handleNext();
          else setIsPlaying(false);
        }}
      />

      {/* Entrance Gate */}
      {!unlocked && (
        <IntroGate
          onStartMusic={playAudio}
          onUnlock={() => setUnlocked(true)}
          onBurst={triggerBurst}
        />
      )}

      {/* Centered Phone-First Experience Shell */}
      <div className="phone-shell z-10">
        <TopBar isPlaying={isPlaying} onTogglePlay={togglePlay} scrolled={scrolled} />

        <main>
          <HeroSection
            onOpenLightbox={openLightbox}
            onJumpToVinyl={() => jumpTo('vinyl')}
          />

          <Wishes2027Section />

          <VinylPlayerSection
            tracks={tracks}
            activeTrackId={activeTrackId}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            volume={volume}
            isMuted={isMuted}
            rpm={rpm}
            crackleOn={crackleOn}
            onSelectTrack={handleSelectTrack}
            onTogglePlay={togglePlay}
            onNext={handleNext}
            onPrev={handlePrev}
            onSeek={handleSeek}
            onVolumeChange={(v) => {
              setVolume(v);
              if (v > 0 && isMuted) setIsMuted(false);
            }}
            onToggleMute={() => setIsMuted((m) => !m)}
            onToggleRpm={setRpm}
            onToggleCrackle={() => setCrackleOn((c) => !c)}
          />

          <TimelineSection />

          <EyesSection onOpenLightbox={openLightbox} />

          <MemoriesSection onOpenLightbox={openLightbox} />
        </main>

        <FinaleSection onBurst={triggerBurst} />

        {/* Compact Mobile Bottom Thumb Navigation (<= 56px, total sticky <= 15%) */}
        {unlocked && (
          <nav
            aria-label="تنقل سريع"
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-40 bg-[#14050A]/94 backdrop-blur-md border-t border-[#CFA96E]/22 pb-safe"
          >
            <div className="grid grid-cols-5 h-14 items-center text-center">
              {[
                { id: 'hero', label: 'القلب', icon: Heart },
                { id: 'wishes', label: '٢٠٢٧', icon: Sparkles },
                { id: 'vinyl', label: 'الأسطوانة', icon: Disc3 },
                { id: 'dates', label: 'تواريخ', icon: CalendarDays },
                { id: 'memories', label: 'ذكرياتنا', icon: Images },
              ].map((nav) => {
                const Icon = nav.icon;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => jumpTo(nav.id)}
                    className="min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[#D6C4BC] active:text-[#E7CEA0] transition-colors cursor-pointer"
                  >
                    <Icon className={`w-4 h-4 ${nav.id === 'vinyl' && isPlaying ? 'vinyl-spinning text-[#E7CEA0]' : ''}`} />
                    <span className="text-[10px] font-medium leading-none">{nav.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <Lightbox
          items={lightbox.items}
          index={lightbox.index}
          onClose={closeLightbox}
          onStep={stepLightbox}
        />
      )}

      {/* Champagne / Burgundy Petal Burst */}
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal-particle"
          style={
            {
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: `${p.size}px`,
              height: `${p.size * 1.1}px`,
              backgroundColor: p.color,
              borderRadius: '60% 40% 70% 30%',
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
              '--rot': `${p.rot}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
