import { inline } from "@/lib/inline";
import css from "./Summary.module.css";

export default function Impact({ items }: { items: string[] }) {
  return (
    <>
      <h3 className={css.impactHeader}>Selected Impact</h3>
      <ul className={css.impact}>
        {items.map((item) => (
          <li key={item}>{inline(item)}</li>
        ))}
      </ul>
    </>
  );
}
