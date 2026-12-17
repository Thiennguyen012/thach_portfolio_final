"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

import { InkButton } from "@/components/sketch";
import { cn } from "@/lib/utils";

/** Nút "Lên đầu trang" ở góc phải dưới, chỉ hiện khi đã cuộn xuống một đoạn */
export function BackToTop() {
  const [hien, setHien] = useState(false);

  useEffect(() => {
    const kiemTra = () => setHien(window.scrollY > 400);
    kiemTra();
    window.addEventListener("scroll", kiemTra, { passive: true });
    return () => window.removeEventListener("scroll", kiemTra);
  }, []);

  function lenDau() {
    const giamChuyenDong = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: giamChuyenDong ? "auto" : "smooth" });
  }

  return (
    <InkButton
      type="button"
      size="icon"
      onClick={lenDau}
      aria-label="Lên đầu trang"
      title="Lên đầu trang"
      className={cn(
        "fixed right-4 bottom-4 z-30 size-12 bg-sun text-ink hover:bg-sun sm:right-6 sm:bottom-6",
        "transition-[opacity,translate,box-shadow,visibility] duration-300",
        // ẩn hẳn (invisible) để không bấm/Tab tới được khi chưa cần
        hien ? "opacity-100" : "invisible translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="size-5" strokeWidth={2.5} />
    </InkButton>
  );
}
