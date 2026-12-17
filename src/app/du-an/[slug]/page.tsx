import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { ArtBackground } from "@/components/art-background";
import { DriveFile } from "@/components/drive-file";
import {
  InkButton,
  NotebookPage,
  PaperFrame,
  Stamp,
  bangKeDen,
  tre,
} from "@/components/sketch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { baiTap, timBaiTap } from "@/data/bai-tap";
import { cn } from "@/lib/utils";

// Xuất tĩnh: chỉ có các trang tạo sẵn lúc build, slug khác trả về 404
export const dynamicParams = false;

export function generateStaticParams() {
  return baiTap.map((bai) => ({ slug: bai.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/du-an/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const bai = timBaiTap(slug);
  return { title: bai ? `Chương ${bai.chuong}: ${bai.ten}` : "Không tìm thấy" };
}

/** Mục nhỏ trong một trang sổ */
function Muc({ tieuDe, children }: { tieuDe: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h3 className="font-hand text-xl text-cobalt">{tieuDe}</h3>
      {children}
    </section>
  );
}

export default async function ChiTietBaiPage({ params }: PageProps<"/du-an/[slug]">) {
  const { slug } = await params;
  const bai = timBaiTap(slug);
  if (!bai) notFound();

  const khongCoSanPham =
    bai.sanPham.length === 0 &&
    !bai.videoYouTube?.length &&
    !bai.bangSanPham &&
    !bai.danhSachSanPham &&
    !bai.moTaSanPham?.length;

  return (
    <article>
      <ArtBackground variant="bai" />
      <InkButton asChild tone="paper" size="sm" className="h-10 px-4">
        <Link href="/du-an">
          <ArrowLeft />
          Tất cả dự án
        </Link>
      </InkButton>

      <header className="mt-10">
        <Stamp className="anim-rise">Chương {bai.chuong}</Stamp>
        <h1
          className="anim-rise mt-4 pt-[0.15em] font-display text-4xl leading-[1.2] tracking-tight uppercase sm:text-6xl"
          style={tre(120)}
        >
          {bai.ten}
        </h1>
      </header>

      <div className="mt-12 space-y-14 leading-relaxed sm:mt-24 sm:space-y-24">
        {/* a) Mục tiêu */}
        <NotebookPage so="a" tieuDe="Mục tiêu" mauSo="cobalt" className="anim-rise" style={tre(240)}>
          <p>{bai.mucTieu}</p>
        </NotebookPage>

        {/* b) Quá trình thực hiện */}
        <NotebookPage
          so="b"
          tieuDe="Quá trình thực hiện"
          paper="grid"
          mauSo="vermilion"
          viTriSo="right"
          className="anim-reveal"
        >
          <div className="space-y-8">
            <Muc tieuDe="Các bước thực hiện">
              <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-cobalt">
                {bai.cacBuoc.map((buoc, i) => (
                  <li key={i}>{buoc}</li>
                ))}
              </ol>
            </Muc>

            <Muc tieuDe="Công cụ">
              <ul className="flex flex-wrap gap-2">
                {bai.congCu.map((cc) => (
                  <li
                    key={cc}
                    className="border-2 border-ink bg-paper-light px-2.5 py-0.5 text-sm font-medium"
                  >
                    {cc}
                  </li>
                ))}
              </ul>
            </Muc>

            <Muc tieuDe="Việc dùng AI">
              <p>{bai.suDungAI}</p>
            </Muc>

            <div className="grid gap-8 sm:grid-cols-2">
              <Muc tieuDe="Khó khăn">
                <p>{bai.khoKhan}</p>
              </Muc>
              <Muc tieuDe="Cách giải quyết">
                <p>{bai.cachGiaiQuyet}</p>
              </Muc>
            </div>
          </div>
        </NotebookPage>

        {/* c) Sản phẩm */}
        <NotebookPage so="c" tieuDe="Sản phẩm" mauSo="outline" className="anim-reveal">
          <div className="space-y-8">
            {bai.bangSanPham && (
              <figure className="space-y-3">
                <div className={bangKeDen.khung}>
                  <Table>
                    <TableHeader>
                      <TableRow className={bangKeDen.hangTieuDe}>
                        {bai.bangSanPham.cot.map((cot) => (
                          <TableHead
                            key={cot}
                            className={cn(bangKeDen.oTieuDe, "min-w-40 whitespace-normal")}
                          >
                            {cot}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bai.bangSanPham.dong.map((dong, i) => (
                        <TableRow key={i} className={bangKeDen.hang}>
                          {dong.map((o, j) => (
                            <TableCell
                              key={j}
                              className={cn(
                                "min-w-40 align-top whitespace-normal",
                                j === 0 && "font-semibold",
                              )}
                            >
                              {o}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <figcaption className="text-center text-sm text-muted-foreground italic">
                  {bai.bangSanPham.tieuDe}
                </figcaption>
              </figure>
            )}

            {bai.danhSachSanPham && (
              <div className="space-y-3">
                <h3 className="font-hand text-xl text-cobalt">{bai.danhSachSanPham.tieuDe}</h3>
                <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-cobalt">
                  {bai.danhSachSanPham.muc.map((muc, i) => (
                    <li key={i}>{muc}</li>
                  ))}
                </ol>
              </div>
            )}

            {bai.moTaSanPham?.map((doan, i) => (
              <p key={i}>{doan}</p>
            ))}

            {bai.videoYouTube?.map((video) => (
              <PaperFrame key={video.id}>
                <YouTubeEmbed id={video.id} title={video.title} />
              </PaperFrame>
            ))}

            {bai.sanPham.map((sp) => (
              <PaperFrame key={sp.id}>
                <DriveFile id={sp.id} type={sp.type} title={sp.title} />
              </PaperFrame>
            ))}

            {khongCoSanPham && <p className="text-muted-foreground">[CẦN BỔ SUNG: sản phẩm]</p>}
          </div>
        </NotebookPage>
      </div>
    </article>
  );
}
