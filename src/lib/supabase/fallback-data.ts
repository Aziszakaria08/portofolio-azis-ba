import type {
  Experience,
  Organization,
  ProfileSettings,
  ProjectWithArtifacts,
  Skill,
} from "@/types/database.types";

/**
 * Data fallback lokal yang bersumber langsung dari CV Azis Zakaria.
 * Digunakan saat kredensial Supabase belum diisi atau koneksi database belum tersedia.
 */
export const FALLBACK_PROFILE: ProfileSettings = {
  id: "fallback-profile-1",
  full_name: "Azis Zakaria",
  headline:
    "Fresh Graduate Sistem Informasi — IT Business Analyst & Implementasi ERP",
  current_status: "Magang IT Business Analyst — PT Sabanafood Inti Pangan",
  summary:
    "Fresh graduate S1 Sistem Informasi (IPK 3,70) dengan ±1 tahun pengalaman sebagai IT Business Analyst. Mengubah proses bisnis menjadi sistem yang terdokumentasi, teruji, dan siap dipakai.",
  cv_url: "/cv-azis-zakaria.pdf",
  metrics_json: [
    { label: "Klien Proyek", value: "3", accent: false },
    { label: "Data Master Termigrasi", value: "±7.950", accent: true },
    { label: "Pengguna Go-Live Odoo", value: "19", accent: true },
    { label: "Karyawan Cakupan KPI", value: "138", accent: false },
  ],
  updated_at: "2026-12-01T00:00:00.000Z",
};

export const FALLBACK_EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "IT Business Analyst Intern",
    company: "PT Sabanafood Inti Pangan",
    period_label: "Nov 2026 — Sekarang",
    is_current: true,
    summary:
      "BRD, proses as-is/to-be, mockup, SIT, & UAT untuk aplikasi Document Controll System.",
    logo_url: "/images/experience/sabana-group-logo.png",
    sort_order: 1,
  },
  {
    id: "exp-2",
    role: "Business Analyst (Remote, Berbasis Proyek)",
    company: "PT Rekatama Digdaya Solusi",
    period_label: "Des 2025 — Okt 2026",
    is_current: false,
    summary:
      "Odoo ERP · Sistem KPI · E-Office · Odoo Inventory · UAT · ERP PDAM",
    logo_url: "/images/experience/rds-logo.png",
    sort_order: 2,
  },
  {
    id: "exp-3",
    role: "Koordinator PKL & Penyusun Product Backlog (Paruh Waktu)",
    company: "PT Indito.id (mitra PT Rekatama Digdaya Solusi)",
    period_label: "Agu 2025 — Nov 2025",
    is_current: false,
    summary: "Product backlog aplikasi Bolasoft & pendampingan 19 siswa PKL",
    logo_url: "/images/experience/indito-logo.png",
    sort_order: 3,
  },
  {
    id: "exp-4",
    role: "Magang Web Developer",
    company: "PT Bolasoft Indonesia",
    period_label: "Feb — Jun 2025",
    is_current: false,
    summary:
      "2 landing page responsif (Laravel, Tailwind) dan debug Bolasoft Kampus",
    logo_url: "/images/experience/bolasoft-logo.png",
    sort_order: 4,
  },
];

