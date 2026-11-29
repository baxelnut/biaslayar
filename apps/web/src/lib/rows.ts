// Components
import type { InfoRow } from "@/components";

export function compactRows(
  entries: ReadonlyArray<InfoRow | false | null | undefined | "">,
): InfoRow[] {
  return entries.filter((entry): entry is InfoRow => Boolean(entry));
}
