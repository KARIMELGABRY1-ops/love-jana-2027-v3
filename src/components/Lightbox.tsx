import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxItem {
  type: 'img' | 'vid';
  src: string;
  poster?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onStep: (delta: number) => void;
}

export function Lightbox({ items, index, onClose, onStep }: LightboxProps) {
  const startXRef = useRef<number | null>(null);
  const current = items[index];

  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onStep(1);
      if (e.key === 'ArrowRight') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, onStep]);

  if (!current) return null;

  const handlePointerDown = (e: React.PointerEvent) => {
    startXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (startXRef.current == null) return;
    const dx = e.clientX - startXRef.current;
    startXRef.current = null;
    if (Math.abs(dx) > 65 && items.length > 1) {
      onStep(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#080506]/96 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="عرض الصورة أو الفيديو"
      onClick={onClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {/* Top close button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="إغلاق"
        className="absolute top-5 left-5 z-20 w-11 h-11 rounded-full bg-[#1C1416]/90 border border-[#DAB986]/30 text-[#F3ECE1] flex items-center justify-center hover:bg-[#8E243B] transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Counter */}
      {items.length > 1 && (
        <div className="absolute top-6 right-6 z-20 font-mono text-xs text-[#CBBBAE] tabular-nums">
          {index + 1} / {items.length}
        </div>
      )}

      {/* Navigation arrows */}
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStep(-1);
            }}
            aria-label="السابق"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#1C1416]/85 border border-[#DAB986]/25 text-[#F3ECE1] flex items-center justify-center hover:bg-[#8E243B] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStep(1);
            }}
            aria-label="التالي"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#1C1416]/85 border border-[#DAB986]/25 text-[#F3ECE1] flex items-center justify-center hover:bg-[#8E243B] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Media stage */}
      <div
        className="relative max-w-4xl max-h-[85vh] w-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {current.type === 'img' ? (
          <img
            src={current.src}
            alt="ذكرى جميلة"
            referrerPolicy="no-referrer"
            className="max-h-[84vh] max-w-full w-auto h-auto object-contain rounded-xl shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          />
        ) : (
          <video
            key={current.src}
            src={current.src}
            poster={current.poster}
            controls
            autoPlay
            loop
            playsInline
            className="max-h-[84vh] max-w-full w-auto h-auto rounded-xl bg-black shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          />
        )}
      </div>
    </div>
  );
}
