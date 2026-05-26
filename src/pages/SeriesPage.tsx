import { Navigate, useParams } from "react-router-dom";

const VALID_SLUGS = new Set(["on-stage", "on-page", "workshops"]);

export default function SeriesPage() {
  const { slug } = useParams<{ slug: string }>();

  if (slug && VALID_SLUGS.has(slug)) {
    return <Navigate to={`/${slug}`} replace />;
  }

  return <Navigate to="/" replace />;
}
