import { SectionHeader } from "@/components/shared/SectionHeader";
import { ExpandableList } from "@/components/shared/ExpandableList";
import { Badge } from "@/components/ui/badge";
import type { Skill, SkillCategory } from "@/types/database.types";

interface SkillsSectionProps {
  skills: Skill[];
}

const CATEGORY_META: Record<
  SkillCategory,
  { title: string; subtitle: string }
> = {
  BA_AGILE: {
    title: "Business Analysis & Agile",
    subtitle: "Elisitasi, pemodelan proses, backlog & validasi UAT",
  },
  ERP_DATA: {
    title: "ERP & Data",
    subtitle: "Migrasi master data, perancangan ERD & validasi SQL",
  },
  TECH_PROTO: {
    title: "Technical & Prototyping",
    subtitle: "Wireframing, diagramming & konteks pengembangan web",
  },
};

const CATEGORY_ORDER: SkillCategory[] = ["BA_AGILE", "ERP_DATA", "TECH_PROTO"];

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id="keahlian"
      className="border-t border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Kompetensi & Tech Stack"
          title="Keahlian lintas bisnis, data & teknis"
          description="Metodologi Business Analysis dengan pemahaman teknis web development."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {CATEGORY_ORDER.map((categoryKey) => {
            const meta = CATEGORY_META[categoryKey];
            const categorySkills = skills.filter(
              (skill) => skill.category === categoryKey
            );

            return (
              <div
                key={categoryKey}
                className="rounded-[var(--radius-card)] bg-card p-6"
              >
                <p className="font-heading text-base font-semibold tracking-[-0.01em] text-foreground">
                  {meta.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {meta.subtitle}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  <ExpandableList
                    items={categorySkills.map((skill) => (
                      <Badge
                        key={skill.id}
                        variant="secondary"
                        className="px-2.5 py-1 text-xs"
                      >
                        {skill.name}
                      </Badge>
                    ))}
                    visibleCount={5}
                    labelShow="Lihat semua"
                    className="flex w-full flex-wrap gap-1.5"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
