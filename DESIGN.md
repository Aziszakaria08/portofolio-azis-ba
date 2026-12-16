# DESIGN.md — Identitas Visual, Layout & Copywriting

Single source of truth untuk **Azis Zakaria — IT Business Analyst Portfolio**.
Semua nilai token di dokumen ini adalah kontrak: implementasi di `src/app/globals.css` harus identik dengan tabel di sini.

> **Catatan revisi.** Dokumen ini memakai identitas visual dari DESIGN.md yang diberikan (arah visual, palet, radius, elevation, komponen, aturan implementasi) **tanpa perubahan nilai**. Yang disesuaikan hanya tiga hal:
>
> | Bagian | Status |
> | --- | --- |
> | 1. Arah Visual, 2. Palet Warna, 4. Radius/Spacing/Elevation, 5. Komponen Inti, 7. Aturan Implementasi, 8. Checklist | **Dipertahankan** |
> | 3. Tipografi | **Disesuaikan**: font tetap, skala & aturan diperluas untuk konten Business Analyst (studi kasus, angka metrik, timeline) |
> | 6. Pola Layout Halaman | **Disesuaikan**: urutan section & isi per section dirancang ulang untuk CV Azis |
> | 9. Copywriting (baru) | **Ditambahkan**: seluruh teks final per section, siap tempel |
>
> Konsep dekoratif dari draf sebelumnya (palet oranye/teal, motif swimlane, grid titik, node berdenyut) **dibuang** karena bertentangan dengan arah visual di bawah. Diagram BPMN hanya tampil sebagai **konten artefak** di `DiagramViewer`, bukan dekorasi.

---

## 1. Arah Visual

**Editorial Minimal / Studio Portfolio.**

Referensi acuan: `new design.webp`.

Karakter yang harus terjaga:

| Prinsip | Konsekuensi praktis |
| --- | --- |
| **Terang sebagai default** | Kanvas off-white, bukan dark mode. Dark mode tersedia sebagai opsi eksplisit. |
| **Kontras tipografi sebagai aksen utama** | Heading besar, near-black, tracking negatif. Warna tidak dipakai untuk menarik perhatian — ukuran dan bobot huruf yang melakukannya. |
| **Satu warna aksen saja** | Lime/chartreuse hanya untuk penanda status, metrik kunci, dan 1–2 elemen per layar. |
| **Permukaan datar** | Kartu tanpa border tebal dan tanpa shadow besar. Pemisahan memakai warna permukaan (`--card`) dan garis tipis. |
| **Sudut besar & bentuk pill** | Kartu radius 24–32px, kontrol (button/badge/tab) berbentuk pill penuh. |
| **Ruang kosong lega** | Section padding vertikal 64–96px, gap grid 16–24px. Kerapatan rendah, bukan dashboard padat. |

**Yang dilarang:** gradient dekoratif, glassmorphism, shadow berlapis, border tebal berwarna, badge multi-warna semantik (merah/kuning/hijau) untuk status netral, dan ikon dekoratif tanpa fungsi.

---

## 2. Palet Warna

### 2.1 Light Mode (default)

| Token | Nilai | Peran |
| --- | --- | --- |
| `--background` | `#FAFAF7` | Kanvas utama (off-white hangat) |
| `--foreground` | `#0C0C0B` | Teks utama, near-black |
| `--card` | `#F1F1EC` | Permukaan kartu & panel |
| `--card-foreground` | `#0C0C0B` | Teks di dalam kartu |
| `--secondary` | `#E9E9E2` | Permukaan sekunder, chip skill |
| `--secondary-foreground` | `#14140F` | Teks di permukaan sekunder |
| `--muted` | `#F1F1EC` | Latar tenang |
| `--muted-foreground` | `#6B6B62` | Teks sekunder, label, caption |
| `--primary` | `#0C0C0B` | Aksi utama (pill hitam) |
| `--primary-foreground` | `#FAFAF7` | Teks di atas primary |
| `--accent` | `#CDF45F` | **Lime** — status, metrik kunci, highlight |
| `--accent-foreground` | `#0C0C0B` | Teks di atas lime |
| `--destructive` | `#C94A3C` | Error validasi |
| `--border` | `#E2E2D9` | Garis pemisah tipis |
| `--ring` | `#8FA52B` | Focus ring (lime yang digelapkan agar kontras) |

### 2.2 Dark Mode (opsional)

| Token | Nilai |
| --- | --- |
| `--background` | `#0A0A09` |
| `--foreground` | `#F4F4EF` |
| `--card` | `#141413` |
| `--secondary` | `#1D1D1B` |
| `--muted-foreground` | `#9C9C93` |
| `--primary` | `#F4F4EF` |
| `--primary-foreground` | `#0A0A09` |
| `--accent` | `#CDF45F` (tetap) |
| `--border` | `#272724` |
| `--ring` | `#CDF45F` |

### 2.3 Aturan Pemakaian Warna

1. **Lime adalah aksen, bukan latar.** Maksimal ~10% area layar. Boleh dipakai penuh pada: badge status aktif, 1–2 kartu metrik, tombol `accent`, kartu dampak, avatar penanda studi kasus.
2. **Jangan pakai `--primary` untuk teks di atas `--accent`.** Selalu `--accent-foreground`.
3. **Status aktif = lime.** Bukan hijau emerald, bukan animasi pulse.
4. **Teks sekunder selalu `--muted-foreground`.** Jangan menurunkan opacity `--foreground` dengan `opacity-*` untuk teks karena merusak kontras.
5. **Kontras minimum** WCAG AA: 4.5:1 untuk teks normal, 3:1 untuk teks ≥24px.

---

## 3. Tipografi *(disesuaikan)*

### 3.1 Keluarga Font *(tidak berubah)*

| Peran | Font | Variabel | Sumber |
| --- | --- | --- | --- |
| **Heading & display** | Geist | `--font-geist` | `next/font/google` (weight 500/600/700) |
| **Body copy** | Inter | `--font-inter` | `next/font/google` (weight 400/500/600) |
| **Mono** (label, metrik, tag) | JetBrains Mono | `--font-jetbrains-mono` | `next/font/google` (weight 400–700) |

