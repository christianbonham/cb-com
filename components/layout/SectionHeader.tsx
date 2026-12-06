import type React from "react";
import type { PropsWithChildren } from "react";
import css from "./SectionHeader.module.css";

interface ISectionHeaderProps {
  children?: React.ReactNode;
  className?: string;
}

export default function SectionHeader(
  props: PropsWithChildren<ISectionHeaderProps>,
) {
  const { className = "", children } = props;
  return (
    <div className={`${css.root} ${className}`}>
      <h4>{children}</h4>
    </div>
  );
}
