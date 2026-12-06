import type { PropsWithChildren, ReactNode } from "react";
import { getClassName } from "@/lib/css";
import css from "./RichText.module.css";

type TSizes = "D" | "S" | "M" | "L";

interface IRichTextProps {
  background?: string;
  className?: string;
  children?: ReactNode;
  padding?: boolean | TSizes;
}

const getPadding = (padding: boolean | TSizes) => {
  if (typeof padding === "boolean") {
    return padding ? css.pD : "";
  }
  switch (padding) {
    case "S":
      return css.pS;
    case "M":
      return css.pM;
    case "L":
      return css.pL;
    default:
      return css.pD;
  }
};

const getBackgroundClass = (background?: string) => {
  switch (background) {
    case "white":
      return css.white;
    default:
      return css.transparent;
  }
};

export default function RichText(props: PropsWithChildren<IRichTextProps>) {
  const { background, className = "", padding = false } = props;

  const rootClass = getClassName(
    css.root,
    className,
    getBackgroundClass(background),
    getPadding(padding),
  );
  return <div className={rootClass}>{props.children}</div>;
}
