import type { ReactNode } from "react";

// Résumé wording marks emphasis as **bold**. Nothing else is interpreted.
export function inline(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: parts of one fixed string
      <strong key={i}>{part}</strong>
    ) : (
      part
    ),
  );
}
