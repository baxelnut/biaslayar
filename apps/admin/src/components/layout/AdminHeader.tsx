import { NavLink } from "react-router-dom";
// Style
import "./AdminHeader.css";
// Components
import { Button, Container } from "@/components";
// Utils
import { cx } from "@/lib";

export type AdminNavLink = { label: string; to: string; end?: boolean };

type AdminHeaderProps = {
  items: ReadonlyArray<AdminNavLink>;
  name: string;
  role: string;
  signingOut: boolean;
  onSignOut: () => void;
};

export function AdminHeader({
  items,
  name,
  role,
  signingOut,
  onSignOut,
}: AdminHeaderProps) {
  return (
    <header className="admin-header on-dark">
      <Container className="admin-header__inner">
        <p className="admin-header__brand">
          Bias Layar <span className="admin-header__tag">Admin</span>
        </p>

        <nav className="admin-header__nav" aria-label="Navigasi admin">
          <ul className="admin-header__list">
            {items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cx("admin-header__link", isActive && "is-active")
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="admin-header__user">
          <div className="admin-header__who">
            <span className="admin-header__name">{name}</span>
            <span className="admin-header__role">{role}</span>
          </div>
          <Button
            variant="inverse"
            size="sm"
            loading={signingOut}
            onClick={onSignOut}
          >
            Keluar
          </Button>
        </div>
      </Container>
    </header>
  );
}
