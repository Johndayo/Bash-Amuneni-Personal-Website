import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SEO } from "@/components/seo/SEO";

const AWARDS = [
  { year: "2025", text: "Poet-in-Residence, Portsmouth Football Club" },
  { year: "2024", text: "Placeholder — award title, awarding body" },
  { year: "2023", text: "Placeholder — award title, awarding body" },
  { year: "2022", text: "Placeholder — commission or honour" },
  { year: "2021", text: "Placeholder — award title, awarding body" },
  { year: "2020", text: "Placeholder — festival recognition or fellowship" },
  { year: "2019", text: "Placeholder — early-career honour" },
];

export default function Awards() {
  return (
    <Layout>
      <SEO title="Awards and Honors — Bash Amuneni" description="Awards, honours, and recognition." />
      <div className="mx-auto max-w-[900px] px-6 lg:px-8 pt-16 pb-24">
        <PageHeader title="Awards and Honors" />
        <div className="prose-body">
          <p>
            A selection of honours, residencies, and recognition Bash has received over the past
            decade of writing, performing, and teaching. This list will be updated periodically.
          </p>
          <ul className="mt-8 space-y-4 list-none pl-0">
            {AWARDS.map((a) => (
              <li key={a.year + a.text} className="flex gap-6">
                <span className="font-bold w-16 shrink-0" style={{ color: "#3A3A3A" }}>{a.year}</span>
                <span>{a.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Layout>
  );
}
