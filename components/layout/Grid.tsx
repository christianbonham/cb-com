import type { PropsWithChildren, ReactNode } from "react";
import styles from "./Layout.module.css";

interface IGridProps {
  children?: ReactNode;
}

export default function Grid(props: PropsWithChildren<IGridProps>) {
  return <div className={styles.grid}>{props.children}</div>;
}