Font dimuat di `src/app/layout.tsx` dan diekspos sebagai utility `font-heading`, `font-sans`, `font-mono` melalui `@theme inline` di `globals.css`.

### 3.2 Skala Tipografi

Baris bertanda **(baru)** ditambahkan untuk kebutuhan konten Business Analyst. Baris lain sama dengan sebelumnya.

| Peran | Kelas | Ukuran | Line-height | Tracking | Bobot |
| --- | --- | --- | --- | --- | --- |
| Hero display | `text-[2.5rem] sm:text-6xl` | 40→60px | 1.05 | `-0.04em` | 600 |
| **Judul studi kasus (baru)** | `text-4xl sm:text-5xl` | 36→48px | 1.08 | `-0.035em` | 600 |
| Section heading | `text-3xl sm:text-4xl` | 30→36px | 1.1 | `-0.03em` | 600 |
| Card / sub heading | `text-lg` | 18px | 1.4 | `-0.02em` | 600 |
| **Lead paragraph (baru)** | `text-lg sm:text-xl text-muted-foreground` | 18→20px | 1.6 | `-0.01em` | 400 |
| Body | `text-base` / `text-sm` | 16px / 14px | 1.625 | normal | 400 |
| **Body panel studi kasus (baru)** | `text-base` | 16px | 1.7 | normal | 400 |
| Caption | `text-xs` | 12px | 1.5 | normal | 400 |
| **Eyebrow / label** | `font-mono text-[0.6875rem] uppercase tracking-[0.14em]` | 11px | 1.2 | `0.14em` | 500 |
| **Nomor indeks (baru)** | `font-mono text-[0.6875rem] tracking-[0.14em] tabular-nums` | 11px | 1.2 | `0.14em` | 500 |
| Metrik besar | `font-heading text-2xl sm:text-3xl` | 24→30px | 1.2 | `-0.03em` | 600 |
| **Metrik hero (baru)** | `font-heading text-4xl sm:text-5xl tabular-nums` | 36→48px | 1.0 | `-0.04em` | 600 |

### 3.3 Aturan Tipografi

1. **Heading selalu `font-heading`**, body selalu default `font-sans`.
2. **Label/eyebrow/kategori/meta selalu mono uppercase dengan tracking lebar.** Ini penanda struktural utama di design ini.
3. **Angka metrik memakai `font-heading`**, bukan mono — mono dipakai untuk label, bukan nilai besar. Tambahkan `tabular-nums` agar angka sejajar.
4. Maksimal **dua tingkat heading per section** (section title + card title).
5. `text-wrap: balance` sudah diaktifkan global untuk `h1–h3`; jangan override.
6. Body copy maksimal `max-w-2xl` (~65ch) agar baris tetap nyaman dibaca.
7. **Heading memakai sentence case** ("Dari data berantakan ke sistem yang dipakai"), bukan Title Case dan bukan uppercase. Uppercase hanya untuk label mono.
8. **Format angka Indonesia:** titik sebagai pemisah ribuan (`7.950`), koma sebagai desimal (`3,70`). Tanda `±` ditulis menempel ke angka: `±7.950`.
9. **Rentang periode** ditulis dengan en dash dan bulan tiga huruf: `Des 2025 – Apr 2026`. Periode berjalan: `Nov 2026 – Sekarang`.
10. **Nomor indeks** ditulis dua digit (`01`, `02`) dan selalu mono. Dipakai untuk daftar pengalaman dan kartu karya.
11. **Istilah teknis** (BPMN, RBAC, UAT, BRD) ditulis kapital apa adanya; kepanjangannya dijelaskan satu kali di halaman studi kasus pertama kali muncul, bukan di setiap kartu.
12. **Pull-quote dan teks miring** tidak dipakai; penekanan memakai bobot 600 atau angka.

---

## 4. Radius, Spacing & Elevation

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--radius-card` | `1.5rem` (24px) | Kartu, panel, thumbnail proyek |
| `--radius-panel` | `2rem` (32px) | Footer panel, dialog |
| Pill penuh | `rounded-full` | Button, badge, tab, avatar |
| Input | `rounded-xl` (12px) | Input, textarea |

**Spacing berirama:**
- Section padding vertikal: `py-16 sm:py-24`
- Padding horizontal container: `px-4 sm:px-6`
- Container maksimum: `max-w-6xl` (konten) / `max-w-2xl` (paragraf) / `max-w-5xl` (detail studi kasus)
- Gap grid: `gap-4` (rapat) / `gap-6` (kartu) / `gap-y-10` (grid karya)

**Elevation:** hanya satu level. Shadow dipakai khusus untuk elemen melayang (dialog, `shadow-2xl`). Kartu konten **tidak** memakai shadow.

---

## 5. Komponen Inti

| Komponen | File | Varian & aturan |
| --- | --- | --- |
| `Button` | `src/components/ui/button.tsx` | `default` (pill hitam), `accent` (pill lime), `outline` (garis tipis), `secondary`, `ghost`, `link`. Size: `sm` (32px), `default` (40px), `lg` (48px), `icon` (36px). **Selalu pill.** |
| `Badge` | `src/components/ui/badge.tsx` | `default` (pill hitam), `accent` (lime), `secondary`, `outline`, `muted`. **Tanpa border** kecuali `outline`. |
| `Card` | `src/components/ui/card.tsx` | `rounded-[--radius-card]`, `bg-card`, **tanpa border & shadow**. |
| `Tabs` | `src/components/ui/tabs.tsx` | Trigger berupa pill outline; state aktif = pill hitam penuh. |
| `Input` / `Textarea` | `src/components/ui/input.tsx`, `textarea.tsx` | `rounded-xl`, `border-border`, fokus `ring-ring/30`. |
| `SectionHeader` | `src/components/shared/SectionHeader.tsx` | Eyebrow mono + dot lime, heading `text-3xl sm:text-4xl`, deskripsi muted. |
| `MetricCard` | `src/components/shared/MetricCard.tsx` | Permukaan `--card` atau `--accent`. Angka `font-heading`, label muted. |
| `DiagramViewer` | `src/components/shared/DiagramViewer.tsx` | Kartu berisi header artefak + canvas pan/zoom + bar kontrol bawah. |

---

## 6. Pola Layout Halaman *(disesuaikan)*

### 6.1 Urutan Section Landing (`/`)

Urutan diubah agar **bukti kerja muncul sebelum riwayat**: recruiter melihat studi kasus lebih dulu, baru kronologi.

| # | Section | Anchor | Eyebrow |
| --- | --- | --- | --- |
| 1 | Navbar | — | — |
| 2 | Hero | `#top` | — |
| 3 | Karya (studi kasus) | `#karya` | `01 — Karya terpilih` |
| 4 | Cara kerja | `#cara-kerja` | `02 — Cara kerja` |
| 5 | Pengalaman | `#pengalaman` | `03 — Pengalaman` |
| 6 | Keahlian | `#keahlian` | `04 — Keahlian` |
| 7 | Pendidikan & latar belakang | `#pendidikan` | `05 — Pendidikan` |
| 8 | Kontak | `#kontak` | `06 — Kontak` |
| 9 | Footer | — | — |

