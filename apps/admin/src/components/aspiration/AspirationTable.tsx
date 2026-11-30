import { Link } from "react-router-dom";
// Style
import "./AspirationTable.css";
// Components
import { Badge, Table } from "@/components";
// Utils
import { formatDateTime, type AdminAspirationRow } from "@/lib";
import { ASPIRATION_STATUS_LABEL, ASPIRATION_STATUS_TONE } from "@/types";

type AspirationTableProps = {
  rows: ReadonlyArray<AdminAspirationRow>;
};

export function AspirationTable({ rows }: AspirationTableProps) {
  return (
    <Table caption="Daftar aspirasi">
      <thead>
        <tr>
          <th>Kode</th>
          <th>Pengirim</th>
          <th>Wilayah dan kategori</th>
          <th>Status</th>
          <th>Diterima</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>
              <Link
                to={`/aspirasi/${row.id}`}
                className="aspiration-table__code"
              >
                {row.code}
              </Link>
            </td>
            <td>{row.name}</td>
            <td>
              {row.regency}
              <span className="aspiration-table__sub">{row.category}</span>
            </td>
            <td>
              <Badge tone={ASPIRATION_STATUS_TONE[row.status]}>
                {ASPIRATION_STATUS_LABEL[row.status]}
              </Badge>
            </td>
            <td className="aspiration-table__date">
              {formatDateTime(row.createdAt)}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
