import type { ReactNode } from "react";
import css from "./Summary.module.css";

export default function LeadIn(props: { children: ReactNode }) {
  return <h2 className={css.leadin}>{props.children}</h2>;
}
