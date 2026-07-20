interface PageHeaderProps {
  label: string;
  title: string;
  intro?: string;
}

export function PageHeader({ label, title, intro }: PageHeaderProps) {
  return (
    <section className="pt-10 pb-10 sm:pt-16 sm:pb-14">
      <span className="section-label">{label}</span>
      <h1 className="mt-5 text-4xl sm:text-6xl lg:text-[80px] font-bold tracking-tight text-foreground leading-[1.02]">
        {title}
      </h1>
      {intro ? (
        <p className="mt-6 max-w-2xl text-base sm:text-lg text-[color:var(--muted-foreground)]">
          {intro}
        </p>
      ) : null}
    </section>
  );
}
