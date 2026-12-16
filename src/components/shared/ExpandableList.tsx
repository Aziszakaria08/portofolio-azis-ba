"use client";

import * as React from "react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface ExpandableListProps {
  items: ReactNode[];
  visibleCount?: number;
  labelShow?: string;
  labelHide?: string;
  className?: string;
}

export function ExpandableList({
  items,
  visibleCount = 2,
  labelShow = "Lihat detail",
  labelHide = "Tampilkan lebih sedikit",
  className,
}: ExpandableListProps) {
  const [expanded, setExpanded] = React.useState(false);
  const canExpand = items.length > visibleCount;
  const shownItems = expanded ? items : items.slice(0, visibleCount);

  return (
    <div className={className}>
      {shownItems.map((item, index) => (
        <React.Fragment key={index}>{item}</React.Fragment>
      ))}

      {canExpand ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-2 -ml-2 h-auto basis-full justify-start py-1.5 text-muted-foreground"
        >
          {expanded
            ? labelHide
            : `${labelShow} (+${items.length - visibleCount})`}
        </Button>
      ) : null}
    </div>
  );
}
