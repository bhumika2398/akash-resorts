import { iconFor } from "@/data/icons";
import { cn } from "@/lib/utils";
import Icon from "./Icon";

/** Names with their own icons, in a tidy grid. `row` keeps them on one flowing line. */
export default function IconList({ items, row }: { items: readonly string[]; row?: boolean }) {
  return (
    <ul className={cn("icons", row && "icons-row")}>
      {items.map((item) => (
        <li key={item}>
          <span>
            <Icon name={iconFor(item)} size={20} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
