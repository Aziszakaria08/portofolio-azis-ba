"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Project } from "@/types/database.types";

interface ProjectsFilterGridProps {
  projects: Project[];
}

const CATEGORY_TABS = ["All", "ERP & BPMN", "System Analysis", "UAT & Backlog"];

export function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  const [activeCategory, setActiveCategory] = React.useState<string>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="mt-10 space-y-8">
      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList aria-label="Filter kategori studi kasus">
          {CATEGORY_TABS.map((category) => (
            <TabsTrigger key={category} value={category}>
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {filteredProjects.length === 0 ? (
        <div className="rounded-[var(--radius-card)] bg-card p-12 text-center text-sm text-muted-foreground">
          Belum ada studi kasus untuk kategori ini.
        </div>
      ) : (
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] bg-card">
                <Image
                  src={
                    project.thumbnail_url ??
                    "/images/projects/erp-pdam-cover.svg"
                  }
                  alt={`Sampul studi kasus ${project.title}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <p className="line-clamp-2 font-heading text-sm font-semibold tracking-[-0.01em] text-foreground">
                    {project.title}
                  </p>
                  <p className="line-clamp-1 text-xs text-muted-foreground">
                    {project.client_name} · {project.category}
                  </p>
                </div>
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tools.slice(0, 3).map((tool) => (
                  <Badge key={tool} variant="muted" className="font-mono">
                    {tool}
                  </Badge>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
