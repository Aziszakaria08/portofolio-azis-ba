import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/SocialIcons";

interface FooterProps {
  fullName: string;
}

const SOCIAL_LINKS = [
  { href: "mailto:azis.zkria08@gmail.com", label: "Email" },
  { href: "https://wa.me/6282117753459", label: "WhatsApp" },
  {
    href: "https://github.com/aziszakaria08",
    label: "GitHub",
    icon: GitHubIcon,
  },
  {
    href: "https://linkedin.com/in/aziszakaria",
    label: "LinkedIn",
    icon: LinkedInIcon,
  },
];

export function Footer({ fullName }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background px-4 pb-8 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-(--radius-panel) bg-card px-6 py-10 sm:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-sm space-y-2">
            <p className="font-heading text-xl font-semibold tracking-[-0.03em] text-foreground">
              {fullName}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              IT Business Analyst — ERP Implementation, BPMN 2.0, System
              Analysis &amp; UAT Orchestration.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {SOCIAL_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono">
            © {year} {fullName}
          </p>
          <p className="font-mono">Built with Next.js &amp; Supabase</p>
        </div>
      </div>
    </footer>
  );
}
