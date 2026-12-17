import { ExternalLink } from "lucide-react";

import { InkButton } from "@/components/sketch";
import type { LoaiTep } from "@/data/bai-tap";
import { cn } from "@/lib/utils";

interface DriveFileProps {
  id: string;
  type: LoaiTep;
  title: string;
  className?: string;
  /** Hiện chú thích dưới ảnh (mặc định có). Tắt cho ảnh đại diện. */
  caption?: boolean;
}

/** Hiển thị tệp Google Drive: ảnh dùng <img>, PDF và video nhúng bằng iframe. */
export function DriveFile({ id, type, title, className, caption = true }: DriveFileProps) {
  const fileId = encodeURIComponent(id.trim());
  const driveUrl = `https://drive.google.com/file/d/${fileId}/view`;

  if (!fileId) {
    return (
      <div
        className={cn(
          "rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground",
          className,
        )}
      >
        {title}: [CẦN BỔ SUNG: ID tệp Drive]
      </div>
    );
  }

  if (type === "image") {
    return (
      <figure className={cn("space-y-2", className)}>
        {/* Bấm vào ảnh để mở ảnh gốc trên Drive (tab mới) */}
        <a
          href={driveUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Mở ảnh trên Google Drive"
          className="block rounded-sm transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          {/* Xuất tĩnh nên dùng <img> thường, ảnh lấy thẳng từ Drive */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`}
            alt={title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-auto w-full"
          />
        </a>
        {caption && (
          <figcaption className="text-center text-sm italic text-muted-foreground">
            {title}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={cn("space-y-3", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <figcaption className="font-medium">{title}</figcaption>
        <InkButton asChild tone="paper" size="sm" className="h-9 px-3">
          <a
            href={driveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Mở trên Drive
            <ExternalLink />
          </a>
        </InkButton>
      </div>
      <iframe
        src={`https://drive.google.com/file/d/${fileId}/preview`}
        title={title}
        allow="autoplay; fullscreen"
        allowFullScreen
        loading="lazy"
        className={cn(
          "w-full rounded-lg border bg-muted",
          type === "video" ? "aspect-video" : "aspect-[3/4] sm:aspect-[4/3]",
        )}
      />
    </figure>
  );
}
