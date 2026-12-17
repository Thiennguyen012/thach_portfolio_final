import type { Metadata } from "next";
import {
  Anton,
  Be_Vietnam_Pro,
  Geist_Mono,
  Patrick_Hand,
  Playfair_Display,
} from "next/font/google";
import { BackToTop } from "@/components/back-to-top";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TearOverlay } from "@/components/tear-transition";
import "./globals.css";

// Chữ thường, đoạn văn dài
const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Tiêu đề lớn kiểu poster
const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin", "vietnamese"],
  weight: "400",
  display: "swap",
});

// Tiêu đề phụ, câu trích nghiêng
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  style: ["italic"],
  display: "swap",
});

// Ghi chú viết tay
const patrickHand = Patrick_Hand({
  variable: "--font-patrick",
  subsets: ["latin", "vietnamese"],
  weight: "400",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio — Nguyễn Sơn Thạch",
    template: "%s | Portfolio Nguyễn Sơn Thạch",
  },
  description:
    "Portfolio của Nguyễn Sơn Thạch, sinh viên lớp K18C TKĐH, ngành Thiết kế Đồ họa: 06 bài tập về kỹ năng số và sử dụng AI.",
  // favicon.ico, icon.png, apple-icon.png trong src/app được Next tự gắn thẻ
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${anton.variable} ${playfair.variable} ${patrickHand.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* relative: làm mốc cho lớp họa tiết nền ArtBackground của từng trang */}
      <body className="relative flex min-h-full flex-col overflow-x-clip">
        <SiteHeader />
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-16">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
        <BackToTop />
        {/* lớp phủ "xé giấy" khi mở bài tập từ /du-an */}
        <TearOverlay />
      </body>
    </html>
  );
}
