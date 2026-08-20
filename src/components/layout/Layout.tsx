import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HeaderNavigation } from "./HeaderNavigation";
import { SiteFooter } from "./SiteFooter";

interface LayoutProps {
  children: ReactNode;
  fullPage?: boolean;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();

  // Always start a new route at the top — avoids landing mid-page mid-fade.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <HeaderNavigation />
      <main key={pathname} className="flex-1 page-enter">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
