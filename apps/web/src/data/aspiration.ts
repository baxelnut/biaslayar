// Utils
import type { AspirationStatus } from "@biaslayar/types";

export const CONSENT_VERSION = "2026-11-v1";

export const NAME_LIMITS = { min: 2, max: 120 } as const;
export const MESSAGE_LIMITS = { min: 20, max: 3000 } as const;
export const CONTACT_MAX = 120;

export const TRACKING_CODE_PATTERN = /^ASP-[A-F0-9]{10}$/;

export const ASPIRATION_STATUS_HINT: Record<AspirationStatus, string> = {
  diterima: "Aspirasi sudah tercatat dan menunggu ditinjau staf.",
  diteruskan: "Aspirasi diteruskan kepada pihak atau instansi terkait.",
  ditindaklanjuti: "Aspirasi sedang dalam proses tindak lanjut.",
  selesai: "Proses penanganan aspirasi telah selesai.",
};

export const ASPIRATION_ERRORS: Record<string, string> = {
  consent_required: "Persetujuan pemrosesan data pribadi wajib diberikan.",
  invalid_name: "Nama belum sesuai. Periksa kembali isian Anda.",
  invalid_message: "Isi aspirasi belum sesuai. Periksa panjang teksnya.",
  invalid_contact: "Kontak terlalu panjang.",
  invalid_region: "Kabupaten atau kota tidak valid.",
  invalid_category: "Kategori tidak valid.",
  captcha_failed:
    "Verifikasi keamanan gagal. Selesaikan verifikasi lalu kirim kembali.",
  rate_limited:
    "Terlalu banyak aspirasi dari perangkat Anda. Coba lagi beberapa saat lagi.",
  network: "Koneksi bermasalah. Periksa jaringan Anda lalu coba lagi.",
  bad_request: "Permintaan tidak valid. Muat ulang halaman lalu coba lagi.",
  forbidden: "Permintaan ditolak. Muat ulang halaman lalu coba lagi.",
  server_error: "Aspirasi belum dapat dikirim. Coba lagi beberapa saat lagi.",
};
