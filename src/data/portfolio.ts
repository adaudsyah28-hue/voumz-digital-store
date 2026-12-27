export type PortfolioFilterId = 'semua' | 'website' | 'desain' | 'it-animasi';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioFilterId, 'semua'>;
  categoryLabel: string;
  meta: string;
  summary: string;
  description: string;
  specs: { label: string; value: string }[];
  deliverables: string[];
  duration: string;
  priceRef: string;
  serviceId: string;
  tone: 'violet' | 'cyan' | 'emerald';
  artworkType: 'web-toko' | 'poster-logo' | 'cisco' | 'animasi';
}

export const PORTFOLIO_FILTERS: { id: PortfolioFilterId; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'website', label: 'Website' },
  { id: 'desain', label: 'Desain Grafis' },
  { id: 'it-animasi', label: 'IT & Animasi' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pf-web-toko',
    title: 'Contoh Web Toko Modern',
    category: 'website',
    categoryLabel: 'Website',
    meta: 'Web Dagangan / Katalog · Responsif',
    summary: 'Etalase toko online gelap elegan dengan katalog rapi & checkout langsung ke WhatsApp.',
    description:
      'Konsep website dagangan dan katalog produk modern yang dirancang ringan, tajam di layar HP maupun laptop, serta dilengkapi tombol pesan otomatis ke WhatsApp admin agar konversi penjualan lebih cepat.',
    specs: [
      { label: 'Format Output', value: 'Website Live + Link Online' },
      { label: 'Perangkat', value: 'HP, Tablet & Desktop' },
      { label: 'Estimasi', value: '2–5 hari kerja' },
    ],
    deliverables: [
      'Tampilan katalog produk rapi per kategori',
      'Integrasi format pesan otomatis ke WhatsApp',
      'Gratis deploy online & revisi tampilan',
    ],
    duration: '2–5 hari',
    priceRef: 'Mulai Rp\u00A050.000',
    serviceId: 'katalog',
    tone: 'violet',
    artworkType: 'web-toko',
  },
  {
    id: 'pf-poster-logo',
    title: 'Desain Poster & Identitas Logo',
    category: 'desain',
    categoryLabel: 'Desain Grafis',
    meta: 'Poster HD & Logo Brand · Siap Cetak',
    summary: 'Komposisi poster tipografi tegas lengkap dengan identitas logo monokrom & warna.',
    description:
      'Paket visual terpadu untuk keperluan event sekolah, promosi olshop, maupun branding tim esport. Fokus pada hierarki tipografi yang mudah dibaca, keseimbangan ruang, serta ketajaman logo di ukuran kecil maupun besar.',
    specs: [
      { label: 'Format Output', value: 'PNG Transparan & JPG HD' },
      { label: 'Ukuran Poster', value: 'A4 / A3 / IG Story' },
      { label: 'Estimasi', value: '1–2 hari kerja' },
    ],
    deliverables: [
      'Poster HD siap cetak dan unggah media sosial',
      'Logo versi gelap & terang dengan latar transparan',
      'Revisi minor agar warna & teks sesuai brief',
    ],
    duration: '1–2 hari',
    priceRef: 'Mulai Rp\u00A010.000',
    serviceId: 'poster',
    tone: 'cyan',
    artworkType: 'poster-logo',
  },
  {
    id: 'pf-cisco',
    title: 'Topologi Jaringan Cisco Packet Tracer',
    category: 'it-animasi',
    categoryLabel: 'IT & Animasi',
    meta: 'Cisco Packet Tracer · File .pkt',
    summary: 'Simulasi jaringan LAN, VLAN, Routing & DHCP rapi lengkap dengan uji koneksi berhasil.',
    description:
      'Rancangan topologi jaringan multi-divisi terstruktur menggunakan Core Router, Switch, VLAN terpisah, dan server DHCP aktif. Seluruh perangkat diuji dengan ping hingga 0% packet loss dan disertai catatan singkat.',
    specs: [
      { label: 'Format Output', value: 'File .pkt + Screenshot' },
      { label: 'Cakupan', value: 'LAN, VLAN, Routing, DHCP' },
      { label: 'Estimasi', value: '1–2 hari kerja' },
    ],
    deliverables: [
      'File simulasi .pkt rapi & siap dipresentasikan',
      'Screenshot hasil konfigurasi & bukti ping sukses',
      'Penjelasan alur singkat untuk bahan laporan',
    ],
    duration: '1–2 hari',
    priceRef: 'Mulai Rp\u00A015.000',
    serviceId: 'cisco',
    tone: 'emerald',
    artworkType: 'cisco',
  },
  {
    id: 'pf-animasi',
    title: 'Scene Animasi Roblox & TheoTown',
    category: 'it-animasi',
    categoryLabel: 'IT & Animasi',
    meta: 'Video HD 60fps · Shorts & TikTok',
    summary: 'Video animasi bergaya Roblox atau TheoTown tajam siap upload untuk konten & tugas.',
    description:
      'Produksi adegan animasi kustom dengan pencahayaan atmosferik, framing sinematik, serta alur editing rapi. Tersedia dalam rasio vertikal (YouTube Shorts / TikTok) maupun landscape untuk tugas sekolah/kuliah.',
    specs: [
      { label: 'Resolusi', value: 'Full HD 1080p · 60fps' },
      { label: 'Rasio Video', value: '9:16 Vertikal / 16:9' },
      { label: 'Estimasi', value: '2–5 hari kerja' },
    ],
    deliverables: [
      'Video HD siap upload tanpa watermark',
      'Penyesuaian tema game (Roblox / TheoTown)',
      'Urutan adegan & transisi sesuai permintaan',
    ],
    duration: '2–5 hari',
    priceRef: 'Mulai Rp\u00A025.000',
    serviceId: 'animasi',
    tone: 'violet',
    artworkType: 'animasi',
  },
];
