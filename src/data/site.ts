// Copy mengikuti "Naskah Landing Page NataAlur ERP" (cakupan fitur NataAlur ERP v0.22.0).
export const site = {
  name: 'NataAlur',
  url: 'https://nataalur.my.id',
  title: 'Aplikasi ERP untuk Workshop, Toko & Gudang | NataAlur',
  description:
    'Aplikasi ERP berbasis web untuk konveksi, toko multi outlet, dan distributor: pesanan, kasir, stok antar gudang, produksi, faktur, dan gaji dalam satu data.',
  tagline: 'Menata Alur, Menguatkan Usaha.',
  // Email kontak resmi. Bisa ditimpa lewat PUBLIC_CONTACT_EMAIL.
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || 'natasolusi@proton.me',
  // Endpoint formulir. Kosong → dikirim lewat FormSubmit ke alamat email di atas.
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '',
};

/** Usaha yang memakai NataAlur (logo dipasang atas persetujuan pemilik situs). */
export const clients = [
  {
    name: 'CV. Berkah Abadi Creative',
    url: 'https://www.bacatribut.com/',
    logo: '/assets/klien/bac.webp',
    width: 483,
    height: 160,
  },
];

export type IconName =
  | 'package' | 'factory' | 'cart' | 'receipt' | 'wallet' | 'qr' | 'truck' | 'chart'
  | 'pin' | 'activity' | 'coins' | 'arrow' | 'check' | 'chevron' | 'menu' | 'x'
  | 'server' | 'cloud' | 'migrate' | 'shirt' | 'store' | 'wrench' | 'clipboard'
  | 'shield' | 'database' | 'message' | 'search' | 'layers' | 'inbox' | 'clipcheck'
  | 'book' | 'users' | 'lock' | 'up' | 'mail' | 'route' | 'building' | 'bell' | 'plus';

export interface Feature {
  id: string;
  name: string;
  /** Ringkasan pendek untuk menu. */
  short: string;
  /** Teks lengkap dari naskah. HTML terbatas: <strong>, <code>. */
  desc: string;
  icon: IconName;
  hue: string;
  links: string[];
}

export const features: Feature[] = [
  {
    id: 'penjualan',
    name: 'Pelanggan dan penjualan',
    short: 'Tindak lanjut, penawaran, dan pesanan.',
    desc: 'Lihat siapa yang terakhir menghubungi pelanggan, kapan harus menindaklanjuti, dan apa tanggapannya. Siapkan templat pesan dan target bulanan tim. Buat penawaran dari peluang yang sedang ditangani, lalu telusuri pesanan, pengiriman, dan faktur dari riwayat pelanggan.',
    icon: 'message',
    hue: '#D9822B',
    links: ['produksi', 'keuangan', 'laporan'],
  },
  {
    id: 'kasir',
    name: 'Produk dan kasir per outlet',
    short: 'Harga per outlet, barcode, dan shift.',
    desc: 'Atur produk, varian, harga, dan pilihan tambahan per outlet. Kasir dapat memindai barcode untuk memeriksa harga serta stok, lalu mencatat transaksi dalam shift. Untuk produk dengan resep POS, stok bahan berkurang saat penjualan lunas, dalam satuan yang dipakai gudang.',
    icon: 'store',
    hue: '#E0517A',
    links: ['stok', 'keuangan', 'sdm', 'laporan'],
  },
  {
    id: 'stok',
    name: 'Stok dan pembelian',
    short: 'Stok antargudang, opname, dan restok.',
    desc: 'Lihat stok siap, stok yang sudah dialokasikan untuk pesanan, dan stok dalam perjalanan antargudang. Telusuri posisi barang hingga rak/bin dan lot. Jalankan stok opname dengan lembar hitung Excel <code>.xls</code>, terima pemberitahuan stok minimum, dan lanjutkan kebutuhan restok ke pembelian pemasok.',
    icon: 'package',
    hue: '#154BA4',
    links: ['kasir', 'produksi', 'laporan'],
  },
  {
    id: 'produksi',
    name: 'Produksi, mutu, dan pengiriman',
    short: 'Perintah produksi, cek mutu, surat jalan.',
    desc: 'Susun daftar bahan, periksa kapasitas, dan bagi pekerjaan dengan perintah produksi. Catat hasil pemeriksaan sebelum barang dilepas. Buka <strong>Papan gudang</strong> untuk melihat pekerjaan yang perlu disiapkan, dikemas, dan dikirim. Cetak surat jalan, lalu tindak lanjuti retur atau klaim garansi dari transaksi asal.',
    icon: 'factory',
    hue: '#079F77',
    links: ['penjualan', 'stok', 'keuangan'],
  },
  {
    id: 'keuangan',
    name: 'Faktur dan keuangan',
    short: 'Termin, pembayaran, dan mutasi rekening.',
    desc: 'Buat faktur dengan termin atau tanggal jatuh tempo, lalu pantau pembayaran, uang muka, dan sisa tagihan. Catat penerimaan kas dan bank harian. Cocokkan pembayaran nontunai dengan mutasi rekening, termasuk penerimaan dari kasir.',
    icon: 'wallet',
    hue: '#7A5AF8',
    links: ['penjualan', 'kasir', 'produksi'],
  },
  {
    id: 'sdm',
    name: 'Jadwal kerja, absensi, dan gaji',
    short: 'Shift, QR absensi, dan slip gaji.',
    desc: 'Atur peran pegawai, outlet, dan shift. Pegawai dapat mencatat kehadiran melalui QR lokasi yang berlaku tanpa akun login untuk jalur tersebut. HR dapat meninjau komisi, bonus, tunjangan, serta potongan kasbon, mencatat pembayaran tunai atau transfer manual, dan menyediakan slip gaji PDF.',
    icon: 'users',
    hue: '#0E8FA3',
    links: ['kasir', 'penjualan'],
  },
  {
    id: 'laporan',
    name: 'Dashboard dan laporan',
    short: 'Hingga 30 jenis laporan dan Analisa Usaha.',
    desc: 'Bandingkan penjualan outlet, estimasi laba kotor POS, dan stok minimum dari ponsel atau desktop. Pilih hingga 30 jenis laporan penjualan sesuai izin. Laporan menampilkan tabel dan grafik serta dapat diunduh dalam format Excel <code>.xls</code>. Gunakan <strong>Analisa Usaha</strong> untuk melihat waktu ramai, proyeksi belanja stok, dan penilaian pelanggan yang perlu ditindaklanjuti.',
    icon: 'chart',
    hue: '#2C7BE5',
    links: ['penjualan', 'kasir', 'stok'],
  },
];

