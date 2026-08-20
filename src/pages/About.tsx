import { useEffect } from 'react';
import { RouteFallback } from "@/components/layout/RouteFallback";
import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { usePortfolio } from '@/context/PortfolioContext';
import { AboutPageLayout } from '@/components/about/AboutPageLayout';
import { SEO } from '@/components/seo/SEO';

export default function About() {
  const { photographer, loading, error } = usePortfolio();

  const structuredData = photographer ? {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: photographer.name,
    jobTitle: photographer.tagline,
    description: photographer.bio,
    email: photographer.contact.email,
    telephone: photographer.contact.phone,
    url: typeof window !== 'undefined' ? window.location.origin : '',
    image: photographer.portrait,
  } : undefined;

  useEffect(() => {
    document.title = photographer
      ? `About ${photographer.name} — Poet & Performer`
      : 'About — Bash Amuneni';
  }, [photographer]);

  if (loading || error || !photographer) {
    return (
      <Layout>
        <SEO title="About" description="About Bash Amuneni" />
        {error ? (
          <div className="min-h-[60vh] flex items-center justify-center text-sm text-[color:var(--muted-foreground)]">{error}</div>
        ) : (
          <RouteFallback />
        )}
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO
        title={`About ${photographer.name} — Poet & Performer`}
        description={photographer.tagline}
        image={photographer.portrait}
        type="profile"
        structuredData={structuredData}
      />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <PageHeader label="About" title="About Bash" intro={photographer.tagline} />
      </div>
      <AboutPageLayout photographer={photographer} />
    </Layout>
  );
}
