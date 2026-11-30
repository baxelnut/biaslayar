// Utils
import type { StaffRole } from "@biaslayar/types";

export const CONTENT_ROLES: ReadonlyArray<StaffRole> = ["admin", "editor"];
export const ASPIRATION_ROLES: ReadonlyArray<StaffRole> = ["admin", "aspirasi"];

export function canAccess(role: StaffRole, allowed: ReadonlyArray<StaffRole>) {
  return role === "admin" || allowed.includes(role);
}