Setiap section dipisah `border-t border-border`. Tidak ada latar blok gelap.

### 6.2 Wireframe per Section

**Navbar** (sticky)
```
AZIS ZAKARIA        Karya  Pengalaman  Keahlian  Kontak      [☾]  ( Unduh CV )
```
- Wordmark teks (bukan logo gambar), `font-heading` 600.
- Link tenang (`text-muted-foreground`, hover `text-foreground`), tanpa garis bawah.
- Theme toggle ikon `icon` ghost + `Button default` pill hitam "Unduh CV".
- Mobile: wordmark + tombol menu; panel menu layar penuh, link berukuran heading.

**Hero**
```
( ● Terbuka untuk posisi IT Business Analyst )      ← Badge accent
(AZ)  Azis Zakaria · Ciamis, Indonesia               ← avatar pill kecil + meta

Proses bisnis yang rapi,
sistem yang benar-benar dipakai.                     ← hero display, 2 baris

Lead paragraph (max-w-2xl)

( Lihat karya → )  ( Chat WhatsApp )                 ← default + outline

┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│  3     │ │ 19 ◀lime│ │ ±7.950 │ │  34    │       ← 4 MetricCard
│ klien  │ │pengguna│ │ data   │ │skenario│
└────────┘ └────────┘ └────────┘ └────────┘
```
- Lime hanya di **2 area**: badge status dan satu MetricCard ("19 pengguna go-live"). Tiga metrik lain `--card`.
- Metrik: 4 kolom di ≥1024px, 2×2 di mobile.
- Avatar: foto Azis dalam pill/lingkaran kecil (40px). Jika belum ada foto, inisial "AZ" di avatar `--secondary`.

**Karya (studi kasus)**
```
● 01 — KARYA TERPILIH
Studi kasus dari proyek nyata
Deskripsi muted

( Semua ) ( ERP ) ( Analisis ) ( Web )               ← Tabs pill

┌──────────┐ ┌──────────┐ ┌──────────┐
│ preview  │ │ preview  │ │ preview  │              ← 4:3, radius-card
│ 4:3      │ │ 4:3      │ │ 4:3      │
├──────────┤ ├──────────┤ ├──────────┤
│ Judul    │ │ Judul    │ │ Judul    │
│ KLIEN    │ │ KLIEN    │ │ KLIEN    │
│ tools    │ │ tools    │ │ tools    │
└──────────┘ └──────────┘ └──────────┘
```
- Grid 3 kolom (≥1024px), 2 kolom (≥640px), 1 kolom (mobile). `gap-x-6 gap-y-10`.
- Kartu: preview 4:3 di atas, judul `text-lg`, klien (mono uppercase), tools sebagai chip `secondary`. Seluruh kartu adalah tautan ke `/projects/[slug]`.
- Preview berisi cuplikan artefak (BPMN, RBAC, tabel). Bukan ilustrasi dekoratif.
- Hover: preview naik sedikit via `scale-[1.02]` di dalam frame ber-`overflow-hidden`; tanpa shadow.

**Cara kerja**
```
● 02 — CARA KERJA
Di antara klien dan developer          paragraf (max-w-2xl)

┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐
│ 01        │ │ 02        │ │ 03        │ │ 04        │   ← 4 Card datar
│ Dengarkan │ │ Petakan   │ │ Siapkan   │ │ Uji       │
│ teks      │ │ teks      │ │ teks      │ │ teks      │
└───────────┘ └───────────┘ └───────────┘ └───────────┘
```
- 4 kartu `--card`, angka indeks mono di pojok atas, tanpa ikon.
- Mobile: 1 kolom, rapat (`gap-4`).

**Pengalaman**
```
─────────────────────────────────────────────────────────
01  NOV 2026 – SEKARANG │ IT Business Analyst Intern     │ ( Aktif )  ← Badge accent
                        │ PT Sabanafood Inti Pangan      │
                        │ • poin  • poin  • poin         │
─────────────────────────────────────────────────────────
02  DES 2025 – OKT 2026 │ Business Analyst (Remote)      │ ( Selesai ) ← Badge muted
                        │ PT Rekatama Digdaya Solusi     │
                        │ ringkasan + daftar proyek      │
─────────────────────────────────────────────────────────
```
- Grid 3 kolom: kiri (nomor + periode, mono) `w-48`, tengah narasi, kanan badge status.
- Hanya peran yang sedang berjalan memakai badge lime ("Aktif"); sisanya `muted`.
- Baris dipisah garis tipis `border-border`, tanpa kartu.
- Mobile: kolom bertumpuk; badge pindah ke atas nomor.

