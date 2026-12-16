import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import {
  getExperiences,
  getFeaturedProjects,
  getOrganizations,
  getProfileSettings,
  getSkills,
} from "@/lib/supabase/queries";

export const revalidate = 3600;

export default async function HomePage() {
  const [profile, experiences, projects, skills, organizations] =
    await Promise.all([
      getProfileSettings(),
      getExperiences(),
      getFeaturedProjects(),
      getSkills(),
      getOrganizations(),
    ]);

  return (
    <>
      <HeroSection profile={profile} />
      <ExperienceSection experiences={experiences} />
      <ProjectsSection projects={projects} />
      <SkillsSection skills={skills} />
      <EducationSection organizations={organizations} />
      <ContactSection />
    </>
  );
}
