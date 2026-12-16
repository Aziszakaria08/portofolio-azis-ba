"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface AutoScrollRowProps {
  children: React.ReactNode;
  ariaLabel: string;
  className?: string;
  duration?: number;
}

export function AutoScrollRow({
  children,
  ariaLabel,
  className,
  duration = 45,
}: AutoScrollRowProps) {
  const items = React.Children.toArray(children);

  const renderGroup = (hidden: boolean) => (
    <div className="flex shrink-0" aria-hidden={hidden || undefined}>
      {items.map((child, index) => (
        <div key={index} className="shrink-0 pr-4">
          {child}
        </div>
      ))}
    </div>
  );

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className="relative overflow-x-auto no-scrollbar motion-safe:overflow-hidden"
    >
      <div
        className={cn(
          "flex w-max items-stretch motion-safe:animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]",
          className
        )}
        style={
          { "--marquee-duration": `${duration}s` } as React.CSSProperties
        }
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
