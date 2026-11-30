type ErrorLike = { code?: string; message?: string; status?: number };

function read(error: unknown): ErrorLike {
  return typeof error === "object" && error !== null
    ? (error as ErrorLike)
    : {};
}

export function isUniqueViolation(error: unknown) {
  return read(error).code === "23505";
}

export function describeError(error: unknown) {
  const { code, message, status } = read(error);

  if (code === "23505")
    return "Data dengan nilai yang sama sudah ada. Ubah slug atau judulnya.";
  if (code === "42501" || code === "PGRST301" || message === "forbidden") {
    return "Anda tidak memiliki izin untuk tindakan ini.";
  }
  if (message === "not_found")
    return "Data tidak ditemukan atau sudah dihapus.";
  if (
    code === "invalid_credentials" ||
    message === "Invalid login credentials"
  ) {
    return "Email atau kata sandi salah.";
  }
  if (status === 429 || code === "over_request_rate_limit") {
    return "Terlalu banyak percobaan. Coba lagi beberapa saat lagi.";
  }
  if (message?.includes("Failed to fetch"))
    return "Koneksi bermasalah. Periksa jaringan Anda.";
  return "Terjadi kesalahan. Coba lagi.";
}
