import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { ArtBackground } from "@/components/art-background";
import { DisplayTitle, Stamp, Tape, tre } from "@/components/sketch";
import { TearLink } from "@/components/tear-transition";
import { baiTap } from "@/data/bai-tap";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Dự án" };

export default function DuAnPage() {
  return (
    <div>
      <ArtBackground variant="du-an" />
      <DisplayTitle>Dự án</DisplayTitle>
      <p className="anim-rise mt-10 max-w-2xl text-muted-foreground" style={tre(200)}>
        6 bài tập theo từng chương của môn học. Bấm vào một bài để xem chi tiết.
      </p>

      {/* Thẻ triển lãm dán tường */}
      <ul className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-16">
        {baiTap.map((bai, i) => (
          <li key={bai.slug} className="anim-reveal" style={tre(250 + i * 80)}>
            <TearLink
              href={`/du-an/${bai.slug}`}
              soChuong={String(bai.chuong)}
              mau={i % 2 === 0 ? "cobalt" : "vermilion"}
              className={cn(
                "group relative flex h-full flex-col border-2 border-ink bg-paper-light p-6 pt-8 shadow-hard-lg",
                "transition-[rotate,translate,box-shadow] duration-300 ease-out",
                "hover:-translate-y-1.5 hover:shadow-[10px_12px_0_0_var(--ink)] focus-visible:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-cobalt/50",
                // Nghiêng xen kẽ từ sm, rê chuột thì thẳng lại
                i % 2 === 0 ? "sm:-rotate-[1.5deg]" : "sm:rotate-[1.5deg]",
                "sm:hover:rotate-0 sm:focus-visible:rotate-0",
              )}
            >
              <Tape />
              <div className="flex items-start justify-between gap-4">
                <span
                  aria-hidden
                  className={cn(
                    "font-display text-6xl leading-none sm:text-7xl",
                    i % 2 === 0 ? "text-cobalt" : "text-vermilion",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Stamp tone={i % 2 === 0 ? "cobalt" : "vermilion"} className="mt-1 shrink-0">
                  Chương {bai.chuong}
                </Stamp>
              </div>
              <h2 className="mt-5 text-lg leading-snug font-semibold">{bai.ten}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{bai.mucTieu}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-cobalt">
                Xem chi tiết
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </TearLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
