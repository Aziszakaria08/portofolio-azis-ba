import { cn } from "@/lib/utils";

interface MetricCardProps {
  value: string;
  label: string;
  accent?: boolean;
  className?: string;
}

export function MetricCard({
  value,
  label,
  accent = false,
  className,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] p-5",
        accent ? "bg-accent text-accent-foreground" : "bg-card text-foreground",
        className
      )}
    >
      <p className="font-heading text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
        {value}
      </p>
      <p
        className={cn(
          "mt-1.5 text-xs leading-snug",
          accent ? "text-accent-foreground" : "text-muted-foreground"
        )}
      >
        {label}
      </p>
    </div>
  );
}
