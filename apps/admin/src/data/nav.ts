// Utils
import type { StaffRole } from "@biaslayar/types";

export type AdminNavItem = {
  label: string;
  to: string;
  end?: boolean;
  roles: ReadonlyArray<StaffRole>;
};

export const ADMIN_NAV: ReadonlyArray<AdminNavItem> = [
  {
    label: "Dashboard",
    to: "/",
    end: true,
    roles: ["admin", "editor", "aspirasi"],
  },
  { label: "Berita", to: "/berita", roles: ["admin", "editor"] },
];
