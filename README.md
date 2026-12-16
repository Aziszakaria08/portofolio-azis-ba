# Portofolio IT Business Analyst — Azis Zakaria

Portofolio profesional **Azis Zakaria, IT Business Analyst**: pengalaman (ERP, BPMN, system analysis, UAT), studi kasus dengan artefak interaktif pan & zoom, dan form kontak yang tersimpan ke Supabase.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui (Radix) · Supabase · Zod + React Hook Form · lucide-react · react-zoom-pan-pinch · next-themes.

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local   # isi nilai Supabase bila sudah ada
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Tanpa env Supabase, aplikasi tetap berjalan memakai data fallback (`src/lib/supabase/fallback-data.ts`).

| Tujuan | Perintah |
| --- | --- |
| Dev server | `npm run dev` |
| Build produksi | `npm run build` |
| Typecheck | `npm run typecheck` |
| Lint | `npm run lint` |

## Setup Supabase

1. Buat project di [supabase.com](https://supabase.com) (region terdekat, mis. Singapore).
2. Di **SQL Editor**, jalankan berurutan:
   1. `supabase/migrations/001_initial_schema.sql`
   2. `supabase/migrations/002_storage_buckets.sql`
   3. `supabase/migrations/003_add_experience_logo.sql`
   4. `supabase/seed.sql`
3. Ambil **Project Settings → API**:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Isi kedua nilai itu ke `.env.local` (lokal) dan ke Environment Variables di Vercel (produksi).

> Form kontak menyimpan ke tabel `contact_messages` lewat RLS policy `Public insert contact_messages` (anon key cukup, tidak perlu service role key).

## Deploy ke Vercel

1. Push repo ini ke GitHub (lihat langkah di bawah).
2. Buka [vercel.com/new](https://vercel.com/new), import repository GitHub tersebut.
3. Framework preset terdeteksi otomatis: **Next.js** — biarkan Build Command `npm run build`, Output default.
4. Tambahkan Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` → `https://<domain-vercel-anda>` (dipakai untuk metadata SEO, `sitemap.xml`, dan `robots.txt`)
5. Klik **Deploy**. Setelah selesai, setiap push ke branch `main` akan otomatis deploy ulang.

## Setup GitHub

```bash
git remote add origin https://github.com/<username>/<nama-repo>.git
git branch -M main
git push -u origin main
```

Setelah repo ada di GitHub, sambungkan ke Vercel lewat **Add New → Project → Import Git Repository**.
