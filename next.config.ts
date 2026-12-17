import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Xuất web tĩnh (thư mục out/) để deploy lên Vercel
  output: "export",
  // Xuất tĩnh không có server tối ưu ảnh, nên tắt tối ưu ảnh
  images: { unoptimized: true },
  // Đã bỏ cacheComponents và partialPrefetching của template mặc định:
  // Next.js 16 chưa hỗ trợ chúng khi dùng output: "export".
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
