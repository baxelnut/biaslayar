export const STAFF_ROLES = ["admin", "editor", "aspirasi"] as const;

export type StaffRole = (typeof STAFF_ROLES)[number];

export const STAFF_ROLE_LABEL: Record<StaffRole, string> = {
  admin: "Admin",
  editor: "Editor",
  aspirasi: "Pengelola Aspirasi",
};
