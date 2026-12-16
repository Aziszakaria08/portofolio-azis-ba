import Link from "next/link";
import { ArrowLeft, FileWarning } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProjectNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <FileWarning className="h-6 w-6" />
      </div>
      <h1 className="mt-6 font-heading text-2xl font-semibold tracking-[-0.03em] text-foreground">
        Studi kasus tidak ditemukan
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Proyek yang Anda cari tidak tersedia atau telah dipindahkan. Silakan
        kembali ke daftar studi kasus utama.
      </p>
      <Button asChild className="mt-6">
        <Link href="/#studi-kasus">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Portofolio
        </Link>
      </Button>
    </div>
  );
}
