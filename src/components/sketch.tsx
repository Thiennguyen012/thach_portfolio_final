// Bộ component dùng chung cho phong cách "poster triển lãm + sổ phác thảo".
// Màu, font, bóng đổ là token trong src/app/globals.css (bg-paper, text-ink, font-display...).
// Quy ước: chỉ nghiêng và chồng lớp từ màn hình sm (640px) trở lên.

import type { ComponentProps, CSSProperties, ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Độ trễ chuyển động (dùng với anim-rise, anim-drop, anim-draw) */
export const tre = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* ---------- Băng dính, polaroid, khung dán ---------- */

export function Tape({ className }: { className?: string }) {
  return <span aria-hidden className={cn("sk-tape", className)} />;
}

export function Polaroid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("sk-polaroid", className)}>
      <Tape />
      {children}
    </div>
  );
}

/** Khung dán ảnh/PDF/video: có băng dính nhưng không nghiêng, không che nội dung */
export function PaperFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("sk-frame mt-5", className)}>
      <Tape />
      {children}
    </div>
  );
}

/* ---------- Nhãn con dấu ---------- */

export function Stamp({
  children,
  tone = "cobalt",
  className,
  style,
}: {
  children: ReactNode;
  tone?: "cobalt" | "vermilion";
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      style={style}
      className={cn(
        "inline-block border-2 px-3 py-1 text-xs font-semibold tracking-[0.25em] uppercase sm:-rotate-2",
        tone === "cobalt" ? "border-cobalt text-cobalt" : "border-vermilion-text text-vermilion-text",
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ---------- Nét vẽ tay SVG ---------- */

type NetVe = {
  className?: string;
  delay?: number;
};

/** Gạch chân vẽ tay, đặt trong phần tử có position: relative */
export function HandUnderline({ className, delay = 0 }: NetVe) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 24"
      className={cn("pointer-events-none absolute left-0 h-auto w-full text-vermilion", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={5}
      strokeLinecap="round"
    >
      <path
        pathLength={1}
        className="anim-draw"
        style={tre(delay)}
        d="M4 15 C 60 5, 118 19, 178 10 S 268 6, 296 13"
      />
    </svg>
  );
}

/** Vòng khoanh vẽ tay, phủ quanh phần tử cha (position: relative) */
export function HandCircle({ className, delay = 0 }: NetVe) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 220 70"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)] text-vermilion",
        className,
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
    >
      <path
        pathLength={1}
        className="anim-draw"
        style={tre(delay)}
        d="M18 38 C 12 12, 90 4, 160 8 C 212 12, 216 52, 150 62 C 82 70, 6 60, 10 34 C 13 18, 46 8, 74 7"
      />
    </svg>
  );
}

/** Mũi tên vẽ tay chỉ xuống */
export function HandArrow({ className, delay = 0 }: NetVe) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 80 60"
      className={cn("shrink-0 text-vermilion", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path pathLength={1} className="anim-draw" style={tre(delay)} d="M4 10 C 30 2, 58 10, 62 46" />
      <path pathLength={1} className="anim-draw" style={tre(delay + 550)} d="M50 36 L 62 48 L 72 33" />
    </svg>
  );
}

/** Chữ được khoanh tròn bằng nét vẽ tay */
export function Circled({
  children,
  className,
  delay,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={cn("relative inline-block", className)}>
      {children}
      <HandCircle delay={delay} />
    </span>
  );
}

/* ---------- Tiêu đề lớn ---------- */

/** Tiêu đề Anton cỡ lớn có gạch cam vẽ tay (giữ nguyên chữ, chỉ in hoa bằng CSS) */
export function DisplayTitle({
  children,
  className,
  underline = true,
}: {
  children: ReactNode;
  className?: string;
  underline?: boolean;
}) {
  return (
    <h1
      className={cn(
        "anim-rise font-display pt-[0.15em] text-[clamp(3.5rem,16vw,8rem)] leading-[1.02] tracking-tight uppercase",
        className,
      )}
    >
      <span className="relative inline-block">
        {children}
        {underline && <HandUnderline className="top-[calc(100%+0.04em)]" delay={450} />}
      </span>
    </h1>
  );
}

/* ---------- Nút bóng đổ cứng ---------- */

export function InkButton({
  tone = "cobalt",
  className,
  size = "lg",
  ...props
}: ComponentProps<typeof Button> & { tone?: "cobalt" | "paper" }) {
  return (
    <Button
      size={size}
      className={cn(
        "rounded-none border-2 border-ink shadow-hard transition-[translate,box-shadow] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-hard-sm",
        size === "lg" && "h-12 px-6 text-base",
        tone === "cobalt"
          ? "bg-cobalt text-white hover:bg-cobalt"
          : "bg-paper-light text-ink hover:bg-paper-light",
        className,
      )}
      {...props}
    />
  );
}

/* ---------- Trang sổ đánh số ---------- */

const MAU_SO = {
  cobalt: "text-cobalt",
  vermilion: "text-vermilion",
  outline: "sk-outline-number",
} as const;

const DO_NGHIENG = {
  left: "sm:rotate-[-1.2deg]",
  right: "sm:rotate-[1.4deg]",
  slight: "sm:rotate-[-0.5deg]",
  none: "",
} as const;

export function NotebookPage({
  so,
  tieuDe,
  children,
  paper = "lined",
  mauSo = "cobalt",
  nghieng = "none",
  viTriSo = "left",
  tape = false,
  className,
  style,
}: {
  /** Số hoặc chữ đánh dấu trang: "01", "a"... */
  so: string;
  tieuDe: ReactNode;
  children: ReactNode;
  paper?: "lined" | "grid";
  mauSo?: keyof typeof MAU_SO;
  nghieng?: keyof typeof DO_NGHIENG;
  viTriSo?: "left" | "right";
  tape?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <section
      style={style}
      className={cn(
        paper === "lined" ? "sk-lined pr-5 pl-8 sm:pr-10 sm:pl-16" : "sk-grid px-6 sm:px-8",
        "relative pt-6 pb-8 sm:pt-14",
        DO_NGHIENG[nghieng],
        className,
      )}
    >
      {tape && <Tape />}
      {/* Điện thoại: số nằm trong dòng chảy. Từ sm: số lớn chồng lên mép trên */}
      <span
        aria-hidden
        className={cn(
          "font-display pointer-events-none block text-6xl leading-none select-none sm:absolute sm:-top-16 sm:text-[7.5rem]",
          viTriSo === "left" ? "sm:left-4" : "sm:right-5",
          MAU_SO[mauSo],
        )}
      >
        {so}
      </span>
      <h2 className="mt-3 font-serif text-2xl italic sm:mt-0 sm:text-3xl">{tieuDe}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/* ---------- Dải phim ---------- */

export function FilmStrip({ className, style }: { className?: string; style?: CSSProperties }) {
  const khung = ["bg-cobalt", "bg-[#3b3530]", "bg-vermilion", "bg-sun", "bg-[#3b3530]", "bg-cobalt", "bg-[#e9dfcc]"];
  return (
    <div aria-hidden className={cn("sk-film", className)} style={style}>
      <div className="flex h-full gap-2">
        {khung.map((mau, i) => (
          <div
            key={i}
            className={cn(mau, "h-full flex-1 rounded-[2px] opacity-90", i > 3 && "hidden sm:block")}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------- Bảng kẻ đen ---------- */

/** Lớp CSS cho bảng shadcn theo phong cách kẻ đen */
export const bangKeDen = {
  khung: "border-2 border-ink bg-paper-light",
  hangTieuDe: "border-b-2 border-ink bg-ink hover:bg-ink",
  oTieuDe: "font-semibold text-paper",
  hang: "border-b border-ink/70 transition-colors hover:bg-sun/45 last:border-b-0",
} as const;
