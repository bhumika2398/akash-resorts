import type { FaqItem } from "@/data/faq";

export default function Accordion({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="accordion">
      {items.map((item) => (
        <details key={item.question}>
          <summary>
            <h3>{item.question}</h3>
            <span className="accordion-icon neu" aria-hidden="true">
              +
            </span>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
