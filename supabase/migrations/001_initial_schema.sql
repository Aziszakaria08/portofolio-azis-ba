-- ============================================================================
-- 001_initial_schema.sql
-- Skema Database Portofolio IT Business Analyst (Azis Zakaria)
-- Mengacu pada: design_architecture_specification.md
-- ============================================================================

-- Aktifkan ekstensi UUID jika belum aktif
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. TABEL INTI
-- ============================================================================

-- 1.1. Pengaturan Profil & KPI Hero
CREATE TABLE IF NOT EXISTS public.profile_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  headline TEXT NOT NULL,
  current_status TEXT NOT NULL,
  summary TEXT NOT NULL,
  cv_url TEXT,
  metrics_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 1.2. Pengalaman Kerja & Magang
CREATE TABLE IF NOT EXISTS public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  period_label TEXT NOT NULL,
  is_current BOOLEAN NOT NULL DEFAULT FALSE,
  summary TEXT NOT NULL,
  logo_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 1.3. Proyek / Studi Kasus
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  client_name TEXT NOT NULL,
  category TEXT NOT NULL,
  period_label TEXT NOT NULL,
  context TEXT NOT NULL,
  role_method TEXT NOT NULL,
  impact TEXT NOT NULL,
  learnings TEXT NOT NULL,
  tools TEXT[] NOT NULL DEFAULT '{}',
  thumbnail_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 1.4. Artefak Studi Kasus (BPMN, ERD, Wireframe, UAT)
CREATE TABLE IF NOT EXISTS public.project_artifacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  artifact_type TEXT NOT NULL CHECK (artifact_type IN ('BPMN', 'ERD', 'WIREFRAME', 'UAT', 'OTHER')),
  image_url TEXT NOT NULL,
  caption TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 1.5. Keahlian & Tech Stack
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('BA_AGILE', 'ERP_DATA', 'TECH_PROTO')),
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 1.6. Pendidikan, Pelatihan & Organisasi
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  organizer TEXT NOT NULL,
  period_label TEXT NOT NULL,
  description TEXT NOT NULL,
  photo_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 1.7. Pesan Kontak Masuk
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name TEXT NOT NULL,
  sender_email TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 2. INDEX UNTUK PERFORMA QUERY
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_experiences_sort_order ON public.experiences(sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_featured_sort ON public.projects(is_featured, sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_project_artifacts_project_sort ON public.project_artifacts(project_id, sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_skills_category_sort ON public.skills(category, sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_organizations_sort_order ON public.organizations(sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON public.contact_messages(created_at DESC);

-- ============================================================================
-- 3. TRIGGER UPDATED_AT PADA PROFILE_SETTINGS
-- ============================================================================

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_profile_settings_updated_at ON public.profile_settings;
CREATE TRIGGER trg_profile_settings_updated_at
  BEFORE UPDATE ON public.profile_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 4. ROW LEVEL SECURITY (RLS)
-- ============================================================================

ALTER TABLE public.profile_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_artifacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Kebijakan Public (anon): SELECT pada 6 tabel konten
CREATE POLICY "Public read profile_settings"
  ON public.profile_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read experiences"
  ON public.experiences FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read projects"
  ON public.projects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read project_artifacts"
  ON public.project_artifacts FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read skills"
  ON public.skills FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read organizations"
  ON public.organizations FOR SELECT
  TO anon, authenticated
  USING (true);

-- Kebijakan Public (anon): INSERT pada contact_messages
CREATE POLICY "Public insert contact_messages"
  ON public.contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Kebijakan Admin (authenticated): Full Access pada semua tabel
CREATE POLICY "Admin all profile_settings"
  ON public.profile_settings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin all experiences"
  ON public.experiences FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin all projects"
  ON public.projects FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin all project_artifacts"
  ON public.project_artifacts FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin all skills"
  ON public.skills FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin all organizations"
  ON public.organizations FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin read update delete contact_messages"
  ON public.contact_messages FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admin update contact_messages"
  ON public.contact_messages FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin delete contact_messages"
  ON public.contact_messages FOR DELETE
  TO authenticated
  USING (true);
