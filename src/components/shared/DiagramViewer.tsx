import { Maximize2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { ProjectArtifact } from "@/types/database.types";
import { DiagramCanvas } from "./DiagramCanvas";

interface DiagramViewerProps {
  artifact: ProjectArtifact;
}

export function DiagramViewer({ artifact }: DiagramViewerProps) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] bg-card">
      <div className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default" className="font-mono">
              {artifact.artifact_type}
            </Badge>
            <h3 className="font-heading text-sm font-semibold tracking-[-0.01em] text-foreground">
              {artifact.title}
            </h3>
          </div>
          {artifact.caption ? (
            <p className="text-xs leading-relaxed text-muted-foreground">
              {artifact.caption}
            </p>
          ) : null}
        </div>
      </div>

      <Dialog>
        <DiagramCanvas
          artifact={artifact}
          heightClass="h-[340px] sm:h-[460px]"
          fullscreenTrigger={
            <DialogTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Buka layar penuh"
                title="Layar Penuh"
                className="bg-background/80 backdrop-blur-sm"
              >
                <Maximize2 className="h-4 w-4" />
              </Button>
            </DialogTrigger>
          }
        />

        <DialogContent className="max-w-6xl p-0">
          <DialogHeader className="border-b border-border px-6 py-5">
            <DialogTitle className="flex flex-wrap items-center gap-2">
              <Badge variant="default" className="font-mono">
                {artifact.artifact_type}
              </Badge>
              <span className="font-heading text-base tracking-[-0.01em]">
                {artifact.title}
              </span>
            </DialogTitle>
            {artifact.caption ? (
              <DialogDescription>{artifact.caption}</DialogDescription>
            ) : null}
          </DialogHeader>
          <DiagramCanvas artifact={artifact} heightClass="h-[72vh]" />
        </DialogContent>
      </Dialog>
    </div>
  );
}
