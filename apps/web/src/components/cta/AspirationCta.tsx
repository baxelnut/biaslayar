import { Link } from "react-router-dom";
// Style
import "./AspirationCta.css";
// Components
import { CtaBand, buttonClass } from "@/components";

export function AspirationCta() {
  return (
    <CtaBand
      kicker="Aspirasi"
      title="Sampaikan aspirasi Anda"
      description="Setiap aspirasi dicatat dan ditinjau oleh staf."
      action={
        <Link to="/aspirasi" className={buttonClass({ size: "lg" })}>
          Sampaikan Aspirasi
        </Link>
      }
    />
  );
}
