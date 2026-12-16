<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# AGENTS.md — Alur Kerja & Aturan Teknis

Panduan operasional untuk agen AI yang bekerja pada repositori ini.
**Dokumen pasangan:** [`DESIGN.md`](./DESIGN.md) mengatur bahasa visual; dokumen ini mengatur proses kerja.

---

## 1. Ringkasan Proyek

Portofolio profesional **Azis Zakaria, IT Business Analyst** — menampilkan pengalaman (ERP, BPMN, system analysis, UAT), studi kasus dengan artefak interaktif pan & zoom, dan form kontak yang tersimpan ke Supabase.

**Stack:** Next.js 16 (App Router, RSC) · React 19 · TypeScript strict · Tailwind CSS v4 · shadcn/ui (Radix) · Supabase · Zod + React Hook Form · lucide-react · react-zoom-pan-pinch · next-themes.

---

## 2. Perintah

Script dijalankan lewat `package.json`. Gunakan **npm** (lockfile: `package-lock.json`).

| Tujuan | Perintah |
| --- | --- |
| Dev server | `npm run dev` |
| Build produksi | `npm run build` |
| Server produksi | `npm run start` |
| Typecheck | `npm run typecheck` |
| Lint | `npm run lint` |

**Wajib** sebelum menandai tugas selesai: `npm run typecheck` **dan** `npm run lint` harus bersih (nol error).

> Catatan lingkungan Windows: jika `npm` terblokir execution policy, panggil binary langsung —
> `node node_modules\typescript\bin\tsc --noEmit` dan `node node_modules\eslint\bin\eslint.js .`

**Port:** dev server default `3000`. Jika port sudah dipakai, jangan matikan proses milik pengguna tanpa konfirmasi — pakai port lain (`--port 3111`) untuk verifikasi.

---

## 3. Alur Kerja Standar

Untuk setiap perubahan, ikuti urutan ini:

1. **Baca sebelum menulis.** Buka file target dan file terkait (token, komponen ui, tipe). Jangan mengusulkan perubahan pada kode yang belum dibaca.
2. **Tentukan lapisan.** Apakah perubahan menyentuh data (`lib/supabase/queries.ts`, `types`), presentasi (`components`), atau keduanya?
3. **Terapkan sesuai kontrak.** Warna/radius/tipografi mengikuti `DESIGN.md`. Struktur folder mengikuti §5.
4. **Jaga Server Component default.** `"use client"` hanya untuk komponen daun interaktif.
5. **Verifikasi.** `typecheck` → `lint` → jalankan dev server dan cek halaman yang berubah (HTML dan/atau screenshot).
6. **Bersihkan.** Hentikan dev server yang Anda jalankan sendiri; hapus log/artefak sementara dari repo.

Jika tugas melibatkan perubahan lintas banyak file atau keputusan arsitektur, susun rencana singkat lebih dulu sebelum menyentuh kode.

---

## 4. Struktur Folder (kontrak)

```text
src/
├── app/
│   ├── (public)/
│   │   ├── layout.tsx                # Navbar + Footer + fetch profil
│   │   ├── page.tsx                  # Landing (RSC, ISR 1 jam)
│   │   └── projects/[slug]/          # Detail studi kasus (SSG/ISR, generateMetadata)
│   ├── layout.tsx                    # Root layout: font, ThemeProvider, metadata
│   ├── globals.css                   # Tailwind v4 + design tokens
│   ├── robots.ts / sitemap.ts        # SEO
├── components/
│   ├── ui/                           # Primitif shadcn-style (button, card, badge, tabs, dialog, input, textarea)
│   ├── layout/                       # Navbar, Footer, ThemeProvider, ThemeToggle
│   ├── sections/                     # Section halaman (Hero, Experience, Projects, Skills, Education, Contact, CaseStudy*)
│   └── shared/                       # SectionHeader, MetricCard, DiagramViewer, DiagramCanvas, SocialIcons
├── actions/                          # Server Actions (contact.actions.ts)
├── lib/
│   ├── supabase/                     # server.ts, client.ts, queries.ts, fallback-data.ts
│   ├── validations/                  # Skema Zod
│   └── utils.ts                      # cn(), formatDateID()
└── types/
    └── database.types.ts             # Tipe konten & Database
```

**Aturan penempatan:** jangan menaruh query di `components/`; jangan menaruh primitif UI di `sections/`; jangan menduplikasi komponen yang sudah ada di `ui/`.

---

## 5. Aturan Teknis

