import { DiagramViewer } from "@/components/shared/DiagramViewer";
import type { ProjectWithArtifacts } from "@/types/database.types";

interface CaseStudyNarrativeProps {
  project: ProjectWithArtifacts;
}

interface NarrativeBlock {
  step: string;
  title: string;
  body: string;
  accent?: boolean;
}

export function CaseStudyNarrative({ project }: CaseStudyNarrativeProps) {
  const narrativeBlocks: NarrativeBlock[] = [
    {
      step: "01",
      title: "Konteks & masalah bisnis",
      body: project.context,
    },
    {
      step: "02",
      title: "Peran & metodologi BA",
      body: project.role_method,
    },
    {
      step: "04",
      title: "Hasil & dampak terukur",
      body: project.impact,
      accent: true,
    },
    {
      step: "05",
      title: "Pembelajaran utama",
      body: project.learnings,
    },
  ];

  return (
    <div className="space-y-14 pt-12">
      <div className="grid gap-4 sm:grid-cols-2">
        {narrativeBlocks.slice(0, 2).map((block) => (
          <div
            key={block.step}
            className="rounded-[var(--radius-card)] bg-card p-6"
          >
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
              {block.step}
            </p>
            <p className="mt-2 font-heading text-base font-semibold tracking-[-0.01em] text-foreground">
              {block.title}
            </p>
            <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted-foreground">
              {block.body}
            </p>
          </div>
        ))}
      </div>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
              03
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-[-0.03em] text-foreground">
              Galeri artefak interaktif
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Drag untuk menggeser · Scroll untuk zoom
          </p>
        </div>

        {project.project_artifacts.length === 0 ? (
          <div className="rounded-[var(--radius-card)] bg-card p-10 text-center text-sm text-muted-foreground">
            Belum ada artefak visual yang ditautkan pada studi kasus ini.
          </div>
        ) : (
          <div className="space-y-4">
            {project.project_artifacts.map((artifact) => (
              <DiagramViewer key={artifact.id} artifact={artifact} />
            ))}
          </div>
        )}
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {narrativeBlocks.slice(2).map((block) => (
          <div
            key={block.step}
            className={
              block.accent
                ? "rounded-[var(--radius-card)] bg-accent p-6 text-accent-foreground"
                : "rounded-[var(--radius-card)] bg-card p-6"
            }
          >
            <p
              className={
                block.accent
                  ? "font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-accent-foreground"
                  : "font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground"
              }
            >
              {block.step}
            </p>
            <p className="mt-2 font-heading text-base font-semibold tracking-[-0.01em]">
              {block.title}
            </p>
            <p
              className={
                block.accent
                  ? "mt-3 text-sm leading-relaxed text-accent-foreground"
                  : "mt-3 line-clamp-4 text-sm leading-relaxed text-muted-foreground"
              }
            >
              {block.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
