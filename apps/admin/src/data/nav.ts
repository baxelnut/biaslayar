// Utils
import type { StaffRole } from "@/types";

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
  { label: "Aspirasi", to: "/aspirasi", roles: ["admin", "aspirasi"] },
  { label: "Berita", to: "/berita", roles: ["admin", "editor"] },
  { label: "Siaran Pers", to: "/siaran-pers", roles: ["admin", "editor"] },
  { label: "Pengaturan", to: "/pengaturan", roles: ["admin", "editor"] },
];
