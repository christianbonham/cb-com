import type { ReactNode } from "react";
import { getClassName } from "@/lib/css";
import styles from "./Layout.module.css";

interface IGridItemProps {
  children?: ReactNode;
  className?: string;
}

export default function GridItem(props: IGridItemProps) {
  return (
    <div className={getClassName(styles.gridItem, props.className)}>
      {props.children}
    </div>
  );
}
