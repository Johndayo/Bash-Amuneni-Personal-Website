import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { Download, Copy, Check } from "lucide-react";
import profilePdf from "@/assets/Bash_Amuneni_Profile.pdf.asset.json";

const PORTRAIT = "/__l5e/assets-v1/b2453f40-bfef-4c2e-8350-a93ae8837f90/Bash_Pic_1.jpeg";
const PRODUCTION_ORIGIN = "https://bashamuneni.com";

export default function PressKit() {
  const [copied, setCopied] = useState(false);

  const runtimeOrigin =
    typeof window !== "undefined" && window.location?.origin
      ? window.location.origin
      : "";
  const snippetOrigin = PRODUCTION_ORIGIN || runtimeOrigin;
  const embedUrl = `${snippetOrigin}/embed`;
  const embedSnippet = `<iframe src="${embedUrl}" width="640" height="280" frameborder="0" style="border:0;border-radius:8px;overflow:hidden" title="Bash Amuneni"></iframe>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(embedSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <Layout fullPage>
      <SEO
        title="Press Kit · Bash Amuneni"
        description="Download Bash Amuneni's press kit, one-page bio, and embeddable profile card."
      />

      <div className="px-4 sm:px-8 lg:px-12 py-8 sm:py-12 max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <header className="space-y-3">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Press Kit
          </h1>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl">
            Downloadable bio and an embeddable profile card for press, partners, and event organisers.
          </p>
        </header>

        {/* Preview card */}
        <section className="flex items-center gap-4 p-4 border border-gray-200 rounded-sm bg-gray-50">
          <img
            src={PORTRAIT}
            alt="Bash Amuneni"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-sm object-cover flex-shrink-0"
          />
          <div className="min-w-0">
            <div className="font-serif font-bold text-foreground text-base sm:text-lg">
              Bash Amuneni
            </div>
            <div className="text-xs sm:text-sm text-gray-600">
              Poet · Performer · Cultural Producer
            </div>
          </div>
        </section>

        {/* Download */}
        <section className="space-y-4 border-t border-gray-200 pt-10">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
            Download
          </h2>
          <p className="text-sm text-gray-600">
            Profile PDF — bio, performances, commissions and contact.
          </p>
          <Button
            asChild
            className="bg-foreground text-background hover:bg-foreground/90"
          >
            <a href={profilePdf.url} download>
              <Download className="mr-2 h-4 w-4" />
              Download Profile PDF
            </a>
          </Button>
        </section>

        {/* Embed */}
        <section className="space-y-4 border-t border-gray-200 pt-10">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
            Embed
          </h2>
          <p className="text-sm text-gray-600">
            Paste this snippet into your site to embed Bash Amuneni's profile card.
          </p>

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
        </section>
      </div>
    </Layout>
  );
}