**Keahlian**
```
┌───────────────┐ ┌───────────────┐ ┌───────────────┐
│ ANALISIS &    │ │ DATA & MIGRASI│ │ ALUR TRANSAKSI│
│ DOKUMENTASI   │ │ ERP           │ │ ERP           │
│ (chip)(chip)  │ │ (chip)(chip)  │ │ (chip)(chip)  │
└───────────────┘ └───────────────┘ └───────────────┘
┌───────────────┐ ┌───────────────┐ ┌───────────────┐
│ PENGUJIAN     │ │ TEKNIS &      │ │ TOOLS         │
│               │ │ METODOLOGI    │ │               │
└───────────────┘ └───────────────┘ └───────────────┘
```
- 3 × 2 panel datar `--card`. Judul panel = label mono uppercase. Item = chip `--secondary` pill.
- Tanpa bar persentase atau skor level.

**Pendidikan & latar belakang**
```
┌──────────────────────────┐ ┌──────────────────────────┐
│ PENDIDIKAN               │ │ SERTIFIKASI & PELATIHAN  │
│ S1 Sistem Informasi …    │ │ daftar baris bergaris    │
│ IPK 3,70                 │ │                          │
│ ────────────────         │ │                          │
│ ORGANISASI               │ │                          │
│ daftar baris             │ │                          │
└──────────────────────────┘ └──────────────────────────┘
```
- 2 kolom panel `--card`. Kiri: Pendidikan di atas, Organisasi di bawah. Kanan: Sertifikasi (kronologis terbaru di atas).
- Baris sertifikasi: nama (kiri), penyelenggara + bulan (mono, muted).

**Kontak**
```
● 06 — KONTAK
Punya proses yang perlu dirapikan?    paragraf
                                      ┌─ form ──────────┐
Email       aziszkria08@…        ↗    │ Nama            │
WhatsApp    +62 821 1775 3459    ↗    │ Email           │
LinkedIn    azis-zakaria         ↗    │ Pesan           │
GitHub      Aziszakaria08        ↗    │ ( Kirim pesan ) │
                                      └─────────────────┘
```
- Kiri: daftar kanal sebagai baris bergaris (label mono kiri, nilai kanan, panah ↗ fungsional). Kanan: form `Input`/`Textarea` + tombol `accent` pill.
- Tombol `accent` di sini adalah satu-satunya lime besar di layar kontak.

**Footer**
- Panel `--card` dengan `--radius-panel`. Wordmark, tautan sosial, baris copyright mono.

### 6.3 Detail Studi Kasus (`/projects/[slug]`)

```
← Semua karya

(AZ lime)  Judul studi kasus (text-4xl sm:text-5xl)
Ringkasan dampak (lead paragraph, max-w-2xl)

KLIEN          PERAN            PERIODE              ← meta 3 kolom, mono
tools: (chip)(chip)(chip)

┌────────────────────┐ ┌────────────────────┐
│ KONTEKS            │ │ PERAN & PEKERJAAN  │        ← 2 panel --card
│ konteks + tantangan│ │ daftar langkah     │
└────────────────────┘ └────────────────────┘

ARTEFAK
┌──────────────────────────────────────────┐
│ DiagramViewer / gambar artefak           │         ← galeri
└──────────────────────────────────────────┘

┌────────────────────┐ ┌────────────────────┐
│ HASIL (lime)       │ │ PEMBELAJARAN       │        ← panel lime + panel --card
└────────────────────┘ └────────────────────┘

← Karya sebelumnya                  Karya berikutnya →
```
- Avatar inisial lime = satu dari maksimal 2 area lime; panel Hasil = yang kedua.
- Metrik hasil (2–3 angka) ditaruh di dalam panel Hasil memakai `font-heading` besar.
- Container `max-w-5xl`.

### 6.4 Responsif

| Breakpoint | Perubahan |
| --- | --- |
| < 640px | Satu kolom; hero display 40px; metrik 2×2; navbar jadi menu layar penuh; tombol CTA lebar penuh; teks pengalaman bertumpuk |
| 640–1023px | Grid karya 2 kolom; keahlian 2 kolom; pendidikan 1 kolom |
| ≥ 1024px | Layout penuh seperti wireframe |

Diuji pada 360px, 768px, 1440px. Target sentuh minimal 44×44px untuk elemen interaktif.

---

## 7. Aturan Implementasi

- Semua warna **wajib** via token `var(--*)` atau utility semantik (`bg-card`, `text-muted-foreground`, `bg-accent`). **Dilarang hardcode hex** di komponen.
- Dilarang memakai palet Tailwind default untuk makna desain (`bg-emerald-500`, `text-slate-400`, `bg-slate-900`).
- Radius kartu **wajib** `rounded-[var(--radius-card)]`, bukan `rounded-xl`/`rounded-lg`.
- Tombol, badge, dan tab **wajib** `rounded-full`.
- Setiap section diberi `border-t border-border` sebagai pemisah; jangan pakai background block gelap.
- Gambar/artefak harus memakai `next/image` dengan `alt` deskriptif dan `sizes` yang tepat.
- Label meta (periode, kategori, tipe artefak) memakai `font-mono uppercase tracking-[0.14em]`.
- Dark mode tidak boleh menurunkan kontras: pastikan setiap pasangan teks/latar diuji pada kedua tema.

---

## 8. Checklist Review Visual

Sebelum menandai pekerjaan UI selesai:

- [ ] Tidak ada hex hardcoded di komponen
- [ ] Tidak ada `emerald`/`slate`/`blue` untuk makna desain
- [ ] Semua button, badge, dan tab berbentuk pill
- [ ] Semua kartu memakai `--radius-card` tanpa border/shadow
- [ ] Lime muncul ≤ 2 area per layar
- [ ] Heading memakai `font-heading`, label memakai `font-mono uppercase`
- [ ] Kontras teks sekunder ≥ 4.5:1 di light dan dark
- [ ] Layout diuji pada 360px, 768px, dan 1440px
- [ ] `npm run typecheck` dan `npm run lint` bersih

**Tambahan untuk konten (copywriting):**

- [ ] Semua angka sesuai CV; tidak ada klaim baru
- [ ] Format angka Indonesia (`7.950`, `3,70`) dan periode dengan en dash
- [ ] Heading sentence case; tidak ada kata kosong ("passionate", "hard-working")
- [ ] Nama klien sudah mendapat izin tampil atau sudah disamarkan
- [ ] Setiap gambar artefak punya `alt` yang menjelaskan isinya

