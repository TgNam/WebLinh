import { Breadcrumb } from "@/components/breadcrumb";

type PageHeroProps = { eyebrow: string; title: string; description: string; crumbs?: { label: string; href?: string }[]; dark?: boolean };

export function PageHero({ eyebrow, title, description, crumbs = [], dark = true }: PageHeroProps) {
  return <section className={`page-hero ${dark ? "page-hero-dark" : ""}`}>
    <div className="container">
      <Breadcrumb items={crumbs} />
      <p className="eyebrow"><span />{eyebrow}</p>
      <h1>{title}</h1>
      <p className="hero-subtitle">{description}</p>
    </div>
  </section>;
}
