import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ArtBackground } from "@/components/art-background";
import { DisplayTitle, Tape, bangKeDen, tre } from "@/components/sketch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { baiTap } from "@/data/bai-tap";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Tổng kết" };

// Nội dung gợi ý dựa trên 6 bài tập, cần bạn đọc lại cho đúng trải nghiệm của mình
const traiNghiem = [
  "Qua 06 bài tập, tôi đi từ những việc cơ bản như sắp xếp tệp, thư mục đến tìm tài liệu học thuật, viết prompt, làm việc nhóm trực tuyến, làm video với sự hỗ trợ của AI và tự đặt ra nguyên tắc dùng AI cho bản thân.",
  "Lúc đầu tôi nghĩ AI chỉ dùng để hỏi đáp cho nhanh. Sau môn học, tôi thấy AI rất có ích nếu mình biết hỏi rõ ràng và luôn kiểm tra lại câu trả lời.",
];

const kienThuc = [
  "Viết prompt có vai trò, bối cảnh, nhiệm vụ và giới hạn rõ ràng để AI trả lời đúng mục đích.",
  "Tìm tài liệu bằng toán tử nâng cao và đánh giá độ tin cậy của nguồn theo các tiêu chí cụ thể.",
  "Kiểm chứng thông tin AI đưa ra trước khi sử dụng.",
  "Sắp xếp tệp, thư mục theo quy tắc đặt tên thống nhất.",
];

const diemTamDac = [
  "Tôi tâm đắc nhất với bài 6: tự xây dựng bảy nguyên tắc dùng AI và làm thành infographic. Những nguyên tắc như tôn trọng tác giả, không bắt chước họa sĩ còn sống hay không đưa tệp của khách hàng lên AI gắn trực tiếp với ngành thiết kế đồ họa mà tôi theo học.",
  "Tôi cũng thích phần so sánh ba mức prompt ở bài 3, vì thấy rõ chỉ cần viết prompt kỹ hơn là kết quả đã khác hẳn.",
];

// Câu trích lớn: lấy nguyên văn từ phần "Điểm tâm đắc"
const cauTrich =
  "Tôi tâm đắc nhất với bài 6: tự xây dựng bảy nguyên tắc dùng AI và làm thành infographic.";

const thachThuc = [
  "Kiểm chứng lại thông tin do AI đưa ra khá mất thời gian, nhất là khi phải tìm và đọc nguồn gốc bằng tiếng Anh.",
  "Khi làm nhóm, việc canh thời gian buổi họp và ghép các phần video của nhiều người cho liền mạch cũng không dễ. Ngoài ra, tôi phải tự nhắc mình suy nghĩ trước rồi mới dùng AI, để không bị phụ thuộc.",
];

function TieuDeKhoi({ so, children }: { so: string; children: ReactNode }) {
  return (
    <header className="flex items-baseline gap-3">
      <span aria-hidden className="font-hand text-xl text-vermilion-text">
        {so}
      </span>
      <h2 className="font-serif text-2xl italic sm:text-3xl">{children}</h2>
    </header>
  );
}