export const FALLBACK_PROJECTS: ProjectWithArtifacts[] = [
  {
    id: "proj-7",
    slug: "document-control-system-sabana",
    title: "Document Control System — SOP & Surat Internal Sabana Group",
    client_name: "PT Sabanafood Inti Pangan (Sabana Group)",
    category: "ERP & BPMN",
    period_label: "Nov 2026 — Sekarang",
    context:
      "SOP dan surat internal di lingkungan Sabana Group dikelola manual sehingga penomoran, versi dokumen, dan riwayat persetujuan sulit dilacak dan diaudit lintas departemen.",
    role_method:
      "Menyusun BRD, memetakan proses bisnis as-is dan to-be dalam BPMN 2.0, merancang mockup aplikasi, lalu memverifikasi lewat SIT dan UAT bersama tim HRD dan Legal sebelum presentasi ke pemangku kepentingan.",
    impact:
      "Aplikasi menstandarkan siklus dokumen (Drafting, Peninjauan, Persetujuan, Published) dengan penomoran otomatis, audit trail, dan kontrol akses berbasis peran.",
    learnings:
      "Pemetaan proses SOP lintas departemen dan validasi mockup lebih awal mempercepat kesepakatan alur persetujuan sebelum pengembangan.",
    tools: ["BRD", "BPMN 2.0", "Mockup", "SIT", "UAT"],
    thumbnail_url: "/images/projects/dcs-sabana-cover.svg",
    is_featured: true,
    sort_order: 1,
    project_artifacts: [
      {
        id: "art-7",
        project_id: "proj-7",
        title: "BPMN To-Be Proses SOP & Surat Internal",
        artifact_type: "BPMN",
        image_url: "/images/artifacts/DCS_BPMN_ToBe_SOP_NomorSurat_SOP.svg",
        caption:
          "Alur proses SOP baru dan revisi di Document Control System: pengajuan karyawan, persetujuan Manager Departemen, penomoran otomatis, hingga publikasi ke perpustakaan SOP.",
        sort_order: 1,
      },
      {
        id: "art-8",
        project_id: "proj-7",
        title: "Mockup Aplikasi Document Control System",
        artifact_type: "WIREFRAME",
        image_url: "/images/artifacts/mockup dcs sabana.png",
        caption:
          "Tampilan mockup halaman login DCS Sabana Group dengan ringkasan alur siklus SOP dan fitur kontrol dokumen.",
        sort_order: 2,
      },
    ],
  },
  {
    id: "proj-1",
    slug: "implementasi-odoo-batu-wangi",
    title: "Implementasi Odoo 18 & Migrasi ±7.950 Data Master",
    client_name: "PT Batu Wangi Putra Sejahtera",
    category: "ERP & BPMN",
    period_label: "Des 2025 — Apr 2026",
    context:
      "Pencatatan penjualan, jasa timbang, pengiriman, dan piutang berjalan terpisah sehingga data pelanggan, kendaraan, dan varian produk tidak konsisten antar berkas. Perusahaan membutuhkan satu sistem ERP terintegrasi yang siap dipakai sebelum go-live.",
    role_method:
      "Business Analyst dalam tim implementasi 3 orang: membersihkan dan memetakan ±7.950 data master ke template impor Odoo, menyusun matriks RBAC 19 pengguna, menurunkan proses bisnis hasil workshop menjadi BPMN (draw.io) dan User Story untuk 6 area fungsional, menulis buku panduan pengguna, menginput 264 akun COA, serta menguji alur transaksi dengan 34 skenario.",
    impact:
      "Sistem Odoo 18 go-live dan dipakai 19 pengguna dengan 8 peran. Proses Penjualan, Jasa Timbang, Delivery Order, Faktur, dan Akuntansi/Pajak berjalan pada satu sistem dengan data master yang sudah bersih.",
    learnings:
      "Kualitas go-live ditentukan oleh disiplin pembersihan data master dan kejelasan matriks hak akses; keduanya harus selesai sebelum konfigurasi developer dimulai.",
    tools: ["Odoo 18", "BPMN 2.0", "draw.io", "Excel", "RBAC Matrix", "Taiga"],
    thumbnail_url: "/images/projects/odoo-bwp-cover.svg",
    is_featured: true,
    sort_order: 2,
    project_artifacts: [
      {
        id: "art-1",
        project_id: "proj-1",
        title: "BPMN Alur Penjualan BWPS",
        artifact_type: "BPMN",
        image_url: "/images/artifacts/BPMN BWPS Penjualan.drawio.svg",
        caption:
          "Diagram swimlane proses penjualan PT Batu Wangi Putra Sejahtera: PO pelanggan, sales order, produksi & gudang, jasa timbang, hingga penagihan dan piutang.",
        sort_order: 1,
      },
    ],
  },
  {
    id: "proj-2",
    slug: "pemetaan-kpi-tirta-ayu",
    title: "Pemetaan KPI 138 Karyawan di 29 Jabatan",
    client_name: "Perumda Tirta Ayu Tegal",
    category: "System Analysis",
    period_label: "Apr — Sep 2026",
    context:
      "Indikator kinerja karyawan, target, aturan perhitungan, dan data realisasi masih tersebar dalam berkas Excel sehingga penilaian bulanan sulit distandarkan dan ditelusuri.",
    role_method:
      "Memetakan indikator kinerja karyawan, target, aturan perhitungan, dan data realisasi KPI untuk 138 karyawan di 29 jabatan dari Excel ke dokumen terstruktur, lalu memvalidasi indikator dan alur penilaian bersama Bagian Kepegawaian dan Hukum.",
    impact:
      "Penilaian berbasis Excel hasil pemetaan kini dipakai Perumda untuk laporan kinerja karyawan bulanan dan menjadi dasar aplikasi KPI yang sedang dipresentasikan ke PDAM.",
    learnings:
      "Memvalidasi aturan perhitungan bersama fungsi kepegawaian dan hukum sejak awal mencegah sengketa skor di kemudian hari.",
    tools: [
      "Excel",
      "KPI Modeling",
      "Business Requirement",
      "Validasi Regulasi",
    ],
    thumbnail_url: "/images/projects/kpi-tirta-ayu-cover.svg",
    is_featured: true,
    sort_order: 3,
    project_artifacts: [
      {
        id: "art-2",
        project_id: "proj-2",
        title: "Template Penilaian Pencapaian Kinerja Individu",
        artifact_type: "OTHER",
        image_url: "/images/artifacts/kpi-perumda.png",
        caption:
          "Format penilaian KPI Perumda Tirta Ayu Tegal: indikator, rumus KPI, target, realisasi, bobot, dan nilai akhir per karyawan.",
        sort_order: 1,
      },
      {
        id: "art-3",
        project_id: "proj-2",
        title: "Mockup Aplikasi Smart KPI",
        artifact_type: "WIREFRAME",
        image_url: "/images/artifacts/kpi-aplikasi.png",
        caption:
          "Tampilan halaman login Smart KPI — platform manajemen kinerja terintegrasi dari target, realisasi, hingga persetujuan atasan.",
        sort_order: 2,
      },
    ],
  },
  {
    id: "proj-3",
    slug: "demo-modul-inventory-tirta-ayu",
    title: "Demo Modul Inventory untuk Workshop Klien",
    client_name: "Perumda Tirta Ayu Tegal",
    category: "System Analysis",
    period_label: "Mei — Jun 2026",
    context:
      "Gudang Perumda menghadapi data terpisah, pencatatan manual, selisih stok, pengelolaan bahan kimia dan material outdoor, serta risiko dead-stock dan over-ordering.",
    role_method:
      "Membangun demo modul Inventory untuk workshop klien berdasarkan masalah gudang tersebut, mencakup alur pencatatan stok, pengelolaan bahan kimia dan material outdoor, pencegahan dead-stock dan over-ordering, serta penyederhanaan unit of measure (UoM) pipa.",
    impact:
      "Demo dipakai sebagai media workshop untuk menyepakati kebutuhan modul Inventory sebelum tahap pengembangan berikutnya.",
    learnings:
      "Demo yang dibangun dari keluhan operasional nyata lebih efektif menggali kebutuhan daripada presentasi fitur generik.",
    tools: ["Inventory Module", "Workshop Klien", "UoM", "Excel"],
    thumbnail_url: "/images/projects/inventory-demo-cover.svg",
    is_featured: true,
    sort_order: 4,
    project_artifacts: [
      {
        id: "art-9",
        project_id: "proj-3",
        title: "Buku Panduan Persediaan Barang Odoo 18",
        artifact_type: "OTHER",
        image_url: "/images/artifacts/inventory.png",
        caption:
          "Sampul buku bimbingan teknis praktis penerapan aplikasi persediaan barang Odoo 18 untuk Perumda Air Minum yang disusun tim RDS.",
        sort_order: 1,
      },
    ],
  },
  {
    id: "proj-4",
    slug: "uat-inagro-jinawi",
    title: "User Acceptance Testing Bersama 3 Key User",
    client_name: "CV Inagro Jinawi",
    category: "UAT & Backlog",
    period_label: "Jan — Feb 2026",
    context:
      "Sistem yang dikembangkan perlu diverifikasi terhadap kebutuhan operasional sebelum diterima pengguna, dengan tim bisnis yang terbatas pada satu Business Operations Manager dan dua anggota tim ICS.",
    role_method:
      "Memimpin sesi UAT bersama developer dan 3 key user, menyusun dan menjalankan skenario pengujian, mencatat temuan, serta melakukan perbaikan yang memungkinkan di dalam sesi.",
    impact:
      "Bug yang ditemukan pada sesi UAT diperbaiki langsung dan dicatat sebagai dokumentasi verifikasi sebelum sistem diterima pengguna.",
    learnings:
      "Menggabungkan perbaikan langsung di dalam sesi UAT mempersingkat siklus temuan-tindak lanjut dan menjaga kepercayaan key user.",
    tools: ["UAT Script", "Defect Tracking", "Excel"],
    thumbnail_url: "/images/projects/uat-inagro-cover.svg",
    is_featured: true,
    sort_order: 5,
    project_artifacts: [
      {
        id: "art-4",
        project_id: "proj-4",
        title: "Dokumen UAT APK Revamping Aplikasi Pengepul",
        artifact_type: "UAT",
        image_url: "/images/artifacts/uat-cv-inagro.png",
        caption:
          "Dokumen User Acceptance Testing bersama 3 key user CV Inagro Jinawi: daftar hadir, skenario pengujian login, hasil yang diharapkan, dan status passed.",
        sort_order: 1,
      },
    ],
  },
  {
    id: "proj-5",
    slug: "produk-erp-pdam",
    title: "BPMN, BRD & FSD Produk ERP PDAM",
    client_name: "Produk ERP PDAM — Tim 3 Orang",
    category: "ERP & BPMN",
    period_label: "Okt 2026 — Sekarang",
    context:
      "Produk ERP untuk PDAM sedang dikembangkan dan membutuhkan acuan alur proses serta spesifikasi fungsional yang disepakati bersama developer dan project manager.",
    role_method:
      "Menyusun BPMN, BRD, FSD, dan User Story dengan acceptance criteria untuk produk ERP PDAM yang sedang dikembangkan; BPMN menjadi acuan alur proses bagi developer dan PM.",
    impact:
      "Developer dan PM memakai BPMN serta spesifikasi yang sama sebagai acuan pengembangan sehingga alur proses tidak ditafsirkan berbeda antar peran.",
    learnings:
      "Satu diagram BPMN yang disepakati lebih efektif menjaga konsistensi implementasi daripada uraian teks yang panjang.",
    tools: [
      "BPMN 2.0",
      "BRD / FSD",
      "User Story",
      "Acceptance Criteria",
      "draw.io",
    ],
    thumbnail_url: "/images/projects/erp-pdam-product-cover.svg",
    is_featured: true,
    sort_order: 6,
    project_artifacts: [
      {
        id: "art-5",
        project_id: "proj-5",
        title: "BPMN Pemasangan Sambungan Baru ERP PDAM",
        artifact_type: "BPMN",
        image_url: "/images/artifacts/bpmn_pemasangan_baru_erp_pdam.svg",
        caption:
          "Proses bisnis pemasangan sambungan baru untuk calon pelanggan hingga pelanggan aktif: pengajuan, survei, RAB, pembayaran, hingga penyelesaian pemasangan.",
        sort_order: 1,
      },
    ],
  },
  {
    id: "proj-6",
    slug: "sistem-spp-pkbm",
    title: "Sistem Pendaftaran & Pembayaran SPP untuk ±400 Siswa",
    client_name: "PKBM Tunas Banjarsari (Skripsi)",
    category: "System Analysis",
    period_label: "Mar — Jun 2026",
    context:
      "PKBM Tunas Banjarsari mengelola pendaftaran dan pembayaran SPP untuk ±400 siswa secara manual, sehingga proses administrasi dan rekap pembayaran memakan waktu.",
    role_method:
      "Mengembangkan aplikasi web dengan React, Laravel, dan MySQL dari pengumpulan kebutuhan hingga implementasi; memakai metode Prototyping untuk mempercepat requirements gathering, serta merancang arsitektur dengan pemodelan UML (Use Case, Sequence, Activity, dan Class Diagram).",
    impact:
      "Aplikasi web pendaftaran dan pembayaran SPP selesai diimplementasikan untuk kebutuhan ±400 siswa sebagai bagian dari skripsi.",
    learnings:
      "Prototyping membuat pihak sekolah lebih cepat menyepakati kebutuhan karena mereka melihat alur aplikasi secara langsung.",
    tools: ["React", "Laravel", "MySQL", "UML", "Prototyping"],
    thumbnail_url: "/images/projects/spp-pkbm-cover.svg",
    is_featured: true,
    sort_order: 7,
    project_artifacts: [
      {
        id: "art-6",
        project_id: "proj-6",
        title: "Dashboard Utama PKBM App",
        artifact_type: "WIREFRAME",
        image_url: "/images/artifacts/pkbm.png",
        caption:
          "Tampilan dashboard aplikasi PKBM: ringkasan pendaftar, status verifikasi berkas, dan daftar pendaftar terbaru beserta status tagihan.",
        sort_order: 1,
      },
      {
        id: "art-10",
        project_id: "proj-6",
        title: "Use Case Diagram PKBM App",
        artifact_type: "OTHER",
        image_url: "/images/artifacts/Usecase PKBM.png",
        caption:
          "Use case diagram PKBM App: aktor Admin, Bendahara, Calon Siswa, dan Siswa beserta relasi include/extend pada fitur pendaftaran, verifikasi berkas, dan pembayaran SPP.",
        sort_order: 2,
      },
      {
        id: "art-11",
        project_id: "proj-6",
        title: "Activity Diagram Kelola Pendaftaran",
        artifact_type: "OTHER",
        image_url: "/images/artifacts/activity diagram-Kelola Pendaftaran.drawio.png",
        caption:
          "Activity diagram proses kelola pendaftaran oleh Admin: tambah, edit, dan hapus data gelombang pendaftaran beserta validasi kelogisan tanggal dan konflik periode.",
        sort_order: 3,
      },
      {
        id: "art-12",
        project_id: "proj-6",
        title: "Sequence Diagram Pembayaran SPP",
        artifact_type: "OTHER",
        image_url: "/images/artifacts/Sequence Diagram Pembayaran SPP.png",
        caption:
          "Sequence diagram alur pembayaran SPP: unggah bukti transfer oleh siswa, validasi format berkas, penyimpanan struk, hingga pembaruan status tagihan.",
        sort_order: 4,
      },
    ],
  },
];

