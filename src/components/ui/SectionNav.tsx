"use client";

import * as m from "motion/react-m";
import { useEffect, useId, useState } from "react";

/** Jump links for a long detail page; the highlight follows what you are reading. */
export default function SectionNav({
  items,
  label,
}: {
  items: readonly { id: string; label: string }[];
  label: string;
}) {
  const uid = useId();
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    for (const item of items) {
      const node = document.getElementById(item.id);
      if (node) seen.observe(node);
    }
    return () => seen.disconnect();
  }, [items]);

  return (
    <nav className="section-nav" aria-label={label}>
      <div className="tablist neu">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="tab"
            aria-current={item.id === active ? "true" : undefined}
            onClick={() => setActive(item.id)}
          >
            {item.id === active && (
              <m.span
                layoutId={`${uid}-indicator`}
                className="tab-indicator"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
