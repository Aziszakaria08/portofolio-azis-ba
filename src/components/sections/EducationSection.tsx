import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { AutoScrollRow } from "@/components/shared/AutoScrollRow";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import type { Organization } from "@/types/database.types";

interface EducationSectionProps {
  organizations: Organization[];
}

export function EducationSection({ organizations }: EducationSectionProps) {
  const educationItems = organizations.filter((item) =>
    item.title.toLowerCase().includes("s1")
  );
  const leadershipItems = organizations.filter(
    (item) => !item.title.toLowerCase().includes("s1")
  );

  return (
    <section
      id="pendidikan"
      className="border-t border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Pendidikan & Kepemimpinan"
          title="Latar belakang akademik, pelatihan & organisasi"
          description="Fondasi Sistem Informasi dengan pelatihan Scrum dan kontribusi organisasi."
        />

        <div className="mt-12 space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
              Pendidikan Formal
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:gap-6">
              {educationItems.map((edu) => (
                <SpotlightCard key={edu.id} className="p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">IPK 3,70</Badge>
                    <Badge variant="muted" className="font-mono">
                      {edu.period_label}
                    </Badge>
                  </div>
                  <p className="mt-4 font-heading text-lg font-semibold leading-snug tracking-[-0.01em] text-foreground">
                    {edu.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {edu.organizer}
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {edu.description}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
              Pelatihan &amp; Organisasi
            </p>
            <AutoScrollRow
              ariaLabel="Pelatihan dan organisasi"
              className="items-stretch pb-2"
            >
              {leadershipItems.map((org) => (
                <SpotlightCard
                  key={org.id}
                  className="flex w-[80vw] shrink-0 snap-start flex-col p-6 sm:w-[320px]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-heading text-base font-semibold leading-snug tracking-[-0.01em] text-foreground">
                      {org.title}
                    </p>
                    <Badge variant="muted" className="shrink-0 font-mono">
                      {org.period_label}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {org.organizer}
                  </p>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {org.description}
                  </p>
                </SpotlightCard>
              ))}
            </AutoScrollRow>
          </div>
        </div>
      </div>
    </section>
  );
}
