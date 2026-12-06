export function getClassName(...classNames: (string | undefined)[]) {
  return classNames.filter(Boolean).join(" ");
}
