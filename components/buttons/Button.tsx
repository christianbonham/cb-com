import Link from "next/link";
import type { ReactNode } from "react";
import { getClassName } from "@/lib/css";
import css from "./Button.module.css";

export interface IButtonProps {
  children?: ReactNode;
  className?: string;
  href: string;
  label: string;
}

export default function Button(props: IButtonProps) {
  const { children, className, href, label } = props;
  return (
    <Link
      className={getClassName(css.root, className)}
      href={href}
      aria-label={label}
      title={label}
    >
      {children}
    </Link>
  );
}
