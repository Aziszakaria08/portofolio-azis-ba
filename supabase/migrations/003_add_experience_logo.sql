-- ============================================================================
-- 003_add_experience_logo.sql
-- Menambahkan kolom logo_url pada tabel experiences
-- ============================================================================

ALTER TABLE public.experiences
  ADD COLUMN IF NOT EXISTS logo_url TEXT;

COMMENT ON COLUMN public.experiences.logo_url IS
  'Path/URL logo perusahaan. Gunakan PNG transparan di public/images/experience.';
