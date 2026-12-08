import Icon, { type IconName } from "./Icon";

export interface Fact {
  icon: IconName;
  label: string;
  value: string;
}

/** The key facts, each with its icon. */
export default function FactTiles({ items }: { items: readonly Fact[] }) {
  return (
    <dl className="tiles">
      {items.map((item) => (
        <div key={item.label}>
          <Icon name={item.icon} size={22} />
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
