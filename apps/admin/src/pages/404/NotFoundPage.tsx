import { Link } from "react-router-dom";
// Style
import "./NotFoundPage.css";
// Components
import { AdminPage, buttonClass } from "@/components";

export default function NotFoundPage() {
  return (
    <AdminPage
      title="Halaman tidak ditemukan"
      description="Alamat yang Anda tuju tidak tersedia."
    >
      <title>Tidak ditemukan | Admin Bias Layar</title>
      <div>
        <Link to="/" className={buttonClass()}>
          Kembali ke dashboard
        </Link>
      </div>
    </AdminPage>
  );
}
