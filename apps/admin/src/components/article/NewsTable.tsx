import { Link } from "react-router-dom";
// Style
import "./NewsTable.css";
// Components
import { Badge, Table } from "@/components";
// Utils
import { formatDate, getDisplayStatus, type AdminNewsRow } from "@/lib";
import { NEWS_KIND_LABEL } from "@/types";

type NewsTableProps = {
  rows: ReadonlyArray<AdminNewsRow>;
};

export function NewsTable({ rows }: NewsTableProps) {
  return (
    <Table caption="Daftar konten">
      <thead>
        <tr>
          <th>Judul</th>
          <th>Jenis</th>
          <th>Status</th>
          <th>Tanggal</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const status = getDisplayStatus(row.status, row.publishedAt);
          return (
            <tr key={row.id}>
              <td>
                <Link to={`/berita/${row.id}`} className="news-table__link">
                  {row.title}
                </Link>
                <span className="news-table__slug">/{row.slug}</span>
              </td>
              <td>
                {NEWS_KIND_LABEL[row.kind]}
                {row.categoryName && (
                  <span className="news-table__slug">{row.categoryName}</span>
                )}
              </td>
              <td>
                <Badge tone={status.tone}>{status.label}</Badge>
              </td>
              <td className="news-table__date">
                {formatDate(row.publishedAt ?? row.updatedAt)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
}
