export function toParagraphs(value?: string) {
  return (value ?? "")
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}
