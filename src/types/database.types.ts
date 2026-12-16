export type ArtifactType = "BPMN" | "ERD" | "WIREFRAME" | "UAT" | "OTHER";

export type SkillCategory = "BA_AGILE" | "ERP_DATA" | "TECH_PROTO";

export type ProjectCategory =
  | "ERP & BPMN"
  | "System Analysis"
  | "UAT & Backlog"
  | string;

export interface HeroMetric {
  label: string;
  value: string;
  accent?: boolean;
}

export interface ProfileSettings {
  id: string;
  full_name: string;
  headline: string;
  current_status: string;
  summary: string;
  cv_url: string | null;
  metrics_json: HeroMetric[];
  updated_at: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period_label: string;
  is_current: boolean;
  summary: string;
  logo_url: string | null;
  sort_order: number;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client_name: string;
  category: ProjectCategory;
  period_label: string;
  context: string;
  role_method: string;
  impact: string;
  learnings: string;
  tools: string[];
  thumbnail_url: string | null;
  is_featured: boolean;
  sort_order: number;
}

export interface ProjectArtifact {
  id: string;
  project_id: string;
  title: string;
  artifact_type: ArtifactType;
  image_url: string;
  caption: string | null;
  sort_order: number;
}

export interface ProjectWithArtifacts extends Project {
  project_artifacts: ProjectArtifact[];
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  sort_order: number;
}

export interface Organization {
  id: string;
  title: string;
  organizer: string;
  period_label: string;
  description: string;
  photo_url: string | null;
  sort_order: number;
}

export interface ContactMessage {
  id: string;
  sender_name: string;
  sender_email: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface NewContactMessageInput {
  sender_name: string;
  sender_email: string;
  message: string;
}

export interface Database {
  public: {
    Tables: {
      profile_settings: {
        Row: ProfileSettings;
        Insert: Omit<ProfileSettings, "id" | "updated_at">;
        Update: Partial<Omit<ProfileSettings, "id" | "updated_at">>;
      };
      experiences: {
        Row: Experience;
        Insert: Omit<Experience, "id">;
        Update: Partial<Omit<Experience, "id">>;
      };
      projects: {
        Row: Project;
        Insert: Omit<Project, "id">;
        Update: Partial<Omit<Project, "id">>;
      };
      project_artifacts: {
        Row: ProjectArtifact;
        Insert: Omit<ProjectArtifact, "id">;
        Update: Partial<Omit<ProjectArtifact, "id">>;
      };
      skills: {
        Row: Skill;
        Insert: Omit<Skill, "id">;
        Update: Partial<Omit<Skill, "id">>;
      };
      organizations: {
        Row: Organization;
        Insert: Omit<Organization, "id">;
        Update: Partial<Omit<Organization, "id">>;
      };
      contact_messages: {
        Row: ContactMessage;
        Insert: NewContactMessageInput;
        Update: Partial<Omit<ContactMessage, "id" | "created_at">>;
      };
    };
  };
}
