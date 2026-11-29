import { Link } from "react-router-dom";
// Style
import "./PressTable.css";
// Components
import { Badge, Table } from "@/components";
// Utils
import { formatDate, getDisplayStatus, type AdminPressRow } from "@/lib";

type PressTableProps = {
  rows: ReadonlyArray<AdminPressRow>;
};

export function PressTable({ rows }: PressTableProps) {
  return (
    <Table caption="Daftar siaran pers">
      <thead>
        <tr>
          <th>Judul</th>
          <th>Berita terkait</th>
          <th>Status</th>
          <th>Tanggal rilis</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const status = getDisplayStatus(row.status, row.publishedAt);
          return (
            <tr key={row.id}>
              <td>
                <Link
                  to={`/siaran-pers/${row.id}`}
                  className="press-table__link"
                >
                  {row.title}
                </Link>
              </td>
              <td>{row.newsTitle ?? "Tidak terkait"}</td>
              <td>
                <Badge tone={status.tone}>{status.label}</Badge>
              </td>
              <td className="press-table__date">
                {formatDate(row.releaseDate)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
}
