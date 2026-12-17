// Họa tiết nền nghệ thuật 2 màu (cam đỏ + xanh cobalt), chỉ dùng SVG và CSS.
// Nằm sau mọi nội dung, không bắt sự kiện chuột, ẩn với trình đọc màn hình.
// Đặt <ArtBackground variant="..." /> ở cấp ngoài cùng của mỗi trang: lớp này
// định vị theo <body> (position: relative) nên phủ hết chiều dài trang.

import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

type Hinh = "blob" | "blob2" | "brush" | "dots" | "scribble" | "rect" | "tri" | "half";
type Mau = "v" | "c"; // v: cam đỏ, c: xanh cobalt

interface MucHoaTiet {
  hinh: Hinh;
  mau: Mau;
  /** Vị trí theo chiều dài trang, ví dụ "12%" */
  top: string;
  /** Lệch ra ngoài mép (px âm để phần lớn nằm ngoài vùng chữ) */
  left?: number;
  right?: number;
  /** Bề rộng trên máy tính (px) */
  w: number;
  xoay?: number;
  /** Giữ lại trên điện thoại (thu nhỏ, chỉ nên là họa tiết ở góc) */
  dt?: boolean;
}

const MAU = { v: "var(--vermilion)", c: "var(--cobalt)" } as const;

/* ---------- Bộ hình ---------- */

function Shape({ hinh, mau, uid }: { hinh: Hinh; mau: Mau; uid: string }) {
  const color = MAU[mau];
  // Bộ lọc làm mép sần như sơn, giấy cắt
  const rough = (
    <filter id={`${uid}-r`} x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
      <feDisplacementMap in="SourceGraphic" scale="9" />
    </filter>
  );

  switch (hinh) {
    // Mảng sơn loang hữu cơ (opacity 0.12-0.2)
    case "blob":
    case "blob2":
      return (
        <svg viewBox="0 0 200 200" className="h-auto w-full overflow-visible">
          <defs>{rough}</defs>
          <path
            filter={`url(#${uid}-r)`}
            fill={color}
            fillOpacity={hinh === "blob" ? 0.16 : 0.13}
            d={
              hinh === "blob"
                ? "M44 28 C78 2 140 8 168 40 C196 72 190 124 160 152 C128 182 70 190 40 162 C10 134 12 56 44 28 Z"
                : "M30 70 C26 30 80 12 118 22 C160 32 192 70 180 116 C170 160 120 188 76 176 C36 166 34 112 30 70 Z"
            }
          />
          <circle cx={hinh === "blob" ? 150 : 52} cy={hinh === "blob" ? 168 : 40} r="9" fill={color} fillOpacity={0.18} />
        </svg>
      );

    // Vệt cọ khô
    case "brush":
      return (
        <svg viewBox="0 0 300 80" className="h-auto w-full overflow-visible">
          <defs>{rough}</defs>
          <g filter={`url(#${uid}-r)`} fill="none" stroke={color} strokeLinecap="round">
            <path d="M8 40 C70 28 140 48 292 34" strokeWidth={24} strokeOpacity={0.16} strokeDasharray="70 4 36 6 96 3 48 5" />
            <path d="M14 28 C80 20 160 34 280 24" strokeWidth={3} strokeOpacity={0.2} strokeDasharray="30 8 60 5 20 10" />
            <path d="M20 54 C90 48 170 60 286 48" strokeWidth={2.5} strokeOpacity={0.2} strokeDasharray="50 6 24 12 70 4" />
          </g>
        </svg>
      );

    // Cụm chấm halftone (nét nhỏ, opacity 0.4-0.6)
    case "dots":
      return (
        <svg viewBox="0 0 200 200" className="h-auto w-full">
          <defs>
            <pattern id={`${uid}-p`} width="11" height="11" patternUnits="userSpaceOnUse">
              <circle cx="5.5" cy="5.5" r="2.6" fill={color} />
            </pattern>
            <radialGradient id={`${uid}-g`}>
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.55" stopColor="#fff" stopOpacity="0.6" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id={`${uid}-m`}>
              <circle cx="100" cy="100" r="98" fill={`url(#${uid}-g)`} />
            </mask>
          </defs>
          <rect width="200" height="200" fill={`url(#${uid}-p)`} mask={`url(#${uid}-m)`} opacity={0.45} />
        </svg>
      );

    // Nét nguệch ngoạc bút chì
    case "scribble":
      return (
        <svg viewBox="0 0 200 120" className="h-auto w-full overflow-visible">
          <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={0.5}>
            <path strokeWidth={1.6} d="M10 70 C30 20 60 100 80 50 S 120 20 130 70 S 170 100 190 40" />
            <path strokeWidth={1.3} d="M18 96 q 10 -26 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0" />
            <path strokeWidth={1.1} d="M150 18 l 10 12 m 4 -14 l -16 18" />
          </g>
        </svg>
      );

    // Hình khối cắt dán (mép sần như giấy cắt)
    case "rect":
    case "tri":
    case "half":
      return (
        <svg viewBox="0 0 200 200" className="h-auto w-full overflow-visible">
          <defs>{rough}</defs>
          <g filter={`url(#${uid}-r)`} fill={color} fillOpacity={0.17}>
            {hinh === "rect" && <polygon points="28,52 172,46 176,146 24,152" />}
            {hinh === "tri" && <polygon points="102,18 186,170 14,166" />}
            {hinh === "half" && <path d="M18 122 A82 82 0 0 1 182 122 L 176 128 L 24 128 Z" />}
          </g>
          {/* Viền bút chì lệch nhẹ như bản phác */}
          <g fill="none" stroke={color} strokeOpacity={0.45} strokeWidth={1.4}>
            {hinh === "rect" && <polygon points="38,60 182,56 184,156 34,160" />}
            {hinh === "tri" && <polygon points="110,28 194,180 22,176" />}
            {hinh === "half" && <path d="M28 132 A82 82 0 0 1 192 132" />}
          </g>
        </svg>
      );
  }
}

