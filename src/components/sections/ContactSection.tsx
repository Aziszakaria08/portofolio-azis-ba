import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ContactForm } from "./ContactForm";

const DIRECT_CHANNELS = [
  {
    label: "Email",
    value: "aziszkria08@gmail.com",
    href: "mailto:azisazkria08@gmail.com",
  },
  {
    label: "WhatsApp",
    value: "+62 821-17753459-0000",
    href: "https://wa.me/6282117753459",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/aziszakaria",
    href: "https://linkedin.com/in/aziszakaria",
  },
  {
    label: "GitHub",
    value: "github.com/Aziszakaria08",
    href: "https://github.com/Aziszakaria08",
  },
];

export function ContactSection() {
  return (
    <section
      id="kontak"
      className="border-t border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Kontak & Kolaborasi"
          title="Mari diskusikan kebutuhan bisnis & sistem Anda"
          description="Terbuka untuk peluang IT Business Analyst, System Analyst, implementasi ERP, dan kolaborasi proyek."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[var(--radius-card)] bg-card">
              {DIRECT_CHANNELS.map((channel) => {
                const isExternal = channel.href.startsWith("http");
                return (
                  <Link
                    key={channel.label}
                    href={channel.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 border-b border-border px-6 py-5 last:border-b-0 transition-colors hover:bg-secondary/50"
                  >
                    <div className="space-y-0.5">
                      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
                        {channel.label}
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        {channel.value}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[var(--radius-card)] bg-card p-6 sm:p-8">
              <p className="font-heading text-lg font-semibold tracking-[-0.01em] text-foreground">
                Kirim pesan langsung
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Ceritakan singkat kebutuhan Anda, saya akan merespons
                secepatnya.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
