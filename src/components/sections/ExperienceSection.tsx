import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { AutoScrollRow } from "@/components/shared/AutoScrollRow";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import type { Experience } from "@/types/database.types";

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <section
      id="pengalaman"
      className="border-t border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Pengalaman Profesional"
          title="Rekam jejak analisis bisnis & implementasi sistem"
          description="Pengalaman lintas ERP sektor publik, ritel F&B, dan produk software."
        />

        <AutoScrollRow
          ariaLabel="Rekam jejak pengalaman profesional"
          className="mt-10 items-stretch pb-2"
        >
          {experiences.map((exp) => (
            <SpotlightCard
              key={exp.id}
              className="flex w-[86vw] shrink-0 snap-start flex-col p-6 sm:w-[360px]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary p-1.5">
                    {exp.logo_url ? (
                      <Image
                        src={exp.logo_url}
                        alt={`Logo ${exp.company}`}
                        width={96}
                        height={96}
                        sizes="48px"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span className="font-heading text-base font-semibold text-foreground">
                        {exp.company.charAt(0)}
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
                    {exp.period_label}
                  </p>
                </div>
                {exp.is_current ? (
                  <Badge variant="accent" className="shrink-0 gap-1.5 px-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-foreground" />
                    Aktif
                  </Badge>
                ) : null}
              </div>

              <h3 className="mt-4 font-heading text-lg font-semibold leading-snug tracking-[-0.02em] text-foreground">
                {exp.role}
              </h3>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {exp.company}
              </p>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {exp.summary}
              </p>
            </SpotlightCard>
          ))}
        </AutoScrollRow>
      </div>
    </section>
  );
}
