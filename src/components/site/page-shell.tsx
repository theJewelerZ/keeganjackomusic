import type { ReactNode } from "react";
import { SiteShell } from "./site-shell";

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return <SiteShell>{children}</SiteShell>;
}
