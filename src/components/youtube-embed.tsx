import { ExternalLink } from "lucide-react";

import { InkButton } from "@/components/sketch";
import { cn } from "@/lib/utils";

interface YouTubeEmbedProps {
  /** ID video: phần sau "v=" trong link youtube.com/watch?v=... */
  id: string;
  title: string;
  className?: string;
}

/** Nhúng video YouTube, phát ngay trên trang, kèm nút mở trên YouTube. */
export function YouTubeEmbed({ id, title, className }: YouTubeEmbedProps) {
  const videoId = encodeURIComponent(id.trim());

  return (
    <figure className={cn("space-y-3", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <figcaption className="font-medium">{title}</figcaption>
        <InkButton asChild tone="paper" size="sm" className="h-9 px-3">
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Mở trên YouTube
            <ExternalLink />
          </a>
        </InkButton>
      </div>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        loading="lazy"
        className="aspect-video w-full rounded-lg border bg-muted"
      />
    </figure>
  );
}
