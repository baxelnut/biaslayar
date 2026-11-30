export const PRIVACY_UPDATED = "30 November 2026";

export const RETENTION_TEXT =
  "Data aspirasi disimpan selama diperlukan untuk menindaklanjuti aspirasi dan sesuai jangka waktu penyimpanan yang ditetapkan kantor. Setelah itu data dihapus atau dianonimkan.";

export type PrivacySection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export const PRIVACY_SECTIONS: ReadonlyArray<PrivacySection> = [
  {
    heading: "Pengendali data",
    paragraphs: [
      "Situs ini adalah situs resmi jabatan publik Bias Layar, S.H., Anggota DPR RI dan MPR RI dari Kalimantan Tengah. Kantor Bias Layar, S.H. bertindak sebagai pengendali data pribadi yang Anda kirimkan melalui kanal aspirasi.",
    ],
  },
  {
    heading: "Data yang kami kumpulkan",
    paragraphs: [
      "Saat Anda menyampaikan aspirasi, kami mengumpulkan data berikut:",
    ],
    items: [
      "Nama Anda.",
      "Kabupaten atau kota dan kategori aspirasi.",
      "Isi aspirasi yang Anda tulis.",
      "Kontak berupa email atau nomor telepon, hanya jika Anda mengisinya secara sukarela.",
      "Waktu dan versi persetujuan yang Anda berikan.",
      "Kode sidik perangkat yang diturunkan dari alamat IP, bukan alamat IP asli, untuk mencegah penyalahgunaan formulir.",
    ],
  },
  {
    heading: "Data yang sebaiknya tidak dikirim",
    paragraphs: [
      "Mohon tidak mencantumkan nomor identitas, nomor rekening, atau data sensitif lainnya pada isi aspirasi.",
    ],
  },
  {
    heading: "Tujuan pemrosesan",
    items: [
      "Mencatat, menyaring, dan meneruskan aspirasi kepada pihak yang berwenang.",
      "Menindaklanjuti aspirasi dan memperbarui status penanganannya.",
      "Menyusun ringkasan statistik yang bersifat agregat dan tidak memuat identitas pengirim.",
      "Mencegah spam dan penyalahgunaan formulir.",
    ],
  },
  {
    heading: "Dasar pemrosesan",
    paragraphs: [
      "Pemrosesan data pribadi dilakukan berdasarkan persetujuan Anda, yang diberikan dengan mencentang pernyataan persetujuan pada formulir aspirasi, sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi.",
    ],
  },
  {
    heading: "Akses dan keamanan",
    paragraphs: [
      "Data aspirasi hanya dapat dilihat oleh staf yang berwenang dan tidak ditampilkan di situs publik. Informasi yang tampil secara publik, seperti jumlah aspirasi per status dan halaman pelacakan, tidak memuat nama maupun kontak pengirim.",
      "Data dikirim melalui koneksi terenkripsi (HTTPS) dan disimpan pada infrastruktur dengan pembatasan akses.",
    ],
  },
  {
    heading: "Penyedia layanan",
    paragraphs: [
      "Untuk menjalankan situs ini kami menggunakan penyedia infrastruktur penyimpanan dan hosting, serta layanan verifikasi keamanan Cloudflare Turnstile untuk membedakan pengguna dari program otomatis. Penyedia layanan memproses data hanya untuk menjalankan fungsi tersebut. Kami tidak menjual atau membagikan data aspirasi Anda untuk keperluan iklan.",
    ],
  },
  {
    heading: "Masa penyimpanan",
    paragraphs: [RETENTION_TEXT],
  },
  {
    heading: "Hak Anda",
    paragraphs: [
      "Anda berhak meminta akses, perbaikan, atau penghapusan data pribadi Anda, serta menarik persetujuan pemrosesan, sesuai ketentuan peraturan perundang-undangan. Untuk mengajukan permintaan, hubungi kantor melalui halaman Kontak dan sertakan kode pelacakan aspirasi Anda.",
    ],
  },
  {
    heading: "Perubahan kebijakan",
    paragraphs: [
      "Kebijakan ini dapat diperbarui. Versi terbaru selalu tersedia di halaman ini, dan tanggal pembaruan tercantum di bagian atas.",
    ],
  },
];
