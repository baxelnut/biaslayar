// Style
import "./TrackResult.css";
// Components
import { Badge, InfoCard, Panel, Timeline } from "@/components";
// Utils
import { formatDateTime } from "@/lib";
import { ASPIRATION_STATUS_LABEL, ASPIRATION_STATUS_TONE } from "@/types";
import { ASPIRATION_STATUS_HINT } from "@/data/aspiration";
import type { TrackedAspiration } from "@/lib/aspiration";

type TrackResultProps = {
  item: TrackedAspiration;
};

export function TrackResult({ item }: TrackResultProps) {
  const history = item.timeline.map((entry, index) => ({
    id: String(index),
    period: formatDateTime(entry.at),
    title: ASPIRATION_STATUS_LABEL[entry.status],
  }));

  return (
    <div className="track-result">
      <InfoCard
        kicker="Aspirasi"
        title={item.code}
        rows={[
          { label: "Kabupaten atau kota", value: item.regency },
          { label: "Kategori", value: item.category },
          { label: "Diterima", value: formatDateTime(item.createdAt) },
          {
            label: "Pembaruan terakhir",
            value: formatDateTime(item.statusUpdatedAt),
          },
        ]}
      />
      <Panel
        title="Status penanganan"
        description={ASPIRATION_STATUS_HINT[item.status]}
      >
        <Badge tone={ASPIRATION_STATUS_TONE[item.status]}>
          {ASPIRATION_STATUS_LABEL[item.status]}
        </Badge>
        {history.length > 0 && <Timeline items={history} />}
      </Panel>
    </div>
  );
}
