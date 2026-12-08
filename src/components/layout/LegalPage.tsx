import type { ReactNode } from "react";
import PageHero from "./PageHero";

export default function LegalPage({
  title,
  path,
  lead,
  children,
}: {
  title: string;
  path: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero image="bg-legal" title={title} lead={lead} trail={[{ name: title, path }]} />
      <section className="section">
        <div className="wrap narrow prose">{children}</div>
      </section>
    </>
  );
}
