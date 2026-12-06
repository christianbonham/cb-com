import type { ReactNode } from "react";
import GridItem from "../layout/GridItem";
import SectionHeader from "../layout/SectionHeader";
import css from "./Education.module.css";

interface IEducationProps {
  children?: ReactNode;
  header: string;
  className?: string;
}

export default function Education(props: IEducationProps) {
  return (
    <GridItem className={props.className}>
      <SectionHeader>{props.header}</SectionHeader>
      <div className={css.root}>{props.children}</div>
    </GridItem>
  );
}
