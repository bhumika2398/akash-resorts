import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/seo/JsonLd";
import Backdrop from "@/components/ui/Backdrop";
import type { MediaId } from "@/data/media";
import { breadcrumbJsonLd } from "@/lib/seo";

interface PageHeroProps {
  image?: MediaId;
  title: string;
  lead?: string;
  trail: readonly { name: string; path: string }[];
  children?: ReactNode;
}

export default function PageHero({ image, title, lead, trail, children }: PageHeroProps) {
  return (
    <header className="page-hero over-photo">
      {image && <Backdrop id={image} eager />}
      <div className="wrap">
        <JsonLd data={breadcrumbJsonLd(trail)} />
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            {trail.map((item, i) => (
              <li key={item.path}>
                {i === trail.length - 1 ? (
                  <span aria-current="page">{item.name}</span>
                ) : (
                  <Link href={item.path}>{item.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