---

## 9. Copywriting *(baru)*

Semua teks di bawah siap tempel. Nama kolom mengikuti komponen di bagian 5 dan 6.

### 9.1 Panduan Suara

| Gunakan | Hindari |
| --- | --- |
| Kata kerja aktif: *menyusun, membersihkan, memetakan, menguji* | Kata kosong: *passionate, fast learner, team player, berpengalaman luas* |
| Angka konkret dan hasil yang bisa diverifikasi | Klaim tanpa bukti |
| Orang pertama ("saya"), hangat dan lugas | Bahasa kaku ("yang bersangkutan") |
| Satu ide per kalimat, kalimat pendek | Paragraf lebih dari 4 kalimat di halaman utama |

**Rumus poin pengalaman:** `[kata kerja] + [apa yang dikerjakan] + [skala/angka] + [dampak]`.

### 9.2 Meta & SEO

| Elemen | Teks |
| --- | --- |
| `<title>` | Azis Zakaria — IT Business Analyst | Implementasi ERP Odoo |
| Meta description | Portfolio Azis Zakaria, IT Business Analyst lulusan Sistem Informasi 2026. Studi kasus implementasi Odoo ERP, BPMN, User Story, dan UAT. |
| OG image | Nama + "IT Business Analyst" + 3 metrik, mengikuti token (latar `--background`, lime untuk satu metrik) |

### 9.3 Navbar

| Elemen | Teks |
| --- | --- |
| Wordmark | Azis Zakaria |
| Link | Karya · Pengalaman · Keahlian · Kontak |
| Tombol | Unduh CV |

### 9.4 Hero

| Elemen | Teks |
| --- | --- |
| Badge (lime) | Terbuka untuk posisi IT Business Analyst |
| Meta avatar | Azis Zakaria · Ciamis, Indonesia |
| **Headline** (2 baris) | Proses bisnis yang rapi, / sistem yang benar-benar dipakai. |
| Lead | Saya IT Business Analyst lulusan S1 Sistem Informasi 2026 (IPK 3,70). Saya menerjemahkan proses bisnis klien menjadi BPMN, User Story, dan data yang siap dimigrasi, lalu menguji sistemnya bersama developer dan pengguna sampai go-live. |
| CTA 1 (default) | Lihat karya → |
| CTA 2 (outline) | Chat WhatsApp |

**Metrik (4 MetricCard)**

| Angka | Label | Permukaan |
| --- | --- | --- |
| 3 | Klien dari 5 proyek | `--card` |
| 19 | Pengguna memakai sistem Odoo yang saya kerjakan | **`--accent`** |
| ±7.950 | Data master dibersihkan untuk migrasi | `--card` |
| 34 | Skenario UAT dijalankan | `--card` |

### 9.5 Karya Terpilih

**SectionHeader**

| Elemen | Teks |
| --- | --- |
| Eyebrow | 01 — Karya terpilih |
| Heading | Studi kasus dari proyek nyata |
| Deskripsi | Setiap karya menunjukkan masalah yang ditemukan, apa yang saya kerjakan, dan hasilnya. Lengkap dengan artefak kerja. |

**Filter Tabs:** Semua · ERP · Analisis · Web

**Kartu karya**

| # | Judul | Klien (mono) | Kategori | Tools (chip) |
| --- | --- | --- | --- | --- |
| 01 | Dari ±7.950 data berantakan ke Odoo yang dipakai 19 orang | PT Batu Wangi Putra Sejahtera | ERP | Odoo 18 · BPMN · RBAC · UAT |
| 02 | Menertibkan penilaian kinerja 138 karyawan dari Excel | Perumda Tirta Ayu Tegal | Analisis | Excel · KPI · Validasi regulasi |
| 03 | ±245 User Story untuk aplikasi booking venue | PT Bolasoft Indonesia | Analisis | Taiga · User Story · MVP |
| 04 | Produk ERP PDAM: dari BPMN sampai acceptance criteria | Produk internal (tim 3 orang) | ERP | BPMN · BRD · FSD · User Story |
| 05 | Memimpin UAT bersama developer dan 3 key user | CV Inagro Jinawi | ERP | UAT · Pelacakan bug |
| 06 | Sistem pendaftaran dan pembayaran SPP untuk ±400 siswa | PKBM Tunas Banjarsari (skripsi) | Web | React · Laravel · MySQL · UML |

### 9.6 Cara Kerja

| Elemen | Teks |
| --- | --- |
| Eyebrow | 02 — Cara kerja |
| Heading | Di antara klien dan developer |
| Paragraf | Dengan latar pengembangan web (Laravel, React, MySQL), saya terbiasa menulis kebutuhan yang jelas bagi developer tanpa kehilangan bahasa yang dipahami pengguna bisnis. |

| Indeks | Judul | Deskripsi |
| --- | --- | --- |
| 01 | Dengarkan | Menggali kebutuhan lewat workshop dan wawancara langsung dengan pengguna. |
| 02 | Petakan | Mengubah cerita proses menjadi BPMN (as-is dan to-be) dan User Story. |
| 03 | Siapkan | Merapikan data master, hak akses (RBAC), dan buku panduan pengguna. |
| 04 | Uji | Menjalankan SIT dan UAT bersama developer dan key user sampai siap go-live. |

### 9.7 Pengalaman

| Elemen | Teks |
| --- | --- |
| Eyebrow | 03 — Pengalaman |
| Heading | Jejak kerja saya |
| Deskripsi | Sekitar satu tahun pengalaman kerja paruh waktu dan berbasis proyek. |

**01 · Nov 2026 – Sekarang · `Aktif` (lime)**
**IT Business Analyst Intern**, PT Sabanafood Inti Pangan
- Menyusun BRD sebagai dokumen utama sekaligus spesifikasi fungsional sistem yang digunakan seluruh perusahaan di Sabana Group.
- Menyusun proses bisnis as-is dan to-be serta mockup aplikasi.
- Melakukan SIT dan mempresentasikan aplikasi kepada 7 orang dari HRD dan Legal.

