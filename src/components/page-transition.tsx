"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

import { useXeGiay } from "@/components/tear-transition";

/**
 * Vệt cọ khô: thân đặc ở giữa, hai mép răng cưa như sợi lông cọ.
 * viewBox 0 0 140 100, kéo giãn theo màn hình (preserveAspectRatio="none")
 * nên các "răng" ngang sẽ dài ra thành nét quệt.
 */
function veVetCo(hat: number) {
  // số giả ngẫu nhiên cố định để server và trình duyệt vẽ giống nhau
  let s = hat;
  const ngauNhien = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  const phai: string[] = [];
  const trai: string[] = [];
  for (let y = 0; y <= 100; y += 2.5) {
    const soi = ngauNhien() < 0.3; // sợi cọ thò dài
    phai.push(`${(118 + ngauNhien() * 10 + (soi ? 12 : 0)).toFixed(1)} ${y}`);
    trai.push(`${(22 - ngauNhien() * 10 - (soi ? 12 : 0)).toFixed(1)} ${y}`);
  }
  return `M${phai.join(" L")} L${trai.reverse().join(" L")} Z`;
}

const VET_VANG = veVetCo(7);
const VET_MUC = veVetCo(19);

/**
 * Hiệu ứng chuyển trang "vệt sơn quét": hai vệt vàng (sun) rồi đen mực (ink) quét
 * từ trái sang phải, sau đó nội dung trang mới hiện lên từ dưới.
 * Không chạy ở lần tải đầu; tắt khi bật prefers-reduced-motion (globals.css).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const xeGiay = useXeGiay();
  const [duongDan, setDuongDan] = useState(pathname);
  const [daChuyen, setDaChuyen] = useState(false);
  const [boQua, setBoQua] = useState(false);
  // Mỗi lần đổi trang (không tính lần tải đầu): quyết định một lần cho trang đó.
  // Đang chạy hiệu ứng xé giấy tới đúng trang này thì bỏ vệt sơn.
  if (pathname !== duongDan) {
    setDuongDan(pathname);
    setDaChuyen(true);
    setBoQua(xeGiay.pha !== "nghi" && xeGiay.href === pathname);
  }
  const chay = daChuyen && !boQua;

  return (
    <>
      {chay && (
        // key theo đường dẫn: mỗi lần đổi trang là một lớp phủ mới, animation chạy lại
        <div key={`vet-${pathname}`} aria-hidden="true" className="pt-lop-phu">
          <svg className="pt-vet fill-sun" viewBox="0 0 140 100" preserveAspectRatio="none">
            <path d={VET_VANG} />
          </svg>
          <svg className="pt-vet pt-vet-sau fill-ink" viewBox="0 0 140 100" preserveAspectRatio="none">
            <path d={VET_MUC} />
          </svg>
        </div>
      )}
      <div key={pathname} className={chay ? "pt-noi-dung" : undefined}>
        {children}
      </div>
    </>
  );
}
