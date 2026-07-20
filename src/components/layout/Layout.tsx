import { ReactNode } from "react";
import { HeaderNavigation } from "./HeaderNavigation";
import { SiteFooter } from "./SiteFooter";

interface LayoutProps {
  children: ReactNode;
  fullPage?: boolean;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <HeaderNavigation />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
