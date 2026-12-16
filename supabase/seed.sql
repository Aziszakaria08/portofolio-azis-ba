-- ============================================================================
-- seed.sql
-- Data Awal Portofolio IT Business Analyst — Azis Zakaria
-- Jalankan setelah 001_initial_schema.sql dan 002_storage_buckets.sql
-- ============================================================================

-- 1. Profile Settings
INSERT INTO public.profile_settings (
  full_name,
  headline,
  current_status,
  summary,
  cv_url,
  metrics_json
) VALUES (
  'Azis Zakaria',
  'IT Business Analyst — ERP Implementation, BPMN & System Analysis',
  'Currently Interning at Sabana Group',
  'Lulusan S1 Sistem Informasi (IPK 3,70 — Universitas Amikom Purwokerto 2022–2026) yang berpengalaman menjembatani kebutuhan bisnis dan tim teknis melalui pemetaan proses bisnis (BPMN), perancangan sistem (ERD & Wireframe), migrasi ±7.950 data master, serta orkestrasi User Acceptance Testing (UAT). Berbekal latar belakang web development (Laravel, React, MySQL) untuk menghasilkan spesifikasi teknis yang realistis dan siap eksekusi.',
  '/cv-azis-zakaria.pdf',
  '[
    {"label": "Proyek Selesai", "value": "5+", "accent": false},
    {"label": "Klien Enterprise", "value": "3+", "accent": false},
    {"label": "Data Master Termigrasi", "value": "±7.950", "accent": true},
    {"label": "User KPI Terdampak", "value": "138+", "accent": true}
  ]'::jsonb
);

-- 2. Experiences (terbaru di atas)
INSERT INTO public.experiences (role, company, period_label, is_current, summary, logo_url, sort_order) VALUES
(
  'IT Business Analyst Intern',
  'Sabana Group (Sabana Fried Chicken)',
  '2026 — Sekarang',
  true,
  'BRD, proses as-is/to-be, mockup, SIT, & UAT untuk aplikasi Document Controll System.',
  '/images/experience/sabana-group-logo.png',
  1
),
(
  'IT Business Analyst (ERP Implementation)',
  'Proyek ERP PDAM',
  '2025',
  false,
  'Menganalisis kebutuhan modul inti ERP perusahaan daerah air minum serta memastikan kesiapan data dan proses migrasi menuju sistem terintegrasi.',
  '/images/experience/rds-logo.png',
  2
),
(
  'System & Business Analyst',
  'Perumda Tirta Ayu Tegal',
  '2025',
  false,
  'Merancang kebutuhan sistem informasi dan integrasi alur layanan pelanggan serta pelaporan manajemen untuk 138+ pengguna KPI internal.',
  '/images/experience/rds-logo.png',
  3
),
(
  'Business & System Analyst',
  'PT Batu Wangi Putra Sejahtera',
  '2024',
  false,
  'Membantu digitalisasi proses pencatatan operasional dan pelacakan inventori perusahaan agar lebih terstruktur dan auditable.',
  '/images/experience/rds-logo.png',
  4
),
(
  'Junior System Analyst & Web Developer',
  'PT Indito.id',
  '2024',
  false,
  'Berperan ganda dalam analisis kebutuhan sistem klien dan pengembangan antarmuka serta integrasi database berbasis web.',
  '/images/experience/indito-logo.png',
  5
),
(
  'Scrum & Software Development Trainee',
  'PT Bolasoft Indonesia',
  '2023',
  false,
  'Mengikuti pelatihan intensif metodologi Agile Scrum, pengelolaan backlog, dan praktik rekayasa perangkat lunak kolaboratif.',
  '/images/experience/bolasoft-logo.png',
  6
);

