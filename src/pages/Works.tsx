import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SEO } from "@/components/seo/SEO";
import { WORKS, WorkSection, Work } from "@/data/works";

const SECTIONS: WorkSection[] = ["Poetry", "Recordings", "Performances"];

function WorkCard({ work }: { work: Work }) {
  return (
    <div>
      <div
        className="w-full aspect-[2/3] flex items-center justify-center p-4 text-center"
        style={{ backgroundColor: work.coverColor, color: work.textColor ?? "#FFFFFF" }}
      >
        <div>
          <div className="font-sans font-bold uppercase text-sm sm:text-base leading-tight tracking-wide">
            Bash Amuneni
          </div>
          <div className="font-serif italic text-lg sm:text-xl mt-3 leading-tight">
            {work.title}
          </div>
        </div>
      </div>
      <p className="mt-4 font-serif text-[17px]" style={{ color: "#6B6B6B" }}>
        {work.title}
        {work.subtitle ? <><br /><span className="font-bold" style={{ color: "#3A3A3A" }}>{work.subtitle}</span></> : null}
      </p>
      {work.year ? (
        <p className="font-serif font-bold text-[15px]" style={{ color: "#3A3A3A" }}>({work.year})</p>
      ) : null}
    </div>
  );
}

export default function Works() {
  return (
    <Layout>
      <SEO title="Works — Bash Amuneni" description="Poetry, recordings, and performances by Bash Amuneni." />
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8 pt-16 pb-24">
        <PageHeader title="Works" />
        {SECTIONS.map((section) => {
          const items = WORKS.filter((w) => w.section === section);
          if (!items.length) return null;
          return (
            <section key={section} className="mb-12">
              <h2 className="section-title">{section}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                {items.map((w) => (
                  <WorkCard key={w.id} work={w} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </Layout>
  );
}
