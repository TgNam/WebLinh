import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DemoBadge } from "@/components/demo-badge";

export function SiteShell({ children }: Readonly<{ children: React.ReactNode }>) { return <><SiteHeader /><DemoBadge />{children}<SiteFooter /></>; }
