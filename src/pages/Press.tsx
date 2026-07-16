import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SEO } from "@/components/seo/SEO";

const PRESS_ITEMS = [
  { outlet: "Placeholder Publication", title: "Feature title goes here", year: "2025", href: "#" },
  { outlet: "Placeholder Magazine", title: "Interview or profile", year: "2024", href: "#" },
  { outlet: "Placeholder Broadcast", title: "Radio or podcast appearance", year: "2023", href: "#" },
];

export default function Press() {
  return (
    <Layout>
      <SEO title="Press & Media — Bash Amuneni" description="Booking, press kit, and selected media coverage." />
      <div className="mx-auto max-w-[900px] px-6 lg:px-8 pt-16 pb-24">
        <PageHeader title="Press & Media" />

        <div className="prose-body">
          <h2 className="section-title" style={{ marginTop: 0 }}>Booking &amp; Enquiries</h2>
          <p>
            For commissions, performances, workshops, or collaborations, please get in touch
            directly.
          </p>
          <p>
            Email: <a href="mailto:basiruamuneni@gmail.com">basiruamuneni@gmail.com</a><br />
            Phone: <a href="tel:+447721523500">+44 7721 523500</a>
          </p>

          <h2 className="section-title">Press Kit</h2>
          <p>
            High-resolution photography, a short and long biography, and selected press quotes
            are available in the press kit.
          </p>
          <p>
            <Link to="/press-kit" style={{ textDecoration: "underline" }}>View the press kit →</Link>
          </p>

          <h2 className="section-title">Selected Press</h2>
          <ul className="mt-6 space-y-6 list-none pl-0">
            {PRESS_ITEMS.map((p) => (
              <li key={p.outlet + p.year}>
                <div className="font-bold" style={{ color: "#3A3A3A" }}>{p.outlet}</div>
                <div>
                  <a href={p.href}>{p.title}</a>{" "}
                  <span style={{ color: "#8A8A8A" }}>({p.year})</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Layout>
  );
}
