import { useEffect, useState } from "react";

/**
 * Minimal, non-jarring loading state.
 * Stays completely blank for a short moment so fast loads never flash a
 * skeleton, then fades in a small quiet indicator.
 */
export function RouteFallback({ message }: { message?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 260);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div
        className="flex items-center gap-3 transition-opacity duration-500"
        style={{ opacity: visible ? 1 : 0 }}
        aria-live="polite"
      >
        <span className="h-4 w-4 rounded-full border-2 border-[#D0D0D0] border-t-[#1A1A1A] animate-spin" />
        <span className="text-sm text-[color:var(--muted-foreground)]">
          {message ?? "Loading"}
        </span>
      </div>
    </div>
  );
}
