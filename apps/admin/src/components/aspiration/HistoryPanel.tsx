// Style
import "./HistoryPanel.css";
// Components
import { Panel, Timeline } from "@/components";
// Utils
import { formatDateTime, type AspirationHistoryEntry } from "@/lib";
import { ASPIRATION_STATUS_LABEL } from "@/types";

type HistoryPanelProps = {
  entries: ReadonlyArray<AspirationHistoryEntry>;
};

function subtitle(entry: AspirationHistoryEntry) {
  const origin =
    entry.from === null
      ? "Diterima melalui formulir situs"
      : entry.by || "Staf";
  return entry.note ? `${origin}: ${entry.note}` : origin;
}

export function HistoryPanel({ entries }: HistoryPanelProps) {
  const items = entries.map((entry) => ({
    id: String(entry.id),
    period: formatDateTime(entry.at),
    title: ASPIRATION_STATUS_LABEL[entry.to],
    subtitle: subtitle(entry),
  }));

  return (
    <Panel title="Riwayat status">
      {items.length === 0 ? (
        <p className="muted">Belum ada riwayat.</p>
      ) : (
        <Timeline items={items} />
      )}
    </Panel>
  );
}
