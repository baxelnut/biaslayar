import type { ReactNode } from "react";
// Style
import "./AdminPage.css";
// Components
import { Container } from "@/components";

type AdminPageProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  size?: "default" | "narrow" | "wide";
  children: ReactNode;
};

export function AdminPage({
  title,
  description,
  actions,
  size,
  children,
}: AdminPageProps) {
  return (
    <Container size={size} className="admin-page">
      <div className="admin-page__head">
        <div className="admin-page__titles">
          <h1 className="admin-page__title">{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {actions && <div className="admin-page__actions">{actions}</div>}
      </div>
      {children}
    </Container>
  );
}
