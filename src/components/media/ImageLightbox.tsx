import { useCallback, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SmartImage } from "@/components/media/SmartImage";

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export function ImageLightbox({ items, index, onClose, onIndexChange }: ImageLightboxProps) {
  const isOpen = index !== null && index >= 0 && index < items.length;

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onIndexChange((index + delta + items.length) % items.length);
    },
    [index, items.length, onIndexChange]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, go, onClose]);

  if (!isOpen || index === null) return null;
  const item = items[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close image"
        className="absolute top-4 right-4 p-2 rounded text-white/80 hover:text-white hover:bg-white/10 transition"
      >
        <X className="w-6 h-6" />
      </button>

      {items.length > 1 && (
        <>
          <button
            aria-label="Previous image"
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            className="absolute left-2 sm:left-6 p-2 rounded text-white/80 hover:text-white hover:bg-white/10 transition"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          <button
            aria-label="Next image"
            onClick={(e) => { e.stopPropagation(); go(1); }}
            className="absolute right-2 sm:right-6 p-2 rounded text-white/80 hover:text-white hover:bg-white/10 transition"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </>
      )}

      <figure className="max-w-[92vw] max-h-[88vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <SmartImage
          key={item.src}
          src={item.src}
          alt={item.alt}
          rounded="rounded"
          wrapperClassName="max-w-[92vw] max-h-[78vh] min-w-[240px] min-h-[160px] bg-white/5"
          className="max-w-[92vw] max-h-[78vh] w-auto h-auto object-contain rounded"
        />
        {item.caption && (
          <figcaption className="mt-4 text-sm text-white/70 text-center max-w-2xl">{item.caption}</figcaption>
        )}
      </figure>
    </div>
  );
}
