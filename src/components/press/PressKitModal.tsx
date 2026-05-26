import { useEffect, useId, useRef, useState } from "react";
import { X, Download, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const PRESS_KIT_PDF = "/press-kit.pdf";
const PORTRAIT = "/images/bash-portrait.jpg";

interface PressKitModalProps {
  open: boolean;
  onClose: () => void;
}

type Tab = "download" | "embed";
type Kit = "full" | "one-page";

export function PressKitModal({ open, onClose }: PressKitModalProps) {
  const [tab, setTab] = useState<Tab>("download");
  const [kit, setKit] = useState<Kit>("full");
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const tabsId = useId();
  const tabId = (t: Tab) => `${tabsId}-tab-${t}`;
  const panelId = (t: Tab) => `${tabsId}-panel-${t}`;

  const PRODUCTION_ORIGIN = "https://bashamuneni.com";
  const runtimeOrigin =
    typeof window !== "undefined" && window.location?.origin
      ? window.location.origin
      : "";
  // Always emit an absolute URL in the snippet so it works when pasted on other sites.
  // Prefer the production origin; fall back to runtime origin only if production is unknown.
  const snippetOrigin = PRODUCTION_ORIGIN || runtimeOrigin;
  const embedUrl = `${snippetOrigin}/embed`;
  const embedSnippet = `<iframe src="${embedUrl}" width="640" height="280" frameborder="0" style="border:0;border-radius:8px;overflow:hidden" title="Bash Amuneni"></iframe>`;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const getFocusable = () => {
      const root = dialogRef.current;
      if (!root) return [] as HTMLElement[];
      return Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("aria-hidden"));
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Initial focus on the close button (first interactive element)
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 0);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.clearTimeout(focusTimer);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(embedSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="press-kit-title"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        className="relative w-full max-w-[640px] max-h-[90vh] overflow-y-auto bg-white rounded-md shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h2 id="press-kit-title" className="font-serif text-lg sm:text-xl font-bold text-foreground">
            Press Kit
          </h2>
          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="p-1.5 -m-1.5 rounded-sm hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            aria-label="Close press kit"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Press kit sections"
          className="flex border-b border-gray-200 px-5 sm:px-6"
        >
          {(["download", "embed"] as Tab[]).map((t) => {
            const selected = tab === t;
            return (
              <button
                key={t}
                role="tab"
                id={tabId(t)}
                aria-selected={selected}
                aria-controls={panelId(t)}
                tabIndex={selected ? 0 : -1}
                onClick={() => setTab(t)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const next: Tab = t === "download" ? "embed" : "download";
                    setTab(next);
                    requestAnimationFrame(() => {
                      document.getElementById(tabId(next))?.focus();
                    });
                  }
                }}
                className={`px-4 py-3 text-sm font-medium capitalize transition-colors border-b-2 -mb-px focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground ${
                  selected
                    ? "border-foreground text-foreground"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        <div
          className="p-5 sm:p-6"
          role="tabpanel"
          id={panelId(tab)}
          aria-labelledby={tabId(tab)}
        >
          {tab === "download" ? (
            <div className="space-y-5">
              {/* Preview card */}
              <div className="flex items-center gap-4 p-3 border border-gray-200 rounded-sm bg-gray-50">
                <img
                  src={PORTRAIT}
                  alt="Bash Amuneni"
                  className="w-14 h-14 rounded-sm object-cover flex-shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-serif font-bold text-foreground">Bash Amuneni</div>
                  <div className="text-xs text-gray-600 truncate">
                    Poet · Performer · Literary Facilitator
                  </div>
                </div>
              </div>

              {/* Kit options */}
              <div className="space-y-2">
                {[
                  {
                    id: "full" as Kit,
                    title: "Full press kit",
                    body: "Bio, performances, commissions, contact — 2 pages",
                  },
                  {
                    id: "one-page" as Kit,
                    title: "One-page bio",
                    body: "Short bio, key stats, contact only",
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-3 p-4 border rounded-sm cursor-pointer transition-colors ${
                      kit === opt.id
                        ? "border-foreground bg-gray-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="kit"
                      checked={kit === opt.id}
                      onChange={() => setKit(opt.id)}
                      className="mt-1 accent-foreground"
                    />
                    <div>
                      <div className="text-sm font-semibold text-foreground">{opt.title}</div>
                      <div className="text-xs text-gray-600 mt-0.5">{opt.body}</div>
                    </div>
                  </label>
                ))}
              </div>

              <Button
                asChild
                size="lg"
                className="w-full bg-foreground text-background hover:bg-foreground/90"
              >
                <a href={PRESS_KIT_PDF} download>
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </a>
              </Button>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="text-sm text-gray-600">
                Paste this snippet into your site to embed Bash Amuneni's profile card.
              </p>

              {/* Code block */}
              <div className="relative">
                <pre className="bg-gray-900 text-gray-100 text-xs p-4 pr-12 rounded-sm overflow-x-auto whitespace-pre-wrap break-all leading-relaxed">
                  <code>{embedSnippet}</code>
                </pre>
                <button
                  onClick={handleCopy}
                  className="absolute top-2 right-2 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs bg-gray-800 hover:bg-gray-700 text-gray-100 rounded-sm transition-colors"
                  aria-label="Copy snippet"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy snippet
                    </>
                  )}
                </button>
              </div>

              {/* Live preview */}
              <div>
                <div className="text-xs font-semibold text-gray-700 mb-2">Live preview</div>
                <div className="border border-gray-200 rounded-sm overflow-hidden bg-gray-50">
                  <iframe
                    src="/embed"
                    title="Embed preview"
                    width="100%"
                    height="280"
                    style={{ border: 0, display: "block" }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
