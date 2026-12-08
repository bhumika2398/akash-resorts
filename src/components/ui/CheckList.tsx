import Icon, { type IconName } from "./Icon";

export default function CheckList({
  items,
  icon = "check",
}: {
  items: readonly string[];
  icon?: IconName;
}) {
  return (
    <ul className="checks">
      {items.map((item) => (
        <li key={item}>
          <Icon name={icon} size={18} />
          {item}
        </li>
      ))}
    </ul>
  );
}
