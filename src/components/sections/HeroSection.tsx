import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { MetricCard } from "@/components/shared/MetricCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ProfileSettings } from "@/types/database.types";

interface HeroSectionProps {
  profile: ProfileSettings;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const metrics = Array.isArray(profile.metrics_json)
    ? profile.metrics_json
    : [];

  return (
    <section
      id="beranda"
      className="px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 border-b border-border pb-10 sm:flex-row sm:items-center sm:justify-between">
          <Badge variant="accent" className="w-fit gap-2 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-foreground" />
            {profile.current_status}
          </Badge>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Portfolio {new Date().getFullYear()}
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-5">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-secondary sm:h-20 sm:w-20">
                <Image
                  src="/images/profil-avatar.jpeg"
                  alt={`Foto profil ${profile.full_name}, IT Business Analyst`}
                  fill
                  priority
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {profile.full_name}
                </p>
                <p className="text-sm text-muted-foreground">
                  Based in Indonesia · Open to opportunities
                </p>
              </div>
            </div>

            <h1 className="mt-8 font-heading text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.04em] text-foreground sm:text-6xl">
              Hi, I&rsquo;m {profile.full_name.split(" ")[0]}.
              <span className="block text-muted-foreground">
                IT Business Analyst.
              </span>
            </h1>

            <p className="mt-6 line-clamp-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              {profile.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
                Berpengalaman di
              </span>
              <Link
                href="#pengalaman"
                className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 transition-colors hover:underline"
              >
                lihat rekam jejak
                <ArrowDownRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="#studi-kasus">
                  Lihat Studi Kasus
                  <ArrowDownRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#kontak">
                  Hubungi Saya
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-3">
              {metrics.map((metric) => (
                <MetricCard
                  key={metric.label}
                  value={metric.value}
                  label={metric.label}
                  accent={metric.accent}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
