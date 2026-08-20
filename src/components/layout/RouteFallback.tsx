/**
 * Silent loading placeholder — no spinner, no text.
 * Reserves vertical space so the layout doesn't jump, then content fades in.
 */
export function RouteFallback() {
  return <div className="min-h-[60vh]" aria-hidden="true" />;
}
