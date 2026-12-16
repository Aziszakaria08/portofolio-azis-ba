import type {
  Experience,
  Organization,
  ProfileSettings,
  Project,
  ProjectArtifact,
  ProjectWithArtifacts,
  Skill,
} from "@/types/database.types";
import {
  FALLBACK_EXPERIENCES,
  FALLBACK_ORGANIZATIONS,
  FALLBACK_PROFILE,
  FALLBACK_PROJECTS,
  FALLBACK_SKILLS,
} from "./fallback-data";
import { createSupabasePublicClient } from "./server";

/**
 * Mengambil pengaturan profil dan KPI Hero dari Supabase (dengan fallback aman).
 */
export async function getProfileSettings(): Promise<ProfileSettings> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return FALLBACK_PROFILE;

  const { data, error } = await supabase
    .from("profile_settings")
    .select("*")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) {
    return FALLBACK_PROFILE;
  }

  return data as ProfileSettings;
}

/**
 * Mengambil daftar pengalaman kerja & magang terurut dari terbaru.
 */
export async function getExperiences(): Promise<Experience[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return FALLBACK_EXPERIENCES;

  const { data, error } = await supabase
    .from("experiences")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return FALLBACK_EXPERIENCES;
  }

  return data as Experience[];
}

/**
 * Mengambil daftar studi kasus unggulan untuk halaman utama.
 */
export async function getFeaturedProjects(): Promise<Project[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return FALLBACK_PROJECTS.filter((project) => project.is_featured);
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("is_featured", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return FALLBACK_PROJECTS.filter((project) => project.is_featured);
  }

  return data as Project[];
}

/**
 * Mengambil detail studi kasus beserta daftar artefak (BPMN, ERD, Wireframe, UAT).
 */
export async function getProjectBySlug(
  slug: string
): Promise<ProjectWithArtifacts | null> {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return FALLBACK_PROJECTS.find((project) => project.slug === slug) ?? null;
  }

  const { data: project, error: projectError } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (projectError || !project) {
    return FALLBACK_PROJECTS.find((item) => item.slug === slug) ?? null;
  }

  const { data: artifacts, error: artifactsError } = await supabase
    .from("project_artifacts")
    .select("*")
    .eq("project_id", (project as Project).id)
    .order("sort_order", { ascending: true });

  return {
    ...(project as Project),
    project_artifacts: artifactsError
      ? []
      : ((artifacts ?? []) as ProjectArtifact[]),
  };
}

/**
 * Mengambil seluruh slug proyek untuk static generation dan sitemap.
 */
export async function getAllProjectSlugs(): Promise<string[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return FALLBACK_PROJECTS.map((project) => project.slug);
  }

  const { data, error } = await supabase
    .from("projects")
    .select("slug")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return FALLBACK_PROJECTS.map((project) => project.slug);
  }

  return (data as Array<{ slug: string }>).map((item) => item.slug);
}

/**
 * Mengambil daftar keahlian berdasarkan urutan.
 */
export async function getSkills(): Promise<Skill[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return FALLBACK_SKILLS;

  const { data, error } = await supabase
    .from("skills")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return FALLBACK_SKILLS;
  }

  return data as Skill[];
}

/**
 * Mengambil daftar pendidikan, pelatihan, dan organisasi.
 */
export async function getOrganizations(): Promise<Organization[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return FALLBACK_ORGANIZATIONS;

  const { data, error } = await supabase
    .from("organizations")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return FALLBACK_ORGANIZATIONS;
  }

  return data as Organization[];
}