-- 3. Projects (Studi Kasus Unggulan)
WITH inserted_projects AS (
  INSERT INTO public.projects (
    slug,
    title,
    client_name,
    category,
    period_label,
    context,
    role_method,
    impact,
    learnings,
    tools,
    thumbnail_url,
    is_featured,
    sort_order
  ) VALUES
  (
    'implementasi-odoo-batu-wangi',
    'Implementasi Odoo 18 & Migrasi ±7.950 Data Master',
    'PT Batu Wangi Putra Sejahtera',
    'ERP & BPMN',
    'Des 2025 — Apr 2026',
    'Pencatatan penjualan, jasa timbang, pengiriman, dan piutang berjalan terpisah sehingga data pelanggan, kendaraan, dan varian produk tidak konsisten antar berkas. Perusahaan membutuhkan satu sistem ERP terintegrasi yang siap dipakai sebelum go-live.',
    'Business Analyst dalam tim implementasi 3 orang: membersihkan dan memetakan ±7.950 data master ke template impor Odoo, menyusun matriks RBAC 19 pengguna, menurunkan proses bisnis hasil workshop menjadi BPMN (draw.io) dan User Story untuk 6 area fungsional, menulis buku panduan pengguna, menginput 264 akun COA, serta menguji alur transaksi dengan 34 skenario.',
    'Sistem Odoo 18 go-live dan dipakai 19 pengguna dengan 8 peran. Proses Penjualan, Jasa Timbang, Delivery Order, Faktur, dan Akuntansi/Pajak berjalan pada satu sistem dengan data master yang sudah bersih.',
    'Kualitas go-live ditentukan oleh disiplin pembersihan data master dan kejelasan matriks hak akses; keduanya harus selesai sebelum konfigurasi developer dimulai.',
    ARRAY['Odoo 18', 'BPMN 2.0', 'draw.io', 'Excel', 'RBAC Matrix', 'Taiga'],
    '/images/projects/odoo-bwp-cover.svg',
    true,
    2
  ),
  (
    'pemetaan-kpi-tirta-ayu',
    'Pemetaan KPI 138 Karyawan di 29 Jabatan',
    'Perumda Tirta Ayu Tegal',
    'System Analysis',
    'Apr — Sep 2026',
    'Indikator kinerja karyawan, target, aturan perhitungan, dan data realisasi masih tersebar dalam berkas Excel sehingga penilaian bulanan sulit distandarkan dan ditelusuri.',
    'Memetakan indikator kinerja karyawan, target, aturan perhitungan, dan data realisasi KPI untuk 138 karyawan di 29 jabatan dari Excel ke dokumen terstruktur, lalu memvalidasi indikator dan alur penilaian bersama Bagian Kepegawaian dan Hukum.',
    'Penilaian berbasis Excel hasil pemetaan kini dipakai Perumda untuk laporan kinerja karyawan bulanan dan menjadi dasar aplikasi KPI yang sedang dipresentasikan ke PDAM.',
    'Memvalidasi aturan perhitungan bersama fungsi kepegawaian dan hukum sejak awal mencegah sengketa skor di kemudian hari.',
    ARRAY['Excel', 'KPI Modeling', 'Business Requirement', 'Validasi Regulasi'],
    '/images/projects/kpi-tirta-ayu-cover.svg',
    true,
    3
  ),
  (
    'demo-modul-inventory-tirta-ayu',
    'Demo Modul Inventory untuk Workshop Klien',
    'Perumda Tirta Ayu Tegal',
    'System Analysis',
    'Mei — Jun 2026',
    'Gudang Perumda menghadapi data terpisah, pencatatan manual, selisih stok, pengelolaan bahan kimia dan material outdoor, serta risiko dead-stock dan over-ordering.',
    'Membangun demo modul Inventory untuk workshop klien berdasarkan masalah gudang tersebut, mencakup alur pencatatan stok, pengelolaan bahan kimia dan material outdoor, pencegahan dead-stock dan over-ordering, serta penyederhanaan unit of measure (UoM) pipa.',
    'Demo dipakai sebagai media workshop untuk menyepakati kebutuhan modul Inventory sebelum tahap pengembangan berikutnya.',
    'Demo yang dibangun dari keluhan operasional nyata lebih efektif menggali kebutuhan daripada presentasi fitur generik.',
    ARRAY['Inventory Module', 'Workshop Klien', 'UoM', 'Excel'],
    '/images/projects/inventory-demo-cover.svg',
    true,
    4
  ),
  (
    'uat-inagro-jinawi',
    'User Acceptance Testing Bersama 3 Key User',
    'CV Inagro Jinawi',
    'UAT & Backlog',
    'Jan — Feb 2026',
    'Sistem yang dikembangkan perlu diverifikasi terhadap kebutuhan operasional sebelum diterima pengguna, dengan tim bisnis yang terbatas pada satu Business Operations Manager dan dua anggota tim ICS.',
    'Memimpin sesi UAT bersama developer dan 3 key user, menyusun dan menjalankan skenario pengujian, mencatat temuan, serta melakukan perbaikan yang memungkinkan di dalam sesi.',
    'Bug yang ditemukan pada sesi UAT diperbaiki langsung dan dicatat sebagai dokumentasi verifikasi sebelum sistem diterima pengguna.',
    'Menggabungkan perbaikan langsung di dalam sesi UAT mempersingkat siklus temuan-tindak lanjut dan menjaga kepercayaan key user.',
    ARRAY['UAT Script', 'Defect Tracking', 'Excel'],
    '/images/projects/uat-inagro-cover.svg',
    true,
    5
  ),
  (
    'produk-erp-pdam',
    'BPMN, BRD & FSD Produk ERP PDAM',
    'Produk ERP PDAM — Tim 3 Orang',
    'ERP & BPMN',
    'Okt 2026 — Sekarang',
    'Produk ERP untuk PDAM sedang dikembangkan dan membutuhkan acuan alur proses serta spesifikasi fungsional yang disepakati bersama developer dan project manager.',
    'Menyusun BPMN, BRD, FSD, dan User Story dengan acceptance criteria untuk produk ERP PDAM yang sedang dikembangkan; BPMN menjadi acuan alur proses bagi developer dan PM.',
    'Developer dan PM memakai BPMN serta spesifikasi yang sama sebagai acuan pengembangan sehingga alur proses tidak ditafsirkan berbeda antar peran.',
    'Satu diagram BPMN yang disepakati lebih efektif menjaga konsistensi implementasi daripada uraian teks yang panjang.',
    ARRAY['BPMN 2.0', 'BRD / FSD', 'User Story', 'Acceptance Criteria', 'draw.io'],
    '/images/projects/erp-pdam-product-cover.svg',
    true,
    6
  ),
  (
    'sistem-spp-pkbm',
    'Sistem Pendaftaran & Pembayaran SPP untuk ±400 Siswa',
    'PKBM Tunas Banjarsari (Skripsi)',
    'System Analysis',
    'Mar — Jun 2026',
    'PKBM Tunas Banjarsari mengelola pendaftaran dan pembayaran SPP untuk ±400 siswa secara manual, sehingga proses administrasi dan rekap pembayaran memakan waktu.',
    'Mengembangkan aplikasi web dengan React, Laravel, dan MySQL dari pengumpulan kebutuhan hingga implementasi; memakai metode Prototyping untuk mempercepat requirements gathering, serta merancang arsitektur dengan pemodelan UML (Use Case, Sequence, Activity, dan Class Diagram).',
    'Aplikasi web pendaftaran dan pembayaran SPP selesai diimplementasikan untuk kebutuhan ±400 siswa sebagai bagian dari skripsi.',
    'Prototyping membuat pihak sekolah lebih cepat menyepakati kebutuhan karena mereka melihat alur aplikasi secara langsung.',
    ARRAY['React', 'Laravel', 'MySQL', 'UML', 'Prototyping'],
    '/images/projects/spp-pkbm-cover.svg',
    true,
    7
  ),
  (
    'document-control-system-sabana',
    'Document Control System — SOP & Surat Internal Sabana Group',
    'PT Sabanafood Inti Pangan (Sabana Group)',
    'ERP & BPMN',
    'Nov 2026 — Sekarang',
    'SOP dan surat internal di lingkungan Sabana Group dikelola manual sehingga penomoran, versi dokumen, dan riwayat persetujuan sulit dilacak dan diaudit lintas departemen.',
    'Menyusun BRD, memetakan proses bisnis as-is dan to-be dalam BPMN 2.0, merancang mockup aplikasi, lalu memverifikasi lewat SIT dan UAT bersama tim HRD dan Legal sebelum presentasi ke pemangku kepentingan.',
    'Aplikasi menstandarkan siklus dokumen (Drafting, Peninjauan, Persetujuan, Published) dengan penomoran otomatis, audit trail, dan kontrol akses berbasis peran.',
    'Pemetaan proses SOP lintas departemen dan validasi mockup lebih awal mempercepat kesepakatan alur persetujuan sebelum pengembangan.',
    ARRAY['BRD', 'BPMN 2.0', 'Mockup', 'SIT', 'UAT'],
    '/images/projects/dcs-sabana-cover.svg',
    true,
    1
  )
  RETURNING id, slug
)
-- 4. Project Artifacts (artefak interaktif untuk viewer Pan & Zoom)
INSERT INTO public.project_artifacts (project_id, title, artifact_type, image_url, caption, sort_order)
SELECT id, 'BPMN Alur Penjualan BWPS', 'BPMN', '/images/artifacts/BPMN BWPS Penjualan.drawio.svg', 'Diagram swimlane proses penjualan PT Batu Wangi Putra Sejahtera: PO pelanggan, sales order, produksi & gudang, jasa timbang, hingga penagihan dan piutang.', 1
FROM inserted_projects WHERE slug = 'implementasi-odoo-batu-wangi'
UNION ALL
SELECT id, 'Template Penilaian Pencapaian Kinerja Individu', 'OTHER', '/images/artifacts/kpi-perumda.png', 'Format penilaian KPI Perumda Tirta Ayu Tegal: indikator, rumus KPI, target, realisasi, bobot, dan nilai akhir per karyawan.', 1
FROM inserted_projects WHERE slug = 'pemetaan-kpi-tirta-ayu'
UNION ALL
SELECT id, 'Mockup Aplikasi Smart KPI', 'WIREFRAME', '/images/artifacts/kpi-aplikasi.png', 'Tampilan halaman login Smart KPI — platform manajemen kinerja terintegrasi dari target, realisasi, hingga persetujuan atasan.', 2
FROM inserted_projects WHERE slug = 'pemetaan-kpi-tirta-ayu'
UNION ALL
SELECT id, 'Buku Panduan Persediaan Barang Odoo 18', 'OTHER', '/images/artifacts/inventory.png', 'Sampul buku bimbingan teknis praktis penerapan aplikasi persediaan barang Odoo 18 untuk Perumda Air Minum yang disusun tim RDS.', 1
FROM inserted_projects WHERE slug = 'demo-modul-inventory-tirta-ayu'
UNION ALL
SELECT id, 'Dokumen UAT APK Revamping Aplikasi Pengepul', 'UAT', '/images/artifacts/uat-cv-inagro.png', 'Dokumen User Acceptance Testing bersama 3 key user CV Inagro Jinawi: daftar hadir, skenario pengujian login, hasil yang diharapkan, dan status passed.', 1
FROM inserted_projects WHERE slug = 'uat-inagro-jinawi'
UNION ALL
SELECT id, 'BPMN Pemasangan Sambungan Baru ERP PDAM', 'BPMN', '/images/artifacts/bpmn_pemasangan_baru_erp_pdam.svg', 'Proses bisnis pemasangan sambungan baru untuk calon pelanggan hingga pelanggan aktif: pengajuan, survei, RAB, pembayaran, hingga penyelesaian pemasangan.', 1
FROM inserted_projects WHERE slug = 'produk-erp-pdam'
UNION ALL
SELECT id, 'Dashboard Utama PKBM App', 'WIREFRAME', '/images/artifacts/pkbm.png', 'Tampilan dashboard aplikasi PKBM: ringkasan pendaftar, status verifikasi berkas, dan daftar pendaftar terbaru beserta status tagihan.', 1
FROM inserted_projects WHERE slug = 'sistem-spp-pkbm'
UNION ALL
SELECT id, 'Use Case Diagram PKBM App', 'OTHER', '/images/artifacts/Usecase PKBM.png', 'Use case diagram PKBM App: aktor Admin, Bendahara, Calon Siswa, dan Siswa beserta relasi include/extend pada fitur pendaftaran, verifikasi berkas, dan pembayaran SPP.', 2
FROM inserted_projects WHERE slug = 'sistem-spp-pkbm'
UNION ALL
SELECT id, 'Activity Diagram Kelola Pendaftaran', 'OTHER', '/images/artifacts/activity diagram-Kelola Pendaftaran.drawio.png', 'Activity diagram proses kelola pendaftaran oleh Admin: tambah, edit, dan hapus data gelombang pendaftaran beserta validasi kelogisan tanggal dan konflik periode.', 3
FROM inserted_projects WHERE slug = 'sistem-spp-pkbm'
UNION ALL
SELECT id, 'Sequence Diagram Pembayaran SPP', 'OTHER', '/images/artifacts/Sequence Diagram Pembayaran SPP.png', 'Sequence diagram alur pembayaran SPP: unggah bukti transfer oleh siswa, validasi format berkas, penyimpanan struk, hingga pembaruan status tagihan.', 4
FROM inserted_projects WHERE slug = 'sistem-spp-pkbm'
UNION ALL
SELECT id, 'BPMN To-Be Proses SOP & Surat Internal', 'BPMN', '/images/artifacts/DCS_BPMN_ToBe_SOP_NomorSurat_SOP.svg', 'Alur proses SOP baru dan revisi di Document Control System: pengajuan karyawan, persetujuan Manager Departemen, penomoran otomatis, hingga publikasi ke perpustakaan SOP.', 1
FROM inserted_projects WHERE slug = 'document-control-system-sabana'
UNION ALL
SELECT id, 'Mockup Aplikasi Document Control System', 'WIREFRAME', '/images/artifacts/mockup dcs sabana.png', 'Tampilan mockup halaman login DCS Sabana Group dengan ringkasan alur siklus SOP dan fitur kontrol dokumen.', 2
FROM inserted_projects WHERE slug = 'document-control-system-sabana';

