import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Clapperboard, Moon, Pencil } from "lucide-react";

import { ArtBackground } from "@/components/art-background";
import { DriveFile } from "@/components/drive-file";
import {
  Circled,
  FilmStrip,
  HandArrow,
  HandUnderline,
  InkButton,
  NotebookPage,
  Polaroid,
  Stamp,
  tre,
} from "@/components/sketch";
import { cn } from "@/lib/utils";

const AVATAR_ID = "1qm5Mj5SuZn6i3kbpMOEjHdIRZcAgCAAR";

const thongTin = [
  { nhan: "Họ và tên", giaTri: "Nguyễn Sơn Thạch" },
  { nhan: "Mã sinh viên", giaTri: "2654030137" },
  { nhan: "Lớp", giaTri: "K18C TKĐH" },
  { nhan: "Ngành học", giaTri: "Thiết kế Đồ họa" },
];

const soThich = [
  { ten: "Vẽ", icon: Pencil, mau: "bg-cobalt text-white", r: "-6deg" },
  { ten: "Ngủ", icon: Moon, mau: "bg-sun text-ink", r: "4deg" },
  { ten: "Xem phim", icon: Clapperboard, mau: "bg-brick text-white", r: "-3deg" },
];

// Nội dung gợi ý, cần bạn đọc lại cho đúng ý mình
const mucTieuHocTap = [
  "Dùng thành thạo các công cụ số và AI trong quá trình thiết kế: tìm ý tưởng, tham khảo tài liệu, phác thảo nhanh và chỉnh sửa sản phẩm.",
  "Biết đặt câu hỏi rõ ràng cho AI và luôn tự kiểm tra lại kết quả, để AI hỗ trợ chứ không làm thay phần sáng tạo của mình.",
  "Sắp xếp tài liệu, tệp thiết kế gọn gàng và làm việc nhóm hiệu quả trên các công cụ trực tuyến.",
  "Về lâu dài, trở thành người làm thiết kế đồ họa biết ứng dụng công nghệ số một cách có trách nhiệm, tôn trọng bản quyền và tác giả.",
];

const mucTieuPortfolio = [
  "Thể hiện những kỹ năng số đã học được qua môn học.",
  "Lưu trữ các sản phẩm ở một nơi để dễ xem lại và chia sẻ với người khác.",
];

