// Utils
import { ASPIRATION_STATUSES, ASPIRATION_STATUS_LABEL } from "@/types";

export const NOTE_MAX = 2000;
export const EXPORT_BATCH = 1000;
export const EXPORT_MAX_ROWS = 5000;

export const STATUS_FILTER_OPTIONS = [
  { value: "", label: "Semua status" },
  ...ASPIRATION_STATUSES.map((status) => ({
    value: status,
    label: ASPIRATION_STATUS_LABEL[status],
  })),
];

export const STATUS_CHANGE_OPTIONS = ASPIRATION_STATUSES.map((status) => ({
  value: status,
  label: ASPIRATION_STATUS_LABEL[status],
}));
