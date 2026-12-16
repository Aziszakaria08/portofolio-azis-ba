import { SectionHeader } from "@/components/shared/SectionHeader";
import type { Project } from "@/types/database.types";
import { ProjectsFilterGrid } from "./ProjectsFilterGrid";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="studi-kasus"
      className="border-t border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Studi Kasus Terpilih"
          title="Karya & studi kasus pilihan"
          description="Alur ringkas: Konteks → Peran → Artefak → Hasil."
        />
        <ProjectsFilterGrid projects={projects} />
      </div>
    </section>
  );
}
