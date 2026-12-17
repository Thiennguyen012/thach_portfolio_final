"use client";

/**
 * Hiệu ứng "xé giấy" khi mở một bài tập từ trang /du-an:
 *  1. phủ: tờ giấy kem lan từ vị trí thẻ vừa bấm ra kín màn hình (250ms),
 *     trên giấy có số chương lớn;
 *  2. trong lúc đang phủ thì router.push sang /du-an/bai-*;
 *  3. xé: khi trang mới đã hiện, tờ giấy rách làm đôi theo đường zic-zac,
 *     hai nửa trượt ra hai bên và xoay nhẹ (500ms).
 * Chỉ CSS + SVG. Chuyển trang này không chạy vệt sơn (xem page-transition.tsx).
 */

import {
  useEffect,
  useSyncExternalStore,
  type ComponentProps,
  type CSSProperties,
  type MouseEvent,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

/* ---------- Trạng thái dùng chung (không cần thư viện) ---------- */

type DangChay = {
  pha: "phu" | "xe";
  id: number;
  href: string;
  soChuong: string;
  mau: "cobalt" | "vermilion";
  khung: { t: number; r: number; b: number; l: number };
  daChuyen: boolean; // đã gọi router.push
};
type TrangThai = { pha: "nghi" } | DangChay;

const NGHI: TrangThai = { pha: "nghi" };
let hienTai: TrangThai = NGHI;
let demId = 0;
let henGio: ReturnType<typeof setTimeout>[] = [];
const nguoiNghe = new Set<() => void>();

function dat(moi: TrangThai) {
  hienTai = moi;
  nguoiNghe.forEach((f) => f());
}

/** Về trạng thái nghỉ và huỷ mọi hẹn giờ: không bao giờ để lớp phủ bị kẹt */
function veNghi() {
  henGio.forEach(clearTimeout);
  henGio = [];
  if (hienTai.pha !== "nghi") dat(NGHI);
}

function capNhat(id: number, thayDoi: Partial<DangChay>) {
  if (hienTai.pha !== "nghi" && hienTai.id === id) dat({ ...hienTai, ...thayDoi });
}

function dangKy(f: () => void) {
  nguoiNghe.add(f);
  return () => nguoiNghe.delete(f);
}

// Bấm Back/Forward giữa chừng: bỏ hiệu ứng ngay
if (typeof window !== "undefined") window.addEventListener("popstate", veNghi);

/** Trạng thái xé giấy hiện tại (page-transition.tsx dùng để bỏ vệt sơn) */
export function useXeGiay() {
  return useSyncExternalStore(dangKy, () => hienTai, () => NGHI);
}

/* ---------- Đường rách zic-zac (dùng chung cho 2 nửa nên khớp nhau) ---------- */

const DUONG_RACH: [number, number][] = (() => {
  let s = 23;
  const nn = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const diem: [number, number][] = [[50, 0]];
  let y = 0;
  while (y < 100) {
    y = Math.min(100, y + 2 + nn() * 5); // bước không đều
    diem.push([+(50 + (nn() - 0.5) * 9).toFixed(2), +y.toFixed(2)]);
  }
  return diem;
})();

const rach = DUONG_RACH.map(([x, y]) => `${x}% ${y}%`).join(", ");
const CLIP_TRAI = `polygon(0 0, ${rach}, 0 100%)`;
const CLIP_PHAI = `polygon(100% 0, ${rach}, 100% 100%)`;
const SVG_RACH = DUONG_RACH.map(([x, y]) => `${x},${y}`).join(" ");

/* ---------- Thẻ bài tập: bấm thì phủ giấy rồi chuyển trang ---------- */

const THOI_GIAN_PHU = 250;

export function TearLink({
  href,
  soChuong,
  mau,
  onClick,
  ...props
}: ComponentProps<typeof Link> & {
  href: string;
  soChuong: string;
  mau: "cobalt" | "vermilion";
}) {
  const router = useRouter();

  function khiBam(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    // Ctrl/Cmd/Shift/Alt + bấm, chuột giữa…: để trình duyệt/Link xử lý (mở tab mới)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    e.preventDefault();
    if (hienTai.pha !== "nghi") return; // bấm nhanh nhiều lần: bỏ qua

    const k = e.currentTarget.getBoundingClientRect();
    const id = ++demId;
    dat({
      pha: "phu",
      id,
      href,
      soChuong,
      mau,
      khung: {
        t: Math.max(0, k.top),
        r: Math.max(0, window.innerWidth - k.right),
        b: Math.max(0, window.innerHeight - k.bottom),
        l: Math.max(0, k.left),
      },
      daChuyen: false,
    });
    router.prefetch(href);
    henGio.push(
      // chuyển trang khi giấy đã phủ kín
      setTimeout(() => {
        if (hienTai.pha === "phu" && hienTai.id === id) {
          capNhat(id, { daChuyen: true });
          router.push(href);
        }
      }, THOI_GIAN_PHU),
      // lưới an toàn: trang mới chậm quá thì gỡ lớp phủ
      setTimeout(() => {
        if (hienTai.pha !== "nghi" && hienTai.id === id) veNghi();
      }, 5000),
    );
  }

  return <Link {...props} href={href} onClick={khiBam} />;
}

/* ---------- Lớp phủ: tờ giấy, rồi xé đôi ---------- */

function MatGiay({ soChuong, mau }: { soChuong: string; mau: "cobalt" | "vermilion" }) {
  return (
    <div className="xe-mat-giay">
      <span className="font-hand text-2xl text-ink-soft sm:text-3xl">Chương</span>
      <span
        className={`font-display text-[clamp(9rem,38vw,22rem)] leading-[0.9] ${
          mau === "cobalt" ? "text-cobalt" : "text-vermilion"
        }`}
      >
        {soChuong}
      </span>
    </div>
  );
}

function NuaGiay({ ben, tt, onXong }: { ben: "trai" | "phai"; tt: DangChay; onXong?: () => void }) {
  return (
    // lớp ngoài mang bóng đổ (drop-shadow đi theo hình đã cắt của lớp trong)
    <div className={`xe-nua xe-nua-${ben}`} onAnimationEnd={onXong}>
      <div className="xe-cat" style={{ clipPath: ben === "trai" ? CLIP_TRAI : CLIP_PHAI }}>
        <MatGiay soChuong={tt.soChuong} mau={tt.mau} />
        {/* viền trắng xơ giấy dọc mép rách (bị cắt còn một nửa ở mỗi bên) */}
        <svg className="xe-xo" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline points={SVG_RACH} className="xe-xo-day" />
          <polyline points={SVG_RACH} className="xe-xo-soi" />
        </svg>
      </div>
    </div>
  );
}

export function TearOverlay() {
  const tt = useXeGiay();
  const pathname = usePathname();

  // Trang mới đã hiện (đường dẫn đổi sang bài vừa bấm) → bắt đầu xé
  useEffect(() => {
    if (tt.pha !== "phu" || !tt.daChuyen) return;
    if (pathname === tt.href) {
      const id = tt.id;
      // chờ 2 khung hình để trang mới vẽ xong dưới lớp giấy
      let raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => capNhat(id, { pha: "xe" }));
      });
      // lưới an toàn nếu animationend không đến
      const t = setTimeout(() => {
        if (hienTai.pha !== "nghi" && hienTai.id === id) veNghi();
      }, 1200);
      henGio.push(t);
      return () => cancelAnimationFrame(raf);
    }
    // đi đâu đó khác (Back, bấm menu…) → gỡ lớp phủ
    if (pathname !== "/du-an") veNghi();
  }, [tt, pathname]);

  if (tt.pha === "nghi") return null;

  const { t, r, b, l } = tt.khung;
  return (
    <div
      key={tt.id}
      aria-hidden="true"
      className="xe-lop-phu"
      style={{ "--t": `${t}px`, "--r": `${r}px`, "--b": `${b}px`, "--l": `${l}px` } as CSSProperties}
    >
      {tt.pha === "phu" ? (
        <div className="xe-phu">
          <MatGiay soChuong={tt.soChuong} mau={tt.mau} />
        </div>
      ) : (
        <>
          <NuaGiay ben="trai" tt={tt} />
          <NuaGiay ben="phai" tt={tt} onXong={veNghi} />
        </>
      )}
    </div>
  );
}
