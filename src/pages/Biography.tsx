import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SEO } from "@/components/seo/SEO";

export default function Biography() {
  return (
    <Layout>
      <SEO title="Biography — Bash Amuneni" description="Biography of poet and performer Bash Amuneni." />
      <div className="mx-auto max-w-[900px] px-6 lg:px-8 pt-16 pb-24">
        <PageHeader title="Biography" />
        <div className="prose-body">
          <img
            src="/images/bash-portrait.jpg"
            alt="Bash Amuneni"
            className="float-right ml-6 mb-4 w-[280px] sm:w-[320px] object-cover"
            style={{ shapeOutside: "margin-box" }}
          />
          <p>
            I came to poetry the long way round — through radios humming late at night, through
            libraries that felt bigger than the rooms that held them, through the sound of my own
            voice figuring out what it wanted to say. I'm a poet, a performer, and a cultural
            producer. I make work for the page, for the stage, and for the rooms in between.
          </p>
          <p>
            For more than a decade I have written, performed, and taught poetry across Africa,
            Europe and beyond. I've been lucky enough to share stages with musicians and
            storytellers, to sit with students in workshops that ran too long because nobody
            wanted to leave, and to write commissions for institutions who trusted a poem to say
            what a press release couldn't.
          </p>
          <p>
            In 2025 I was named Poet-in-Residence at Portsmouth Football Club — a role that has
            given me the strange, brilliant privilege of writing about a city, a game, a set of
            supporters, and the many small histories that stitch a club together. It has been one
            of the most surprising and generous chapters of my working life.
          </p>
          <p>
            Alongside the writing and the performing I run workshops for young poets. I believe
            poetry belongs to anyone who wants it, and that facilitation — done well — is its own
            kind of art. Over the years I've worked with more than five hundred young writers, in
            classrooms, community halls, festival tents, and once, memorably, in a train carriage
            that would not move.
          </p>
          <p>
            I like a good line, a good meal, and a long conversation. I'm still learning. I'm
            still writing. I'm happy.
          </p>
        </div>
      </div>
    </Layout>
  );
}