-- 5. Skills (3 Kategori sesuai DESIGN.md)
INSERT INTO public.skills (name, category, sort_order) VALUES
-- Business Analysis & Agile
('BPMN 2.0 Process Mapping', 'BA_AGILE', 1),
('Requirement Elicitation (BRD / FSD)', 'BA_AGILE', 2),
('User Stories & Backlog Grooming', 'BA_AGILE', 3),
('User Acceptance Testing (UAT)', 'BA_AGILE', 4),
('Agile Scrum Framework', 'BA_AGILE', 5),
('Gap & Root Cause Analysis', 'BA_AGILE', 6),
-- ERP & Data
('ERP Implementation & Cut-Over', 'ERP_DATA', 1),
('Master Data Cleansing & Migration', 'ERP_DATA', 2),
('Entity Relationship Diagram (ERD)', 'ERP_DATA', 3),
('SQL Query & Data Validation', 'ERP_DATA', 4),
('MySQL & PostgreSQL', 'ERP_DATA', 5),
('KPI & Metric Modeling', 'ERP_DATA', 6),
-- Technical & Prototyping
('Figma Wireframing & Prototyping', 'TECH_PROTO', 1),
('Draw.io / Lucidchart / Bizagi', 'TECH_PROTO', 2),
('Laravel (PHP)', 'TECH_PROTO', 3),
('React & Next.js', 'TECH_PROTO', 4),
('REST API & JSON Contract', 'TECH_PROTO', 5),
('Git & Technical Documentation', 'TECH_PROTO', 6);