**02 · Des 2025 – Okt 2026 · `Selesai` (muted)**
**Business Analyst (Remote, berbasis proyek)**, PT Rekatama Digdaya Solusi
Perusahaan implementasi ERP dan pengembangan sistem skala kecil. Tim implementasi 3 orang.
- Implementasi Odoo ERP untuk PT Batu Wangi Putra Sejahtera: go-live dengan 19 pengguna dan 8 peran. → [Studi kasus 01]
- Sistem KPI, Sistem E-Office, dan Demo Modul Inventory untuk Perumda Tirta Ayu Tegal. → [Studi kasus 02]
- User Acceptance Testing untuk CV Inagro Jinawi. → [Studi kasus 05]
- Produk ERP PDAM (tim 3 orang): BPMN, BRD, FSD, dan User Story dengan acceptance criteria. → [Studi kasus 04]

**03 · Agu 2025 – Nov 2025 · `Selesai` (muted)**
**Koordinator PKL dan Penyusun Product Backlog (paruh waktu)**, PT Indito.id (mitra PT Rekatama Digdaya Solusi)
- Mengoordinasikan dan mendampingi 19 siswa PKL SMK dari 3 sekolah (PPLG dan GIM).
- Menyusun product backlog aplikasi Bolasoft (±245 User Story untuk 9 peran pengguna) untuk 7 mahasiswa magang. → [Studi kasus 03]

**04 · Feb – Jun 2025 · `Selesai` (muted)**
**Magang Web Developer**, PT Bolasoft Indonesia
- Membuat 2 landing page responsif dengan Laravel dan Tailwind CSS.
- Melakukan debug pada aplikasi Bolasoft Kampus.

> *Catatan konsistensi:* Di CV, "Produk ERP PDAM" bertanggal Okt 2026 dan status "dalam pengembangan", sementara Rekatama berakhir Okt 2026. Pastikan tanggal dan status ini akurat sebelum publikasi.

### 9.8 Keahlian

| Elemen | Teks |
| --- | --- |
| Eyebrow | 04 — Keahlian |
| Heading | Yang bisa saya kerjakan |
| Deskripsi | Dikelompokkan menurut tahap kerja, dari analisis sampai pengujian. |

| Panel (label mono) | Chip |
| --- | --- |
| Analisis & dokumentasi | Pemetaan proses BPMN · User Story · Pengumpulan kebutuhan · Matriks hak akses (RBAC) · Buku panduan pengguna |
| Data & migrasi ERP | Pembersihan dan pemetaan data master · Penyesuaian template impor · Pemetaan varian produk · Chart of Accounts |
| Alur transaksi ERP | Penjualan · Pembelian · Jasa Timbang · Delivery Order · Penagihan dan piutang · Persediaan |
| Pengujian | UAT · SIT |
| Teknis & metodologi | Odoo 18 (fungsional) · SQL dasar · Laravel · React · MySQL · Scrum · SDLC |
| Tools | draw.io · Excel · Odoo (pelacakan tugas) · Taiga · Git & GitHub |

### 9.9 Pendidikan & Latar Belakang

| Elemen | Teks |
| --- | --- |
| Eyebrow | 05 — Pendidikan |
| Heading | Latar belakang |

**Pendidikan**
- **S1 Sistem Informasi**, Universitas Amikom Purwokerto · 2022 – 2026 · IPK 3,70

**Organisasi**
- Koordinator Kurikulum, PPK Ormawa 2025 (Belmawa)
- Kaderisasi & Humas, UKM Intermedia, Universitas Amikom Purwokerto · 2023 – 2025

**Sertifikasi dan pelatihan** (terbaru di atas)

| Nama | Penyelenggara | Waktu |
| --- | --- | --- |
| Pelatihan Implementasi Scrum | Bolasoft Indonesia (undangan perusahaan) | Mar 2026 |
| Desktop Office Training (DOT) | Trust Training Partners (Microsoft Global Training Partner) | Mar 2026 |
| ID Camp React.js Intermediate | Dicoding Indonesia | Feb 2025 |
| Devhandal Batch 1 React.js | Codepolitan | Jul 2024 |
| Front-End Web untuk Pemula | Dicoding Indonesia | Nov 2023 |

### 9.10 Kontak

| Elemen | Teks |
| --- | --- |
| Eyebrow | 06 — Kontak |
| Heading | Punya proses yang perlu dirapikan? |
| Paragraf | Saya terbuka untuk posisi IT Business Analyst dan implementasi ERP. Ceritakan kebutuhan Anda, kita mulai dari situ. |

**Kanal**

| Label (mono) | Nilai | Tautan |
| --- | --- | --- |
| Email | aziszkria08@gmail.com | `mailto:aziszkria08@gmail.com` |
| WhatsApp | +62 821 1775 3459 | `https://wa.me/6282117753459` |
| LinkedIn | linkedin.com/in/azis-zakaria | `https://www.linkedin.com/in/azis-zakaria-03a669362/` |
| GitHub | github.com/Aziszakaria08 | `https://github.com/Aziszakaria08` |

**Form**

| Elemen | Teks |
| --- | --- |
| Label | Nama · Email · Pesan |
| Placeholder pesan | Ceritakan singkat proses atau sistem yang ingin dirapikan |
| Tombol (accent) | Kirim pesan |
| Sukses | Terima kasih, pesan Anda sudah terkirim. |
| Error validasi (`--destructive`) | Mohon lengkapi kolom ini. / Format email belum benar. |

### 9.11 Footer

| Elemen | Teks |
| --- | --- |
| Wordmark | Azis Zakaria |
| Baris | IT Business Analyst · Ciamis, Indonesia |
| Tautan | Email · WhatsApp · LinkedIn · GitHub |
| Copyright (mono) | © 2026 Azis Zakaria |

### 9.12 Teks Halaman Studi Kasus

