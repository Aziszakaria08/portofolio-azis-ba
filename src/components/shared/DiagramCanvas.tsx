"use client";

import * as React from "react";
import Image from "next/image";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import {
  TransformComponent,
  TransformWrapper,
  useControls,
} from "react-zoom-pan-pinch";
import { Button } from "@/components/ui/button";
import type { ProjectArtifact } from "@/types/database.types";

interface DiagramCanvasProps {
  artifact: ProjectArtifact;
  heightClass: string;
  fullscreenTrigger?: React.ReactNode;
}

function ViewerControls({
  fullscreenTrigger,
}: {
  fullscreenTrigger?: React.ReactNode;
}) {
  const { zoomIn, zoomOut, resetTransform } = useControls();

  return (
    <div className="flex items-center gap-1.5">
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => zoomIn()}
        aria-label="Perbesar diagram"
        title="Perbesar"
      >
        <ZoomIn className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => zoomOut()}
        aria-label="Perkecil diagram"
        title="Perkecil"
      >
        <ZoomOut className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => resetTransform()}
        aria-label="Reset posisi diagram"
        title="Reset View"
      >
        <RotateCcw className="h-4 w-4" />
      </Button>
      {fullscreenTrigger}
    </div>
  );
}

export function DiagramCanvas({
  artifact,
  heightClass,
  fullscreenTrigger,
}: DiagramCanvasProps) {
  return (
    <TransformWrapper
      initialScale={1}
      minScale={0.5}
      maxScale={4}
      centerOnInit
      wheel={{ step: 0.15 }}
    >
      <div
        className={`relative w-full overflow-hidden bg-secondary ${heightClass}`}
      >
        <TransformComponent
          wrapperStyle={{ width: "100%", height: "100%" }}
          contentStyle={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            src={artifact.image_url}
            alt={`${artifact.artifact_type} — ${artifact.title}`}
            width={1200}
            height={720}
            className="max-h-full w-auto cursor-grab select-none object-contain p-3 active:cursor-grabbing"
          />
        </TransformComponent>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background/70 px-4 py-2.5 backdrop-blur-sm">
        <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">
          Pan &amp; Zoom
        </span>
        <ViewerControls fullscreenTrigger={fullscreenTrigger} />
      </div>
    </TransformWrapper>
  );
}
