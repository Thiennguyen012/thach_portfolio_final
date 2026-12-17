import Link from "next/link";

import { menu } from "@/lib/menu";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid w-full max-w-4xl gap-8 px-4 py-12 sm:grid-cols-2 sm:items-end sm:px-6">
        <div>
          <p className="font-display pt-[0.1em] text-4xl leading-tight tracking-wide uppercase sm:text-5xl">
            Nguyễn Sơn Thạch
          </p>
          <p className="mt-2 font-serif text-lg italic">Ngành Thiết kế Đồ họa</p>
          <p className="mt-1 text-sm text-paper/75">Lớp K18C TKĐH · Mã sinh viên 2654030137</p>
        </div>

        <div className="sm:text-right">
          <nav aria-label="Liên kết chân trang">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end">
              {menu.map((muc) => (
                <li key={muc.href}>
                  <Link
                    href={muc.href}
                    className="underline decoration-paper/40 underline-offset-4 transition-colors hover:text-sun hover:decoration-sun"
                  >
                    {muc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-4 text-sm text-paper/75">© 2026 Nguyễn Sơn Thạch</p>
        </div>
      </div>
    </footer>
  );
}