Struktur teks: **Judul → Ringkasan dampak → Meta → Konteks → Peran & pekerjaan → Artefak → Hasil (lime) → Pembelajaran.**

---

#### 01 · Odoo ERP — PT Batu Wangi Putra Sejahtera
`slug: odoo-erp-batu-wangi`

| Elemen | Teks |
| --- | --- |
| Judul | Dari ±7.950 data berantakan ke Odoo yang dipakai 19 orang |
| Ringkasan dampak | Menyiapkan data, hak akses, dan panduan agar Odoo 18 siap go-live, lalu menguji alurnya sebelum dipakai. |
| Klien | PT Batu Wangi Putra Sejahtera |
| Peran | Business Analyst, tim implementasi 3 orang |
| Periode | Des 2025 – Apr 2026 |
| Tools | Odoo 18 · draw.io · Excel · BPMN · RBAC · UAT |

**Konteks**
> PT Batu Wangi Putra Sejahtera beralih ke Odoo ERP. Saya bergabung di tim implementasi 3 orang dari PT Rekatama Digdaya Solusi sebagai Business Analyst. Tanggung jawab saya: kesiapan data, hak akses, dan panduan pengguna menjelang go-live.
>
> Tantangannya, data lama tidak seragam. Nama pelanggan berbeda-beda untuk entitas yang sama, dokumen kendaraan tidak rapi, dan varian produk belum sesuai struktur Odoo. Proses bisnis dari workshop juga harus menjadi dokumen yang langsung bisa dipakai developer.

**Peran & pekerjaan**
1. **Membersihkan ±7.950 data master** untuk migrasi 2 bulan: 6.000 pesanan, 1.138 varian produk, 548 pelanggan, 206 kendaraan, dan 59 supplier. Menghapus duplikat, menyeragamkan nama pelanggan, merapikan dokumen kendaraan, memetakan varian ke struktur produk Odoo, dan menyesuaikan kolom ke template impor.
2. **Menurunkan workshop menjadi BPMN dan User Story** di draw.io untuk 6 area fungsional: Penjualan, Jasa Timbang, Delivery Order, Faktur, Akuntansi/Pajak, dan Pembelian.
3. **Menyusun matriks RBAC 19 pengguna** di Excel bersama BA klien, sebagai acuan developer mengonfigurasi akses.
4. **Menulis 4 buku panduan pengguna** (Jasa Timbang, Penjualan, Pembelian Aset, Pembelian Barang Biaya) dan menginput 264 akun COA, dengan akun aktif dibatasi sesuai alur panduan.
5. **Menguji sebelum go-live:** 34 skenario dari 4 User Story pada alur Order Penjualan, Pengiriman, dan Jasa Timbang.

**Artefak (DiagramViewer / galeri)**

| Artefak | Caption (mono) | Catatan alt |
| --- | --- | --- |
| BPMN proses Jasa Timbang | BPMN · JASA TIMBANG | "Diagram BPMN alur proses Jasa Timbang" (samarkan data sensitif) |
| Cuplikan matriks RBAC | RBAC · 19 PENGGUNA | "Tabel matriks hak akses pengguna menurut peran" (samarkan nama) |
| Tabel sebelum–sesudah pembersihan data | DATA · SEBELUM–SESUDAH | "Perbandingan data pelanggan sebelum dan sesudah diseragamkan" |
| Halaman buku panduan | PANDUAN · PENJUALAN | "Contoh halaman buku panduan pengguna modul Penjualan" |

**Hasil (panel lime)**

| Metrik | Label |
| --- | --- |
| 19 | Pengguna memakai sistem; 8 peran |
| ±7.950 | Data master siap migrasi |
| 5 + 7 | Bug dan revisi ditemukan dari 34 skenario uji, diteruskan ke developer |

> Sistem Odoo 18 go-live dan dipakai 19 pengguna.

**Pembelajaran**
> Migrasi ditentukan sebelum sistem menyala. Kualitas data, kejelasan hak akses, dan panduan yang sesuai alur nyata menentukan apakah pengguna mau memakai sistem baru.

---

#### 02 · Sistem KPI — Perumda Tirta Ayu Tegal
`slug: kpi-perumda-tirta-ayu`

| Elemen | Teks |
| --- | --- |
| Judul | Menertibkan penilaian kinerja 138 karyawan dari Excel |
| Ringkasan dampak | Memetakan indikator, target, dan aturan hitung KPI menjadi dokumen terstruktur yang kini dipakai untuk laporan kinerja bulanan. |
| Klien | Perumda Tirta Ayu Tegal |
| Peran | Business Analyst |
| Periode | Apr 2026 – Sep 2026 |
| Tools | Excel · Dokumen terstruktur |

**Konteks**
> Penilaian kinerja karyawan Perumda berbasis Excel dengan indikator yang tersebar. Perumda butuh dasar yang rapi dan sesuai regulasi sebelum membangun aplikasi KPI.

**Peran & pekerjaan**
1. **Memetakan indikator kinerja, target, aturan perhitungan, dan data realisasi** untuk 138 karyawan di 29 jabatan dari Excel ke dokumen terstruktur.
2. **Memvalidasi indikator dan alur penilaian** bersama Bagian Kepegawaian dan Hukum agar sesuai regulasi dan tata kelola Perumda.

**Proyek lain di klien yang sama** (dua kartu kecil di bawah Peran)

| Proyek | Periode | Deskripsi |
| --- | --- | --- |
| Sistem E-Office | Sep 2026 | Merancang 3 skenario bisnis (Memo, Disposisi, Pengelolaan Surat) dari proses kerja Perumda untuk presentasi sistem kepada klien. |
| Demo Modul Inventory | Mei – Jun 2026 | Membangun demo untuk workshop klien berdasarkan masalah gudang: data terpisah dan pencatatan manual, selisih stok, pengelolaan bahan kimia dan material outdoor, pencegahan dead-stock dan over-ordering, serta penyederhanaan UoM pipa. |

**Hasil (panel lime)**

| Metrik | Label |
| --- | --- |
| 138 | Karyawan di 29 jabatan terpetakan |
| Bulanan | Penilaian berbasis Excel ini dipakai Perumda untuk laporan kinerja |

