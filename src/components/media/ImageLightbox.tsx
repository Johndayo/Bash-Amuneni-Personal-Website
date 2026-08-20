import { useCallback, useEffect, useRef, useState } from "react";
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

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const SWIPE_DISTANCE = 60;

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

export function ImageLightbox({ items, index, onClose, onIndexChange }: ImageLightboxProps) {
  const isOpen = index !== null && index >= 0 && index < items.length;

  const stageRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragX, setDragX] = useState(0);

  // gesture bookkeeping
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchStart = useRef<{ dist: number; zoom: number; cx: number; cy: number } | null>(null);
  const panStart = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const swipeStart = useRef<{ x: number; y: number; t: number } | null>(null);
  const lastTap = useRef(0);

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onIndexChange((index + delta + items.length) % items.length);
    },
    [index, items.length, onIndexChange]
  );

  const resetView = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setDragX(0);
  }, []);

  // reset zoom/pan whenever the shown image changes or the lightbox opens
  useEffect(() => {
    resetView();
  }, [index, resetView]);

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

  // zoom anchored at the cursor, keeping the point under it stationary
  const zoomAt = useCallback((nextZoom: number, px: number, py: number) => {
    setZoom((current) => {
      const next = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM);
      const k = next / current;
      setOffset((o) =>
        next === MIN_ZOOM
          ? { x: 0, y: 0 }
          : { x: px - (px - o.x) * k, y: py - (py - o.y) * k }
      );
      return next;
    });
  }, []);

  const zoomAtRef = useRef(zoomAt);
  zoomAtRef.current = zoomAt;

  // non-passive wheel listener: trackpad pinch (ctrlKey) + wheel zoom
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !isOpen) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left - rect.width / 2;
      const py = e.clientY - rect.top - rect.height / 2;
      setZoom((z) => {
        zoomAtRef.current(z * Math.exp(-dy * 0.002), px, py);
        return z;
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [isOpen]);

  const localPoint = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return { x: clientX - rect.left - rect.width / 2, y: clientY - rect.top - rect.height / 2 };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const center = localPoint((a.x + b.x) / 2, (a.y + b.y) / 2);
      pinchStart.current = {
        dist: Math.hypot(a.x - b.x, a.y - b.y),
        zoom,
        cx: center.x,
        cy: center.y,
      };
      swipeStart.current = null;
      panStart.current = null;
      return;
    }

    if (zoom > 1) {
      panStart.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
    } else {
      swipeStart.current = { x: e.clientX, y: e.clientY, t: Date.now() };
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2 && pinchStart.current) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const s = pinchStart.current;
      zoomAt((s.zoom * dist) / (s.dist || 1), s.cx, s.cy);
      return;
    }

    if (panStart.current) {
      const p = panStart.current;
      setOffset({ x: p.ox + (e.clientX - p.x), y: p.oy + (e.clientY - p.y) });
      return;
    }

    if (swipeStart.current && items.length > 1) {
      const dx = e.clientX - swipeStart.current.x;
      const dy = e.clientY - swipeStart.current.y;
      if (Math.abs(dx) > Math.abs(dy)) setDragX(dx);
    }
  };

  const endGesture = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);

    if (pinchStart.current) {
      if (pointers.current.size < 2) pinchStart.current = null;
      if (zoom <= MIN_ZOOM + 0.02) resetView();
      panStart.current = null;
      swipeStart.current = null;
      return;
    }

    if (panStart.current) {
      panStart.current = null;
      return;
    }

    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const moved = Math.hypot(dx, dy);

    // double tap to toggle zoom
    if (moved < 10) {
      const now = Date.now();
      if (now - lastTap.current < 300) {
        lastTap.current = 0;
        const p = localPoint(e.clientX, e.clientY);
        if (zoom > 1) resetView();
        else zoomAt(2.5, p.x, p.y);
      } else {
        lastTap.current = now;
      }
      setDragX(0);
      return;
    }

    if (items.length > 1 && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > SWIPE_DISTANCE) {
      go(dx < 0 ? 1 : -1);
    }
    setDragX(0);
  };

  if (!isOpen || index === null) return null;
  const item = items[index];
  const isZoomed = zoom > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 animate-in fade-in duration-200 overscroll-contain"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close image"
        className="absolute top-4 right-4 z-10 p-3 rounded text-white/80 hover:text-white hover:bg-white/10 transition"
      >
        <X className="w-6 h-6" />
      </button>

      {items.length > 1 && (
        <>
          <button
            aria-label="Previous image"
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            className="hidden sm:block absolute left-2 sm:left-6 z-10 p-2 rounded text-white/80 hover:text-white hover:bg-white/10 transition"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          <button
            aria-label="Next image"
            onClick={(e) => { e.stopPropagation(); go(1); }}
            className="hidden sm:block absolute right-2 sm:right-6 z-10 p-2 rounded text-white/80 hover:text-white hover:bg-white/10 transition"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </>
      )}

      <figure
        className="max-w-full max-h-[88vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          ref={stageRef}
          className="relative flex items-center justify-center overflow-hidden select-none"
          style={{
            touchAction: "none",
            cursor: isZoomed ? "grab" : "auto",
            maxWidth: "92vw",
            maxHeight: "78vh",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endGesture}
          onPointerCancel={endGesture}
          onDoubleClick={(e) => {
            const p = localPoint(e.clientX, e.clientY);
            if (isZoomed) resetView();
            else zoomAt(2.5, p.x, p.y);
          }}
        >
          <div
            style={{
              transform: `translate3d(${offset.x + dragX}px, ${offset.y}px, 0) scale(${zoom})`,
              transition: dragX === 0 && pointers.current.size === 0 ? "transform 200ms ease-out" : "none",
              willChange: "transform",
            }}
          >
            <SmartImage
              key={item.src}
              src={item.src}
              alt={item.alt}
              rounded="rounded"
              wrapperClassName="max-w-[92vw] max-h-[78vh] min-w-[240px] min-h-[160px] bg-white/5"
              className="max-w-[92vw] max-h-[78vh] w-auto h-auto object-contain rounded pointer-events-none"
              draggable={false}
            />
          </div>
        </div>

        {item.caption && (
          <figcaption className="mt-4 text-sm text-white/70 text-center max-w-2xl px-2">
            {item.caption}
          </figcaption>
        )}

        {items.length > 1 && (
          <p className="mt-2 text-xs text-white/50 sm:hidden">
            {index + 1} / {items.length} · swipe to browse · double-tap to zoom
          </p>
        )}
      </figure>
    </div>
  );
}