-- 6. Organizations & Education
INSERT INTO public.organizations (title, organizer, period_label, description, photo_url, sort_order) VALUES
(
  'S1 Sistem Informasi — IPK 3,70 (Skripsi: Sistem Informasi PKBM)',
  'Universitas Amikom Purwokerto',
  '2022 — 2026',
  'Menyelesaikan studi S1 Sistem Informasi dengan predikat sangat memuaskan (IPK 3,70). Topik skripsi berfokus pada perancangan dan implementasi Sistem Informasi Pusat Kegiatan Belajar Masyarakat (PKBM) untuk efisiensi administrasi akademik dan pelaporan.',
  NULL,
  1
),
(
  'Pelatihan Intensif Agile & Scrum Methodology',
  'PT Bolasoft Indonesia',
  '2023',
  'Pelatihan praktik penyusunan product backlog, penulisan user story berbasis nilai bisnis, estimasi sprint, dan kolaborasi tim lintas fungsi.',
  NULL,
  2
),
(
  'Program Penguatan Kapasitas Ormawa (PPK Ormawa)',
  'Kemendikbudristek / Universitas Amikom Purwokerto',
  '2025',
  'Terlibat dalam program pemberdayaan masyarakat berbasis teknologi informasi dengan pendekatan analisis kebutuhan mitra dan pendampingan implementasi solusi.',
  NULL,
  3
),
(
  'Pengurus & Anggota Aktif — UKM Intermedia',
  'UKM Intermedia Universitas Amikom Purwokerto',
  '2022 — 2025',
  'Aktif dalam kegiatan pengembangan kompetensi teknologi informasi, kolaborasi proyek mahasiswa, serta koordinasi program kerja organisasi.',
  NULL,
  4
);