> Hasil pemetaan ini menjadi dasar aplikasi KPI yang sedang dipresentasikan ke PDAM.

**Pembelajaran**
> Aturan penilaian harus divalidasi bersama pihak yang bertanggung jawab atas regulasinya, bukan hanya pengguna sehari-hari.

---

#### 03 · Product Backlog — PT Bolasoft Indonesia
`slug: product-backlog-bolasoft`

| Elemen | Teks |
| --- | --- |
| Judul | ±245 User Story untuk aplikasi booking venue |
| Ringkasan dampak | Backlog yang menjadi acuan kerja 7 mahasiswa magang, dengan fase MVP berfokus pada booking lapangan. |
| Klien | PT Bolasoft Indonesia (melalui PT Indito.id) |
| Peran | Koordinator PKL dan Penyusun Product Backlog (paruh waktu) |
| Periode | Agu 2025 – Nov 2025 |
| Tools | Taiga · User Story · Product Backlog |

**Konteks**
> Aplikasi Bolasoft mengubah arah menjadi pengelolaan dan pemesanan venue serta fitur pertandingan. Tim magang butuh backlog yang jelas agar tahu apa yang dikerjakan lebih dulu.

**Peran & pekerjaan**
1. **Menyusun product backlog ±245 User Story untuk 9 peran pengguna**, dengan fase MVP berfokus pada booking lapangan.
2. **Mengelola backlog di Taiga** sebagai acuan kerja 7 mahasiswa magang.
3. **Mengoordinasikan dan mendampingi 19 siswa PKL SMK** dari 3 sekolah (PPLG dan GIM) secara paralel.

**Hasil (panel lime)**

| Metrik | Label |
| --- | --- |
| ±245 | User Story untuk 9 peran |
| 7 | Mahasiswa magang bekerja dengan backlog ini |

**Pembelajaran**
> Backlog yang baik membuat fokus MVP tetap jelas, terutama bagi tim yang baru belajar.

---

#### 04 · Produk ERP PDAM
`slug: produk-erp-pdam`

| Elemen | Teks |
| --- | --- |
| Judul | Produk ERP PDAM: dari BPMN sampai acceptance criteria |
| Ringkasan dampak | Dokumen kebutuhan lengkap untuk produk ERP PDAM yang sedang dikembangkan. BPMN menjadi acuan alur bagi developer dan PM. |
| Peran | Business Analyst, tim 3 orang |
| Periode | Okt 2026 – Dalam pengembangan |
| Tools | BPMN · BRD · FSD · User Story |

**Peran & pekerjaan**
- Menyusun **BPMN, BRD, FSD, dan User Story dengan acceptance criteria** untuk produk ERP PDAM.
- BPMN menjadi acuan alur proses bagi developer dan PM.

**Status (Badge lime "Dalam pengembangan")** — gunakan badge status, bukan panel Hasil, karena proyek belum selesai.

---

#### 05 · User Acceptance Testing — CV Inagro Jinawi
`slug: uat-inagro-jinawi`

| Elemen | Teks |
| --- | --- |
| Judul | Memimpin UAT bersama developer dan 3 key user |
| Ringkasan dampak | Bug yang ditemukan diperbaiki langsung dalam sesi dan dicatat. |
| Klien | CV Inagro Jinawi |
| Peran | Business Analyst |
| Periode | Jan 2026 – Feb 2026 |
| Tools | UAT · Pelacakan bug |

**Peran & pekerjaan**
- Memimpin sesi UAT bersama developer dan 3 key user (Business Operations Manager dan 2 tim ICS).
- Mencatat bug dan memastikan perbaikan dilakukan langsung dalam sesi.

---

#### 06 · Sistem Pendaftaran & Pembayaran SPP — PKBM Tunas Banjarsari
`slug: sistem-spp-pkbm`

| Elemen | Teks |
| --- | --- |
| Judul | Sistem pendaftaran dan pembayaran SPP untuk ±400 siswa |
| Ringkasan dampak | Aplikasi web dari pengumpulan kebutuhan sampai implementasi, dikerjakan sebagai skripsi. |
| Klien | PKBM Tunas Banjarsari (skripsi) |
| Peran | Pengembang dan analis |
| Periode | Mar – Jun 2026 |
| Tools | React · Laravel · MySQL · UML |

**Peran & pekerjaan**
1. **Mengembangkan aplikasi web** untuk ±400 siswa dengan React, Laravel, dan MySQL, dari pengumpulan kebutuhan hingga implementasi.
2. **Menerapkan metode Prototyping** untuk mempercepat pengumpulan kebutuhan dari pihak sekolah.
3. **Merancang arsitektur dengan pemodelan UML:** Use Case, Sequence, Activity, dan Class Diagram.

---

## 10. Aset & Hal yang Perlu Dikonfirmasi

**Aset**
- [ ] Foto Azis untuk avatar (atau gunakan inisial "AZ")
- [ ] File CV PDF untuk tombol "Unduh CV"
- [ ] Preview kartu karya 4:3 (cuplikan artefak asli, data sensitif disamarkan)
- [ ] Artefak per studi kasus: BPMN, RBAC, sebelum–sesudah data, halaman panduan, template User Story, skenario UAT
- [ ] OG image 1200×630 sesuai token

**Konfirmasi**
1. **Izin klien.** Pastikan nama klien dan dokumen boleh ditampilkan. Jika tidak, ganti dengan deskripsi umum ("perusahaan distribusi", "perusahaan air minum daerah").
2. **Konsistensi tanggal di CV** (lihat catatan di 9.7).
3. **Studi kasus 04 dan 05** tidak punya angka hasil. Dibuat singkat dan jujur; jangan menambahkan angka yang tidak ada di CV.
4. **Teks di luar CV.** Headline hero, lead, "Cara kerja" 01–04, kalimat penutup kontak, dan baris "Pembelajaran" adalah copy sintesis dari isi CV. Sesuaikan jika kurang mewakili.

---

*Akhir dokumen DESIGN.md*