export default function GioiThieuPage() {
  return (
    <div>
      <ArtBackground variant="home" />
      {/* ===== Poster ===== */}
      <section className="@container relative">
        <Stamp className="anim-rise" style={tre(0)}>
          Giới thiệu
        </Stamp>

        {/* Điện thoại: ảnh nhỏ bên trái, tên bên phải trên cùng một hàng, không nghiêng.
            Từ sm: khung polaroid nghiêng, đặt tuyệt đối bên phải, không che chữ tên */}
        <div className="mt-8 flex items-end gap-3 sm:mt-0 sm:block">
        <div
          className="anim-drop w-[32%] shrink-0 sm:absolute sm:top-14 sm:right-0 sm:z-20 sm:w-[27cqi] sm:rotate-[4deg]"
          style={tre(480)}
        >
          <Polaroid>
            <DriveFile
              id={AVATAR_ID}
              type="image"
              title="Ảnh đại diện Nguyễn Sơn Thạch"
              caption={false}
            />
          </Polaroid>
        </div>

        <h1 className="min-w-0 flex-1 sm:mt-6">
          <span className="flex items-end gap-1">
            <span
              className="anim-rise inline-block font-hand text-lg whitespace-nowrap text-vermilion-text sm:-rotate-3 sm:text-3xl"
              style={tre(120)}
            >
              Xin chào, tôi là
            </span>
            <HandArrow className="h-8 w-9 translate-y-2 sm:h-14 sm:w-20 sm:translate-y-3" delay={700} />
          </span>

          <span className="relative z-10 mt-1 block pt-[0.22em] font-display text-[clamp(1.75rem,12cqi,9rem)] leading-[0.98] tracking-tight uppercase sm:pt-[0.14em] sm:text-[clamp(2.75rem,15.5cqi,9rem)]">
            <span className="anim-rise block" style={tre(220)}>
              Nguyễn
            </span>{" "}
            <span className="anim-rise relative inline-block whitespace-nowrap" style={tre(340)}>
              Sơn Thạch
              {/* Gạch chân hạ xuống dưới dấu nặng của "Ạ" */}
              <HandUnderline className="top-[calc(100%+0.2em)]" delay={950} />
            </span>
          </span>
        </h1>
        </div>

        <p
          className="anim-rise relative mt-12 max-w-xl font-serif text-xl leading-relaxed italic sm:mt-20 sm:text-2xl"
          style={tre(620)}
        >
          Sinh viên ngành{" "}
          {/* giữ dấu chấm dính với cụm được khoanh, không rơi xuống đầu dòng */}
          <span className="whitespace-nowrap">
            <Circled className="mx-1 font-semibold not-italic" delay={1300}>
              Thiết kế Đồ họa
            </Circled>
            .
          </span>{" "}
          Tôi thích vẽ, ngủ và xem phim.
        </p>

        <div className="anim-rise mt-8 flex flex-col gap-4 sm:flex-row" style={tre(760)}>
          <InkButton asChild>
            <Link href="/du-an">
              Xem dự án
              <ArrowRight />
            </Link>
          </InkButton>
          <InkButton asChild tone="paper">
            <Link href="/tong-ket">Xem tổng kết</Link>
          </InkButton>
        </div>
      </section>

      {/* ===== Dải phim ngăn cách ===== */}
      <FilmStrip className="anim-rise my-20 sm:my-24" style={tre(900)} />

      {/* ===== Các trang sổ ===== */}
      <div className="grid gap-14 sm:gap-24 md:grid-cols-12 md:gap-x-10">
        <NotebookPage
          so="01"
          tieuDe="Thông tin cá nhân"
          mauSo="cobalt"
          nghieng="left"
          className="anim-reveal md:col-span-7"
        >
          <dl className="space-y-5">
            {thongTin.map((muc) => (
              <div key={muc.nhan}>
                <dt className="font-hand text-lg text-cobalt">{muc.nhan}</dt>
                <dd className="text-lg font-semibold">{muc.giaTri}</dd>
              </div>
            ))}
            <div>
              <dt className="font-hand text-lg text-cobalt">Sở thích</dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-3">
                  {soThich.map(({ ten, icon: Icon, mau, r }) => (
                    <li
                      key={ten}
                      className={cn(
                        "sk-sticker inline-flex cursor-default items-center gap-2 rounded-full border-[3px] border-white px-4 py-1.5 font-hand text-lg shadow-[0_2px_0_rgb(0_0_0/0.12),0_8px_14px_-8px_rgb(0_0_0/0.5)]",
                        mau,
                      )}
                      style={{ "--r": r } as CSSProperties}
                    >
                      <Icon className="size-4" aria-hidden />
                      {ten}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </NotebookPage>

        <NotebookPage
          so="02"
          tieuDe="Mục tiêu của Portfolio"
          paper="grid"
          mauSo="vermilion"
          nghieng="right"
          viTriSo="right"
          tape
          className="anim-reveal mt-4 sm:mt-0 md:col-span-5 md:mt-24"
        >
          <ul className="space-y-4">
            {mucTieuPortfolio.map((muc) => (
              <li key={muc} className="flex gap-3 leading-relaxed">
                <span aria-hidden className="font-hand text-xl leading-none text-vermilion-text">
                  ✳
                </span>
                <span>{muc}</span>
              </li>
            ))}
          </ul>
        </NotebookPage>

        <NotebookPage
          so="03"
          tieuDe="Mục tiêu học tập và định hướng"
          mauSo="outline"
          nghieng="slight"
          viTriSo="right"
          className="anim-reveal md:col-span-11 md:col-start-2"
        >
          <ul className="space-y-4">
            {mucTieuHocTap.map((muc) => (
              <li key={muc} className="flex gap-3 leading-8">
                <span aria-hidden className="mt-0.5 font-semibold text-vermilion-text">
                  →
                </span>
                <span>{muc}</span>
              </li>
            ))}
          </ul>
        </NotebookPage>
      </div>
    </div>
  );
}
