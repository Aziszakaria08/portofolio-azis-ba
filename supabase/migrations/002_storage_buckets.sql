-- ============================================================================
-- 002_storage_buckets.sql
-- Konfigurasi Bucket Supabase Storage untuk Gambar Artefak & Dokumen CV PDF
-- ============================================================================

-- Bucket publik untuk gambar artefak (BPMN, ERD, Wireframe, UAT), thumbnail, dan foto profil
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  true,
  10485760, -- 10 MB
  ARRAY['image/webp', 'image/png', 'image/jpeg', 'image/svg+xml']
)
ON CONFLICT (id) DO NOTHING;

-- Bucket publik untuk file PDF CV
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-docs',
  'portfolio-docs',
  true,
  10485760, -- 10 MB
  ARRAY['application/pdf']
)
ON CONFLICT (id) DO NOTHING;

-- Kebijakan Storage: Publik dapat membaca file pada kedua bucket
CREATE POLICY "Public read portfolio-media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'portfolio-media');

CREATE POLICY "Public read portfolio-docs"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'portfolio-docs');

-- Kebijakan Storage: Hanya admin (authenticated) yang dapat upload, update, dan hapus
CREATE POLICY "Admin manage portfolio-media"
  ON storage.objects FOR ALL
  TO authenticated
  USING (bucket_id = 'portfolio-media')
  WITH CHECK (bucket_id = 'portfolio-media');

CREATE POLICY "Admin manage portfolio-docs"
  ON storage.objects FOR ALL
  TO authenticated
  USING (bucket_id = 'portfolio-docs')
  WITH CHECK (bucket_id = 'portfolio-docs');
