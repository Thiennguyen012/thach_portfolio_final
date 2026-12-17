"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { HandCircle } from "@/components/sketch";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { menu } from "@/lib/menu";
import { cn } from "@/lib/utils";

/** "/du-an" vẫn được đánh dấu khi đang ở trang con /du-an/bai-1 */
function dangXem(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Mục menu: mục đang xem được khoanh bằng nét vẽ tay */
function MucMenu({
  href,
  label,
  active,
  className,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      {...props}
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-block px-3 py-1.5 font-medium transition-colors hover:text-cobalt",
        active && "text-cobalt",
        className,
      )}
    >
      {label}
      {/* key theo đường dẫn để nét vòng vẽ lại khi chuyển trang */}
      {active && <HandCircle key={href} className="-inset-x-0.5 -inset-y-0.5 h-[calc(100%+0.25rem)] w-[calc(100%+0.25rem)]" />}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-sun/95 bg-(image:--grain) backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-display pt-1 text-2xl tracking-wide uppercase">
          SONTHACHART
        </Link>

        {/* Menu máy tính */}
        <nav className="hidden items-center gap-2 sm:flex">
          {menu.map((muc) => (
            <MucMenu key={muc.href} {...muc} active={dangXem(pathname, muc.href)} />
          ))}
        </nav>

        {/* Menu điện thoại */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-none border-2 border-ink hover:bg-paper/60 sm:hidden"
              aria-label="Mở menu"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="border-l-2 border-ink bg-paper">
            <SheetHeader>
              <SheetTitle className="font-display text-2xl tracking-wide uppercase">Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col items-start gap-4 px-6">
              {menu.map((muc) => (
                <SheetClose key={muc.href} asChild>
                  <MucMenu {...muc} active={dangXem(pathname, muc.href)} className="text-lg" />
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
