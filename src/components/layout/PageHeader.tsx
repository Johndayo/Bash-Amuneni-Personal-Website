interface PageHeaderProps {
  title: string;
  label?: string;
  intro?: string;
}

export function PageHeader({ title }: PageHeaderProps) {
  return <h1 className="page-title">{title}</h1>;
}
