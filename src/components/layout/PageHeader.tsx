interface PageHeaderProps {
  label: string;
  title: string;
  intro?: string;
}

export function PageHeader({ label, title, intro }: PageHeaderProps) {
  return (
    <section className="page-header">
      <p className="page-header__label">{label}</p>
      <h1 className="page-header__title">{title}</h1>
      {intro ? (
        <p className="mt-6 max-w-2xl text-base sm:text-lg" style={{ color: "#6B5744" }}>
          {intro}
        </p>
      ) : null}
    </section>
  );
}