/* ---------- Cách sắp xếp cho từng trang ---------- */

const BO_CUC: Record<"home" | "du-an" | "tong-ket" | "bai", MucHoaTiet[]> = {
  // Trang chủ: dày hơn, so le hai bên
  home: [
    { hinh: "blob", mau: "v", top: "1%", right: -130, w: 380, dt: true },
    { hinh: "dots", mau: "c", top: "5%", left: -50, w: 230 },
    { hinh: "scribble", mau: "v", top: "17%", left: -20, w: 190 },
    { hinh: "tri", mau: "c", top: "23%", right: -60, w: 190, xoay: 12 },
    { hinh: "brush", mau: "v", top: "33%", left: -110, w: 380, xoay: -8 },
    { hinh: "dots", mau: "v", top: "43%", right: -40, w: 200 },
    { hinh: "half", mau: "c", top: "53%", left: -60, w: 210, xoay: -20 },
    { hinh: "blob2", mau: "c", top: "61%", right: -150, w: 360 },
    { hinh: "scribble", mau: "c", top: "73%", right: -10, w: 180, xoay: 10 },
    { hinh: "rect", mau: "v", top: "79%", left: -70, w: 210, xoay: 8 },
    { hinh: "dots", mau: "c", top: "90%", left: -30, w: 170, dt: true },
  ],
  // Dự án: mảng lớn ở góc, cắt dán xen kẽ
  "du-an": [
    { hinh: "half", mau: "v", top: "2%", right: -50, w: 240, xoay: 160, dt: true },
    { hinh: "brush", mau: "c", top: "9%", left: -140, w: 360, xoay: 6 },
    { hinh: "dots", mau: "v", top: "22%", right: -40, w: 210 },
    { hinh: "blob", mau: "c", top: "34%", left: -170, w: 360 },
    { hinh: "scribble", mau: "v", top: "50%", right: -20, w: 190, xoay: -12 },
    { hinh: "rect", mau: "c", top: "62%", left: -80, w: 200, xoay: -10 },
    { hinh: "blob2", mau: "v", top: "74%", right: -160, w: 340 },
    { hinh: "dots", mau: "c", top: "86%", left: -40, w: 180, dt: true },
  ],
  // Tổng kết: kiểu tạp chí, nhấn ở góc trên trái và dưới phải
  "tong-ket": [
    { hinh: "dots", mau: "v", top: "1%", left: -60, w: 240, dt: true },
    { hinh: "tri", mau: "c", top: "8%", right: -70, w: 210, xoay: -14 },
    { hinh: "scribble", mau: "c", top: "24%", left: -30, w: 190 },
    { hinh: "blob", mau: "v", top: "36%", right: -170, w: 380 },
    { hinh: "brush", mau: "c", top: "52%", left: -130, w: 360, xoay: -4 },
    { hinh: "half", mau: "v", top: "66%", right: -60, w: 200, xoay: 25 },
    { hinh: "rect", mau: "c", top: "80%", left: -80, w: 190, xoay: 14 },
    { hinh: "blob2", mau: "v", top: "88%", right: -150, w: 320, dt: true },
  ],
  // Trang bài tập: thưa, đẩy ra xa vùng chữ để dễ đọc
  bai: [
    { hinh: "blob2", mau: "c", top: "1%", right: -190, w: 340, dt: true },
    { hinh: "dots", mau: "v", top: "20%", left: -90, w: 200 },
    { hinh: "scribble", mau: "c", top: "46%", right: -60, w: 170, xoay: 8 },
    { hinh: "brush", mau: "v", top: "68%", left: -180, w: 340, xoay: -6 },
    { hinh: "half", mau: "c", top: "90%", right: -80, w: 190, xoay: 180, dt: true },
  ],
};

export function ArtBackground({ variant }: { variant: keyof typeof BO_CUC }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
    >
      {BO_CUC[variant].map((muc, i) => {
        const phai = muc.right !== undefined;
        return (
          <div
            key={i}
            className={cn(
              "absolute w-(--w)",
              phai ? "right-(--x)" : "left-(--x)",
              // Điện thoại: chỉ giữ họa tiết ở góc, thu nhỏ, sát mép
              muc.dt
                ? cn("max-sm:w-[34vw]", phai ? "max-sm:right-[-8vw]" : "max-sm:left-[-8vw]")
                : "hidden sm:block",
            )}
            style={
              {
                top: muc.top,
                "--w": `${muc.w}px`,
                "--x": `${phai ? muc.right : muc.left}px`,
                rotate: muc.xoay ? `${muc.xoay}deg` : undefined,
              } as CSSProperties
            }
          >
            <Shape hinh={muc.hinh} mau={muc.mau} uid={`art-${variant}-${i}`} />
          </div>
        );
      })}
    </div>
  );
}
