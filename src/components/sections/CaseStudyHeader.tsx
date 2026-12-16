import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ProjectWithArtifacts } from "@/types/database.types";

interface CaseStudyHeaderProps {
  project: ProjectWithArtifacts;
}

export function CaseStudyHeader({ project }: CaseStudyHeaderProps) {
  const meta = [
    { label: "Tipe", value: project.category },
    { label: "Klien", value: project.client_name },
    { label: "Kategori", value: project.period_label },
  ];

  return (
    <header className="space-y-8 border-b border-border pb-10">
      <Link
        href="/#studi-kasus"
        className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke daftar studi kasus
      </Link>

      <div className="space-y-5">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
          <span className="font-heading text-lg font-semibold tracking-[-0.03em] text-accent-foreground">
            {project.client_name.charAt(0)}
          </span>
        </div>

        <h1 className="font-heading text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
          {project.title}
        </h1>
        <p className="line-clamp-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {project.impact}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3">
        {meta.map((item) => (
          <div key={item.label} className="space-y-1">
            <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
              {item.label}
            </dt>
            <dd className="text-sm font-medium text-foreground">{item.value}</dd>
          </div>
        ))}
      </dl>

      {project.tools.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <Badge key={tool} variant="muted" className="font-mono">
              {tool}
            </Badge>
          ))}
        </div>
      ) : null}
    </header>
  );
}