export const FALLBACK_SKILLS: Skill[] = [
  {
    id: "sk-1",
    name: "BPMN Process Mapping",
    category: "BA_AGILE",
    sort_order: 1,
  },
  {
    id: "sk-2",
    name: "Requirement Gathering",
    category: "BA_AGILE",
    sort_order: 2,
  },
  {
    id: "sk-3",
    name: "User Story & Acceptance Criteria",
    category: "BA_AGILE",
    sort_order: 3,
  },
  {
    id: "sk-4",
    name: "Product Backlog Management",
    category: "BA_AGILE",
    sort_order: 4,
  },
  {
    id: "sk-5",
    name: "Matriks Hak Akses (RBAC)",
    category: "BA_AGILE",
    sort_order: 5,
  },
  {
    id: "sk-6",
    name: "Buku Panduan Pengguna",
    category: "BA_AGILE",
    sort_order: 6,
  },
  {
    id: "sk-7",
    name: "User Acceptance Testing (UAT)",
    category: "BA_AGILE",
    sort_order: 7,
  },
  { id: "sk-8", name: "Scrum & SDLC", category: "BA_AGILE", sort_order: 8 },
  {
    id: "sk-9",
    name: "Data Master Cleansing & Migration",
    category: "ERP_DATA",
    sort_order: 1,
  },
  {
    id: "sk-10",
    name: "Pemetaan Template Impor",
    category: "ERP_DATA",
    sort_order: 2,
  },
  {
    id: "sk-11",
    name: "Pemetaan Varian Produk",
    category: "ERP_DATA",
    sort_order: 3,
  },
  {
    id: "sk-12",
    name: "Chart of Accounts (COA)",
    category: "ERP_DATA",
    sort_order: 4,
  },
  {
    id: "sk-13",
    name: "Alur Transaksi ERP",
    category: "ERP_DATA",
    sort_order: 5,
  },
  {
    id: "sk-14",
    name: "Odoo 18 (Fungsional)",
    category: "ERP_DATA",
    sort_order: 6,
  },
  { id: "sk-15", name: "SQL Dasar", category: "ERP_DATA", sort_order: 7 },
  { id: "sk-16", name: "draw.io", category: "TECH_PROTO", sort_order: 1 },
  { id: "sk-17", name: "Excel", category: "TECH_PROTO", sort_order: 2 },
  { id: "sk-18", name: "Taiga", category: "TECH_PROTO", sort_order: 3 },
  { id: "sk-19", name: "Git & GitHub", category: "TECH_PROTO", sort_order: 4 },
  { id: "sk-20", name: "Laravel (PHP)", category: "TECH_PROTO", sort_order: 5 },
  { id: "sk-21", name: "React", category: "TECH_PROTO", sort_order: 6 },
  { id: "sk-22", name: "MySQL", category: "TECH_PROTO", sort_order: 7 },
];

