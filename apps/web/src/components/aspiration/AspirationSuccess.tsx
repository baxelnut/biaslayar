import { Link } from "react-router-dom";
// Style
import "./AspirationSuccess.css";
// Components
import { Alert, Button, Panel, buttonClass } from "@/components";

type AspirationSuccessProps = {
  code: string;
  trackHref: string;
  onCopy: () => void;
  onReset: () => void;
};

export function AspirationSuccess({
  code,
  trackHref,
  onCopy,
  onReset,
}: AspirationSuccessProps) {
  return (
    <Panel
      title="Aspirasi Anda telah diterima"
      description="Simpan kode pelacakan berikut untuk memantau status penanganan."
    >
      <p className="aspiration-success__code">{code}</p>
      <div className="stack row">
        <Button onClick={onCopy}>Salin kode</Button>
        <Link to={trackHref} className={buttonClass({ variant: "secondary" })}>
          Lacak aspirasi
        </Link>
        <Button variant="ghost" onClick={onReset}>
          Kirim aspirasi lain
        </Button>
      </div>
      <Alert tone="info">
        Kode ini tidak dapat dipulihkan jika hilang. Simpan di tempat yang aman.
      </Alert>
    </Panel>
  );
}
