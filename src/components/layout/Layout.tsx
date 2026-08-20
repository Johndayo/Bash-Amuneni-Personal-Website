import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { HeaderNavigation } from "./HeaderNavigation";
import { SiteFooter } from "./SiteFooter";

interface LayoutProps {
  children: ReactNode;
  fullPage?: boolean;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <HeaderNavigation />
      <main key={pathname} className="flex-1 page-enter">{children}</main>
      <SiteFooter />
    </div>
  );
}