export const FALLBACK_ORGANIZATIONS: Organization[] = [
  {
    id: "org-1",
    title: "S1 Sistem Informasi",
    organizer: "Universitas Amikom Purwokerto",
    period_label: "2022 — 2026",
    description:
      "Lulus dengan IPK 3,70. Skripsi merancang dan mengimplementasikan Sistem Pendaftaran & Pembayaran SPP untuk PKBM Tunas Banjarsari (±400 siswa) menggunakan React, Laravel, dan MySQL.",
    photo_url: null,
    sort_order: 1,
  },
  {
    id: "org-2",
    title: "Pelatihan Implementasi Scrum",
    organizer: "Bolasoft Indonesia (undangan perusahaan)",
    period_label: "Maret 2026",
    description:
      "Pelatihan penerapan Scrum dalam siklus kerja tim pengembangan perangkat lunak.",
    photo_url: null,
    sort_order: 2,
  },
  {
    id: "org-3",
    title: "Desktop Office Training (DOT)",
    organizer: "Trust Training Partners — Microsoft Global Training Partner",
    period_label: "Maret 2026",
    description:
      "Pelatihan pengoperasian perkakas Microsoft Office untuk kebutuhan administrasi dan pelaporan.",
    photo_url: null,
    sort_order: 3,
  },
  {
    id: "org-4",
    title: "Front-End Web untuk Pemula",
    organizer: "Dicoding Indonesia",
    period_label: "November 2023",
    description:
      "Kelas dasar pengembangan antarmuka web mencakup HTML, CSS, dan JavaScript.",
    photo_url: null,
    sort_order: 4,
  },
  {
    id: "org-5",
    title: "Devhandal Batch 1 React.js",
    organizer: "Codepolitan",
    period_label: "Juli 2024",
    description: "Pelatihan pengembangan antarmuka web menggunakan React.js.",
    photo_url: null,
    sort_order: 5,
  },
  {
    id: "org-6",
    title: "ID Camp React.js Intermediate",
    organizer: "Dicoding Indonesia",
    period_label: "Februari 2025",
    description:
      "Kelas menengah React.js yang mencakup pengelolaan state dan konsumsi API.",
    photo_url: null,
    sort_order: 6,
  },
  {
    id: "org-7",
    title: "Koordinator Kurikulum — PPK Ormawa 2025",
    organizer: "Belmawa",
    period_label: "2025",
    description:
      "Mengoordinasikan penyusunan kurikulum pada program penguatan kapasitas organisasi kemahasiswaan.",
    photo_url: null,
    sort_order: 7,
  },
  {
    id: "org-8",
    title: "Kaderisasi & Humas — UKM Intermedia",
    organizer: "Universitas Amikom Purwokerto",
    period_label: "2023 — 2025",
    description:
      "Menangani kaderisasi anggota serta hubungan masyarakat organisasi kemahasiswaan.",
    photo_url: null,
    sort_order: 8,
  },
];