### 5.1 Komponen & Rendering
- **Server Components by default.** Halaman dan section statis tetap RSC.
- `"use client"` hanya pada: `Navbar` (menu mobile), `ThemeToggle`, `ProjectsFilterGrid` (filter tab), `ContactForm`, `DiagramViewer`/`DiagramCanvas`, dan primitif Radix yang butuh interaksi.
- Batas ukuran file komponen **~150 baris**. Jika melebihi, pecah menjadi sub-komponen.
- Semua props wajib punya `interface` eksplisit.

### 5.2 TypeScript
- **Zero `any`.** Tidak ada `as any`, `@ts-ignore`, atau `@ts-expect-error` tanpa alasan tertulis.
- Semua data konten memakai tipe dari `src/types/database.types.ts`.
- Union type untuk kategori (`SkillCategory`, `ArtifactType`) — jangan string bebas.

### 5.3 Data & Supabase
- **Dilarang** memanggil Supabase langsung dari komponen. Semua query di `src/lib/supabase/queries.ts`.
- Mutasi data hanya lewat **Server Actions** di `src/actions/` dengan validasi Zod di server.
- `src/lib/supabase/fallback-data.ts` dipakai saat env belum ada — jangan dihapus, dan jaga bentuk datanya tetap sesuai skema.
- Env yang dipakai: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`. **Jangan hardcode** kredensial atau URL absolut.

### 5.4 Styling (ringkasan; detail di `DESIGN.md`)
- Warna, radius, dan font hanya lewat token semantik. **Tidak ada hex di komponen.**
- Dilarang memakai palet bawaan Tailwind untuk makna desain (`emerald`, `slate`, `blue`).
- Button/badge/tab = pill; kartu = `rounded-[var(--radius-card)]` tanpa border/shadow.
- Tailwind utility + `cn()` dari `@/lib/utils`. Inline style hanya untuk nilai dinamis.

### 5.5 Aksesibilitas
- Setiap elemen interaktif harus dapat difokuskan dan punya label (`aria-label` untuk tombol ikon).
- Gambar wajib punya `alt` deskriptif; gambar dekoratif `alt=""`.
- Jangan menghapus `focus-visible` ring.
- Kontras teks minimal WCAG AA di light maupun dark.

### 5.6 Performa & SEO
- Semua gambar lewat `next/image` dengan `sizes` yang sesuai; `priority` hanya untuk gambar above-the-fold.
- Halaman detail studi kasus wajib punya `generateMetadata()`.
- Pertahankan `export const revalidate = 3600` pada halaman konten kecuali ada alasan kuat untuk mengubahnya.
- `generateStaticParams()` harus tetap berfungsi (slug dari Supabase). Untuk slug baru, build ulang atau gunakan revalidasi.

### 5.7 Bahasa & Konten
- Bahasa UI: **Indonesia** untuk narasi; istilah teknis tetap Inggris (BPMN, UAT, backlog).
- Gaya label metadata: mono uppercase, mis. `TYPE`, `KLIEN`, `KATEGORI`.
- Nada: profesional, ringkas, tanpa superlative pemasaran.

---

## 6. Definition of Done

Sebuah perubahan dianggap selesai jika:

- [ ] `npm run typecheck` bersih
- [ ] `npm run lint` bersih (nol error; warning baru tidak diperkenalkan)
- [ ] Halaman terkait dirender tanpa error di dev server
- [ ] Tidak ada hex/ warna Tailwind default baru di komponen
- [ ] Token & radius mengikuti `DESIGN.md`
- [ ] Semua query baru berada di `lib/supabase/queries.ts`
- [ ] Tipe baru ditambahkan ke `types/database.types.ts` dan tidak memakai `any`
- [ ] Dev server yang dijalankan sendiri sudah dihentikan
- [ ] Tidak ada file sementara/log yang tertinggal di repo

---

## 7. Jebakan yang Sudah Diketahui

- **Folder rute ber-tanda kurung siku** (`src/app/(public)/projects/[slug]/`) tidak bisa dibaca sebagian tool file berbasis glob — baca lewat path literal atau shell (`Get-Content -LiteralPath`).
- **`next dev` menulis ulang blok di bagian atas file ini.** Jangan hapus blok `nextjs-agent-rules` / `nextjs-agent-upgrade`; perubahan hanya akan dibuat ulang.
- **Dua dev server** dapat berjalan bersamaan; pastikan Anda memverifikasi port yang benar (`3000` vs port lain).
- **Dark mode bukan default lagi.** `ThemeProvider` memakai `defaultTheme="light"`. Jangan mengubahnya tanpa permintaan eksplisit.
- **Artefak contoh** (`public/images/artifacts/*.svg`) dan cover proyek sudah diselaraskan ke tema terang — jika menambah aset baru, ikuti palet di `DESIGN.md` agar tidak ada blok gelap yang bertabrakan.
