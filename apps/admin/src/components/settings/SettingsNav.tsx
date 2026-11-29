import { NavLink } from "react-router-dom";
// Style
import "./SettingsNav.css";

type SettingsNavProps = {
  items: ReadonlyArray<{ slug: string; label: string }>;
};

export function SettingsNav({ items }: SettingsNavProps) {
  return (
    <nav className="settings-nav tabs" aria-label="Bagian pengaturan">
      {items.map((item) => (
        <NavLink
          key={item.slug}
          to={`/pengaturan/${item.slug}`}
          className="tabs__tab"
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
