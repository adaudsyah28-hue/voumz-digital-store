export type CategoryId = 'semua' | 'website' | 'desain' | 'tugas-it' | 'konten' | 'gaming';
export type ToneId = 'violet' | 'cyan' | 'emerald';

export interface ServiceItem {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'semua'>;
  categoryLabel: string;
  duration: string;
  summary: string;
  features: string[];
  priceFrom: number;
  unitLabel?: string;
  isHourly?: boolean;
  isFeatured?: boolean;
  badgeText?: string;
  tone: ToneId;
  accentColor: string;
  accentBg: string;
  detailLabel: string;
  detailPlaceholder: string;
  helperTip: string;
  accountFieldLabel?: string;
  accountFieldPlaceholder?: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  subtitle: string;
}

export interface Testimonial {
  id: string;
  name: string;
  roleOrCity: string;
  servicePurchased: string;
  comment: string;
  rating: number;
  verifiedDate: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STORE_CONTACT = {
  brandName: 'VOUMZ DIGITAL STORE',
  whatsappNumber: '6281387865973',
  whatsappDisplay: '0813-8786-5973',
  instagramUrl: 'https://instagram.com/voumzdigitalstore',
  instagramHandle: '@voumzdigitalstore',
  tiktokUrl: 'https://tiktok.com/@voumzdigitalstore',
  tiktokHandle: '@voumzdigitalstore',
};

export const HERO_STATS = [
  { value: '150+', label: 'Project & Order Selesai' },
  { value: '4.9/5', label: 'Rating Pelanggan' },
  { value: '< 5 Menit', label: 'Respon Admin' },
];

/**
 * Format angka Rupiah rapi tanpa spasi terpotong.
 * Menggunakan non-breaking space (\u00A0) agar "Rp 5.000" tidak pernah pecah baris.
 */
export function formatRupiah(amount: number): string {
  const formatted = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `Rp\u00A0${formatted}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'semua', label: 'Semua Layanan' },
  { id: 'website', label: 'Website' },
  { id: 'desain', label: 'Desain' },
  { id: 'tugas-it', label: 'Tugas IT' },
  { id: 'konten', label: 'Konten' },
  { id: 'gaming', label: 'Gaming' },
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'qris', name: 'QRIS', subtitle: 'Semua Bank & E-Wallet' },
  { id: 'dana', name: 'DANA', subtitle: 'Bebas ribet' },
  { id: 'ovo', name: 'OVO', subtitle: 'Transfer cepat' },
  { id: 'gopay', name: 'GoPay', subtitle: 'Verifikasi cepat' },
  { id: 'shopeepay', name: 'ShopeePay', subtitle: 'Konfirmasi admin' },
  { id: 'bank', name: 'Transfer Bank', subtitle: 'Detail via WhatsApp' },
];

/**
 * SELURUH 7 layanan resmi dari https://nexadigitalstore.netlify.app/
 * Urutan dioptimalkan untuk Bento Grid 3 kolom (3 baris penuh tanpa ruang kosong):
 * Row 1: Web Dagangan / Katalog (span 2) + Web Portofolio (span 1)
 * Row 2: Desain Poster (span 1) + Desain Logo (span 1) + Tugas Cisco (span 1)
 * Row 3: Buat Animasi (span 1) + Joki AFK Roblox (span 2)
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'katalog',
    name: 'Jasa Web Dagangan / Katalog',
    category: 'website',
    categoryLabel: 'Website',
    duration: '2–5 hari',
    summary: 'Landing page toko online atau katalog produk yang rapi.',
    features: ['Tampilan katalog produk', 'Checkout langsung ke WhatsApp', 'Nyaman dibuka di HP'],
    priceFrom: 50000,
    isFeatured: true,
    badgeText: '🔥 Terlaris',
    tone: 'violet',
    accentColor: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    detailLabel: 'Detail Toko & Jumlah Produk',
    detailPlaceholder: 'Contoh: Katalog makanan ringan sekitar 12 produk, checkout langsung ke WA toko.',
    helperTip: 'Siapkan daftar nama produk, harga, dan foto jika sudah ada untuk dikirim di WhatsApp.',
  },
  {
    id: 'porto',
    name: 'Jasa Web Portofolio',
    category: 'website',
    categoryLabel: 'Website',
    duration: '2–5 hari',
    summary: 'Website CV dan profil pribadi yang modern.',
    features: ['Responsif di HP dan laptop', 'Gratis deploy online', 'Revisi tampilan'],
    priceFrom: 35000,
    tone: 'cyan',
    accentColor: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    detailLabel: 'Detail Kebutuhan / Konsep Web',
    detailPlaceholder: 'Contoh: Web portofolio siswa RPL, warna gelap, isi biodata, skill, dan 3 proyek.',
    helperTip: 'Harga akhir menyesuaikan jumlah bagian/halaman dan dikonfirmasi admin sebelum pengerjaan.',
  },
  {
    id: 'poster',
    name: 'Joki Desain Poster',
    category: 'desain',
    categoryLabel: 'Desain',
    duration: '1–2 hari',
    summary: 'Poster tugas sekolah/kuliah, event, atau promosi jualan.',
    features: ['Hasil HD siap cetak', 'Bisa request konsep', 'Cocok untuk event dan promo'],
    priceFrom: 10000,
    tone: 'cyan',
    accentColor: '#22D3EE',
    accentBg: 'rgba(34, 211, 238, 0.13)',
    detailLabel: 'Konsep, Teks & Ukuran Poster',
    detailPlaceholder: 'Contoh: Poster promo bazar sekolah ukuran A4, nuansa gelap modern, deadline besok malam.',
    helperTip: 'Cantumkan ukuran (A4/A3/IG Story), isi teks utama, dan referensi warna bila ada.',
  },
  {
    id: 'logo',
    name: 'Joki Desain Logo',
    category: 'desain',
    categoryLabel: 'Desain',
    duration: '1–2 hari',
    summary: 'Logo simpel dan ikonik untuk olshop, tim esport, atau brand.',
    features: ['PNG transparan', 'JPG HD', 'Gratis revisi'],
    priceFrom: 15000,
    tone: 'violet',
    accentColor: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.13)',
    detailLabel: 'Nama Brand & Gaya Logo',
    detailPlaceholder: 'Contoh: Nama olshop "Kopi Senja", gaya minimalis monokrom, butuh PNG transparan.',
    helperTip: 'Ceritakan nama brand/tim, nuansa warna, serta gaya yang diinginkan (simpel, esport, dll.).',
  },
  {
    id: 'cisco',
    name: 'Joki Tugas Cisco',
    category: 'tugas-it',
    categoryLabel: 'Tugas IT',
    duration: '1–2 hari',
    summary: 'Bantuan simulasi jaringan Cisco Packet Tracer.',
    features: ['LAN, VLAN, Routing, DHCP', 'File .pkt dan screenshot hasil', 'Penjelasan singkat'],
    priceFrom: 15000,
    tone: 'emerald',
    accentColor: '#34D399',
    accentBg: 'rgba(52, 211, 153, 0.13)',
    detailLabel: 'Detail Topologi / Soal Tugas',
    detailPlaceholder: 'Contoh: Konfigurasi 2 router, 3 switch, VLAN & DHCP server di Packet Tracer.',
    helperTip: 'Anda juga dapat mengirimkan file soal PDF/foto topologi langsung melalui chat WhatsApp admin.',
  },
  {
    id: 'animasi',
    name: 'Jasa Buat Animasi',
    category: 'konten',
    categoryLabel: 'Konten',
    duration: '2–5 hari',
    summary: 'Video animasi Roblox atau TheoTown kualitas HD.',
    features: ['Siap upload', 'YouTube Shorts dan TikTok', 'Bisa untuk tugas'],
    priceFrom: 25000,
    tone: 'violet',
    accentColor: '#A78BFA',
    accentBg: 'rgba(167, 139, 250, 0.13)',
    detailLabel: 'Tema, Game & Durasi Video',
    detailPlaceholder: 'Contoh: Animasi Roblox format vertikal untuk YouTube Shorts durasi 30 detik.',
    helperTip: 'Sebutkan pilihan game (Roblox / TheoTown), rasio video (Shorts/TikTok atau landscape), dan alur cerita.',
  },
  {
    id: 'afk',
    name: 'Joki AFK Roblox',
    category: 'gaming',
    categoryLabel: 'Gaming',
    duration: 'sesuai jam pesanan',
    summary: 'Standby AFK untuk grind dan farming: Blox Fruits, Pet Simulator, Anime Defenders, dan lainnya.',
    features: ['Tanpa script atau exploit', 'Anti-disconnect', 'Laporan berkala'],
    priceFrom: 5000,
    unitLabel: 'jam',
    isHourly: true,
    isFeatured: true,
    badgeText: '🔥 Terlaris',
    tone: 'emerald',
    accentColor: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    accountFieldLabel: 'Nama Game & Username Roblox',
    accountFieldPlaceholder: 'Contoh: Blox Fruits — @usernameRoblox',
    detailLabel: 'Target Grind / Catatan Sesi',
    detailPlaceholder: 'Contoh: Farming beli item / level di private server, mulai malam ini jam 20.00.',
    helperTip: 'Jangan pernah berikan password email. Pertahankan verifikasi 2 langkah di email dan ganti password Roblox setelah sesi selesai.',
  },
];

export const BENEFITS = [
  {
    id: 'manual',
    title: 'Dikerjakan manual & rapi',
    description: 'Dibuat sesuai permintaan dan dicek sebelum dikirim.',
  },
  {
    id: 'price',
    title: 'Harga ramah pelajar',
    description: 'Mulai Rp\u00A05.000, pas untuk kantong pelajar.',
  },
  {
    id: 'response',
    title: 'Admin fast response',
    description: 'Tanya dan diskusi langsung lewat WhatsApp.',
  },
  {
    id: 'payment',
    title: 'Pembayaran lengkap',
    description: 'QRIS, DANA, OVO, GoPay, ShopeePay, dan transfer bank.',
  },
];

export const ORDER_STEPS = [
  {
    number: '1',
    title: 'Pilih layanan',
    description: 'Pilih layanan yang kamu butuhkan (bisa satu atau digabung), lalu pesan ke WhatsApp.',
  },
  {
    number: '2',
    title: 'Kirim detail & bayar',
    description: 'Jelaskan kebutuhan dan deadline, sepakati harga, lalu bayar.',
  },
  {
    number: '3',
    title: 'Terima hasil beres',
    description: 'File, link, atau laporan dikirim lewat WhatsApp.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Raka Pratama',
    roleOrCity: 'Siswa SMK RPL · Bandung',
    servicePurchased: 'Jasa Web Portofolio & Joki Tugas Cisco',
    comment: 'Web portofolio langsung jadi responsif dan sudah di-deploy online. Tugas VLAN di Cisco Packet Tracer juga lengkap dengan file .pkt dan penjelasan singkat.',
    rating: 5,
    verifiedDate: '12 Des 2026',
  },
  {
    id: 't2',
    name: 'Salsa Putri',
    roleOrCity: 'Pemilik Olshop · Surabaya',
    servicePurchased: 'Jasa Web Dagangan / Katalog & Desain Logo',
    comment: 'Tampilan katalog produknya rapi dan checkout langsung masuk ke WhatsApp toko saya. Logo juga dapat PNG transparan HD dan revisi dibantu cepat.',
    rating: 5,
    verifiedDate: '8 Des 2026',
  },
  {
    id: 't3',
    name: 'Dimas K.',
    roleOrCity: 'Pelajar · Jakarta',
    servicePurchased: 'Jasa Buat Animasi & Joki AFK Roblox',
    comment: 'Animasi Roblox kualitas HD siap upload ke Shorts. Sesi Joki AFK Blox Fruits juga lancar tanpa disconnect dan admin rutin kirim laporan progres.',
    rating: 5,
    verifiedDate: '2 Des 2026',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Berapa lama estimasi pengerjaannya?',
    answer: 'Perkiraan umum: poster dan logo 1–2 hari, tugas Cisco 1–2 hari, website 2–5 hari, animasi 2–5 hari. Lama pastinya tergantung tingkat kesulitan dan antrean, dan dikonfirmasi admin sebelum kamu bayar. Untuk AFK, durasi sesuai jam yang dipesan.',
  },
  {
    id: 'faq-2',
    question: 'Apakah akun saya aman saat joki AFK Roblox?',
    answer: 'Kami tidak memakai script atau exploit. Tetapi aturan Roblox melarang berbagi akun, jadi risiko pembatasan atau banned tetap ada dan tidak bisa kami jamin nol. Jangan pernah berikan password email, pertahankan verifikasi 2 langkah di email, dan ganti password Roblox setelah sesi selesai.',
  },
  {
    id: 'faq-3',
    question: 'Metode pembayaran apa saja yang tersedia?',
    answer: 'QRIS, DANA, OVO, GoPay, ShopeePay, dan transfer bank. Detail tujuan pembayaran diberikan admin lewat chat WhatsApp.',
  },
  {
    id: 'faq-4',
    question: 'Apakah harga bisa berubah?',
    answer: 'Harga yang tertera adalah harga mulai. Harga akhir mengikuti tingkat kesulitan dan disepakati sebelum dikerjakan.',
  },
];

export const LEGAL_DOCS = {
  terms: {
    title: 'Syarat & Ketentuan Layanan',
    updatedAt: 'Diperbarui Desember 2026',
    sections: [
      {
        heading: '1. Kesepakatan Harga & Estimasi',
        body: 'Harga yang tertera di katalog VOUMZ DIGITAL STORE merupakan harga mulai. Harga akhir serta estimasi waktu pengerjaan (poster/logo/tugas Cisco 1–2 hari, website/animasi 2–5 hari, atau sesuai jam untuk Joki AFK Roblox) disesuaikan tingkat kesulitan dan dikonfirmasi admin sebelum pembayaran.',
      },
      {
        heading: '2. Ketepatan Brief & Data Pesanan',
        body: 'Pembeli wajib memberikan detail kebutuhan yang jelas (konsep desain, teks, daftar produk katalog, file soal Packet Tracer, tema animasi, atau target sesi AFK) serta deadline di awal pemesanan agar hasil sesuai ekspektasi.',
      },
      {
        heading: '3. Ketentuan Khusus Joki AFK Roblox',
        body: 'Seluruh sesi dikerjakan tanpa script atau exploit. Namun karena aturan Roblox melarang berbagi akun, risiko pembatasan tetap ada dan tidak dapat dijamin nol. Pembeli wajib menjaga keamanan akun dengan tidak pernah memberikan password email, mengaktifkan verifikasi 2 langkah pada email, dan mengganti password Roblox setelah sesi selesai.',
      },
      {
        heading: '4. Revisi & Pengiriman Hasil',
        body: 'Revisi dilakukan sesuai kesepakatan awal pada masing-masing layanan (seperti tampilan web atau desain logo/poster). File akhir, tautan web yang sudah di-deploy, file .pkt Cisco, video HD, maupun laporan AFK dikirimkan langsung melalui WhatsApp admin.',
      },
    ],
  },
  warranty: {
    title: 'Kebijakan Garansi & Refund',
    updatedAt: 'Diperbarui Desember 2026',
    sections: [
      {
        heading: '1. Garansi Kesesuaian Hasil',
        body: 'Setiap layanan (Jasa Web Portofolio, Web Dagangan/Katalog, Desain Poster, Desain Logo, Tugas Cisco, Animasi, maupun Joki AFK Roblox) dicek sebelum dikirim. Bila terdapat kekurangan dari brief awal atau error teknis pada file/website, admin akan melakukan perbaikan sesuai ruang lingkup pesanan.',
      },
      {
        heading: '2. Prosedur Klaim & Perbaikan',
        body: 'Hubungi WhatsApp admin (0813-8786-5973) dengan melampirkan bukti pembayaran serta bagian yang perlu diperbaiki atau dicek kembali. Admin akan menindaklanjuti sesuai antrean pengerjaan.',
      },
      {
        heading: '3. Pengembalian Dana (Refund)',
        body: 'Refund penuh (100%) diberikan apabila pesanan belum mulai dikerjakan dan dibatalkan atas kesepakatan bersama, atau apabila admin tidak dapat menyelesaikan pesanan karena kendala internal. Pesanan digital yang sudah dikerjakan dan dikirim sesuai kesepakatan tidak dapat di-refund.',
      },
      {
        heading: '4. Pengecualian',
        body: 'Garansi tidak mencakup perubahan konsep besar di luar brief yang telah disepakati, ataupun risiko kebijakan pihak ketiga (seperti pembatasan akun akibat aturan berbagi akun pada Roblox).',
      },
    ],
  },
};