export const nav = [
  { label: 'Fitur', href: '#fitur' },
  { label: 'Alur kerja', href: '#alur-kerja' },
  { label: 'Pertanyaan umum', href: '#pertanyaan-umum' },
] as const;

export const workflows = [
  {
    id: 'workshop',
    name: 'Workshop atau konveksi pesanan',
    desc: 'Catat persetujuan desain, susun kebutuhan bahan, dan buat perintah kerja. Setelah pemeriksaan mutu, siapkan pengiriman dan terbitkan faktur berdasarkan barang yang diserahkan.',
    icon: 'wrench' as IconName,
  },
  {
    id: 'toko',
    name: 'Toko dengan beberapa outlet',
    desc: 'Kelola harga jual dan resep per outlet. Saat penjualan selesai, cek pemakaian bahan dan pantau barang yang mendekati batas minimum sebelum merencanakan restok.',
    icon: 'store' as IconName,
  },
  {
    id: 'distributor',
    name: 'Distributor dengan gudang pusat',
    desc: 'Pindahkan barang ke cabang, lacak jumlah dalam perjalanan, lalu konfirmasi penerimaan. Tim gudang melihat antrean berikutnya di Papan gudang sesuai lokasi kerjanya.',
    icon: 'truck' as IconName,
  },
];

export const faqs = [
  {
    q: 'Bisakah satu perusahaan mengelola beberapa cabang?',
    a: 'Bisa. Satu instalasi melayani satu perusahaan dengan banyak cabang, gudang, dan kasir. Setiap pengguna bekerja sesuai peran dan akses lokasinya.',
  },
  {
    q: 'Apakah NataAlur dapat digunakan di ponsel?',
    a: 'NataAlur berbasis web dan dapat dibuka melalui peramban di ponsel atau komputer. Pemindaian barcode dengan kamera mengikuti dukungan peramban. QR absensi dapat dibuka lewat kamera ponsel.',
  },
  {
    q: 'Apakah laporan dan dokumen bisa diunduh?',
    a: 'Laporan penjualan tersedia dalam Excel <code>.xls</code> sesuai izin. Dokumen seperti surat jalan, nota retur, dan slip gaji tersedia dalam PDF dari transaksi atau rekap terkait.',
  },
  {
    q: 'Bagaimana gaji dibayarkan?',
    a: 'Perusahaan membayar gaji secara tunai atau lewat transfer manual. Tim mencatat dan memverifikasi pembayarannya di NataAlur, lalu pegawai yang mendapat akses dapat melihat slip miliknya.',
  },
  {
    q: 'Di mana foto produk dan dokumen disimpan?',
    a: 'NataAlur dapat dipasang di server yang dikelola perusahaan. Admin dapat memilih penyimpanan privat lokal di server atau S3 untuk foto, dokumen, dan arsip laporan.',
  },
];