export default function TongKetPage() {
  return (
    <div>
      <ArtBackground variant="tong-ket" />
      <DisplayTitle>Tổng kết</DisplayTitle>
      <p
        className="anim-rise mt-10 max-w-2xl text-muted-foreground"
        style={tre(200)}
      >
        Nhìn lại 06 bài tập và những gì tôi học được qua môn học.
      </p>

      {/* ===== Bố cục tạp chí bất đối xứng ===== */}
      <div className="mt-16 grid gap-14 md:grid-cols-12 md:gap-x-10 md:gap-y-16">
        {/* Trải nghiệm: cột chữ có chữ cái đầu lớn */}
        <section className="anim-rise md:col-span-7" style={tre(280)}>
          <TieuDeKhoi so="01">Trải nghiệm, cảm nhận</TieuDeKhoi>
          <div className="mt-5 space-y-4 leading-relaxed">
            {traiNghiem.map((doan, i) => (
              <p
                key={doan}
                className={cn(
                  i === 0 &&
                    "first-letter:float-left first-letter:mt-[0.06em] first-letter:mr-2 first-letter:font-display first-letter:text-[5.1rem] first-letter:leading-[0.8] first-letter:text-cobalt",
                )}
              >
                {doan}
              </p>
            ))}
          </div>
        </section>

        {/* Kiến thức: trang ô lưới có băng dính */}
        <section
          className="anim-rise sk-grid relative px-6 pt-8 pb-7 md:col-span-5 md:mt-10 sm:rotate-[1.2deg]"
          style={tre(380)}
        >
          <Tape />
          <TieuDeKhoi so="02">Kiến thức, kỹ năng quan trọng nhất</TieuDeKhoi>
          <ul className="mt-5 space-y-3 leading-relaxed">
            {kienThuc.map((y) => (
              <li key={y} className="flex gap-3">
                <span aria-hidden className="font-semibold text-vermilion-text">
                  →
                </span>
                <span>{y}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Câu trích lớn */}
        <figure className="anim-reveal border-y-2 border-ink py-10 md:col-span-10 md:col-start-2">
          <span
            aria-hidden
            className="block h-10 font-display text-7xl leading-[0.9] text-vermilion sm:h-12 sm:text-8xl"
          >
            “
          </span>
          <blockquote className="font-serif text-3xl leading-snug italic sm:text-4xl sm:leading-snug">
            {cauTrich}
          </blockquote>
        </figure>

        {/* Điểm tâm đắc: trang kẻ dòng */}
        <section className="anim-reveal sk-lined pt-8 pr-5 pb-7 pl-8 sm:pr-8 sm:pl-16 md:col-span-5 sm:-rotate-[0.8deg]">
          <TieuDeKhoi so="03">Điểm tâm đắc</TieuDeKhoi>
          <div className="mt-5 space-y-4 leading-relaxed">
            {diemTamDac.map((doan) => (
              <p key={doan}>{doan}</p>
            ))}
          </div>
        </section>

        {/* Thách thức: cột chữ có viền nhấn */}
        <section className="anim-reveal border-l-4 border-vermilion pl-6 md:col-span-7 md:mt-16">
          <TieuDeKhoi so="04">Thách thức</TieuDeKhoi>
          <div className="mt-5 space-y-4 leading-relaxed">
            {thachThuc.map((doan) => (
              <p key={doan}>{doan}</p>
            ))}
          </div>
        </section>
      </div>

      {/* ===== Bảng 6 bài ===== */}
      <section className="anim-reveal mt-20">
        <h2 className="mb-6 pt-[0.15em] font-display text-4xl tracking-tight uppercase sm:text-5xl">
          06 bài tập
        </h2>
        <div className={bangKeDen.khung}>
          <Table>
            <TableHeader>
              <TableRow className={bangKeDen.hangTieuDe}>
                <TableHead className={cn(bangKeDen.oTieuDe, "w-20 sm:w-24")}>
                  Chương
                </TableHead>
                <TableHead className={bangKeDen.oTieuDe}>Bài tập</TableHead>
                <TableHead
                  className={cn(bangKeDen.oTieuDe, "w-20 text-right sm:w-28")}
                >
                  Chi tiết
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {baiTap.map((bai) => (
                <TableRow key={bai.slug} className={bangKeDen.hang}>
                  <TableCell className="font-display text-xl">
                    {bai.chuong}
                  </TableCell>
                  <TableCell className="font-medium whitespace-normal">
                    {bai.ten}
                  </TableCell>
                  <TableCell className="text-right">
                    <Link
                      href={`/du-an/${bai.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-cobalt hover:underline"
                      aria-label={`Xem chi tiết: ${bai.ten}`}
                    >
                      Xem
                      <ArrowRight className="size-4" />
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  );
}
