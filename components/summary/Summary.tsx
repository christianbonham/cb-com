import type { ReactNode } from "react";
import LeadIn from "./LeadIn";
import css from "./Summary.module.css";

interface ISummaryProps {
  leadin?: string;
  children?: ReactNode;
}

export default function Summary(props: ISummaryProps) {
  const { leadin, children } = props;
  return (
    <section className={css.summary}>
      {leadin && <LeadIn>{leadin}</LeadIn>}
      <div className={css.text}>{children}</div>
    </section>
  );
}
