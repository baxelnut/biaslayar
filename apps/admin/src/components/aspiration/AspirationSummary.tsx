// Style
import "./AspirationSummary.css";
// Components
import { InfoCard, Panel, type InfoRow } from "@/components";
// Utils
import { formatDateTime, type AspirationDetail } from "@/lib";

type AspirationSummaryProps = {
  item: AspirationDetail;
};

export function AspirationSummary({ item }: AspirationSummaryProps) {
  const rows: InfoRow[] = [
    { label: "Nama", value: item.name },
    { label: "Kontak", value: item.contact ?? "Tidak dicantumkan" },
    { label: "Kabupaten atau kota", value: item.regency },
    { label: "Kategori", value: item.category },
    { label: "Diterima", value: formatDateTime(item.createdAt) },
    {
      label: "Persetujuan data",
      value: `${formatDateTime(item.consentAt)} (versi ${item.consentVersion})`,
    },
  ];

  return (
    <div className="aspiration-summary">
      <InfoCard kicker="Pengirim" title={item.code} rows={rows} />
      <Panel title="Isi aspirasi">
        <p className="aspiration-summary__message">{item.message}</p>
      </Panel>
    </div>
  );
}
