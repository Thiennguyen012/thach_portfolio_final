// Dữ liệu 6 bài tập. Chỗ "[CẦN BỔ SUNG: ...]" là nội dung bạn cần tự điền.

export type LoaiTep = "image" | "pdf" | "video";

/** Một sản phẩm lưu trên Google Drive (tệp phải được chia sẻ "Bất kỳ ai có đường liên kết"). */
export interface SanPham {
  /** ID tệp Drive: phần nằm giữa /d/ và /view trong đường liên kết chia sẻ. */
  id: string;
  type: LoaiTep;
  title: string;
}

export interface BaiTap {
  slug: string;
  ten: string;
  chuong: number;
  mucTieu: string;
  cacBuoc: string[];
  congCu: string[];
  suDungAI: string;
  khoKhan: string;
  cachGiaiQuyet: string;
  /** Mô tả sản phẩm bằng chữ (không bắt buộc), mỗi phần tử là một đoạn. */
  moTaSanPham?: string[];
  /** Bảng trong phần sản phẩm (không bắt buộc). */
  bangSanPham?: {
    tieuDe: string;
    cot: string[];
    dong: string[][];
  };
  /** Danh sách đánh số trong phần sản phẩm (không bắt buộc). */
  danhSachSanPham?: { tieuDe: string; muc: string[] };
  /** Video YouTube nhúng trong phần sản phẩm (không bắt buộc). */
  videoYouTube?: { id: string; title: string }[];
  sanPham: SanPham[];
}

const canBoSung = (noiDung: string) => `[CẦN BỔ SUNG: ${noiDung}]`;

/** Khung nội dung chung, các bài sẽ ghi đè khi có nội dung thật. */
function taoBai(slug: string, chuong: number, ten: string): BaiTap {
  return {
    slug,
    ten,
    chuong,
    mucTieu: canBoSung("mục tiêu của bài"),
    cacBuoc: [canBoSung("các bước thực hiện")],
    congCu: [canBoSung("công cụ đã dùng")],
    suDungAI: canBoSung("đã dùng AI vào việc gì, công cụ AI nào"),
    khoKhan: canBoSung("khó khăn gặp phải"),
    cachGiaiQuyet: canBoSung("cách giải quyết"),
    // Ví dụ: [{ id: "1AbC...xyz", type: "pdf", title: "Báo cáo bài 1" }]
    sanPham: [],
  };
}

export const baiTap: BaiTap[] = [
  {
    ...taoBai("bai-1", 1, "Thao tác cơ bản với tệp tin và thư mục"),
    mucTieu: "Tổ chức cấu trúc thư mục hợp lý và thiết lập quy tắc đặt tên tệp.",
    cacBuoc: [
      "Mở File Explorer, vào ổ D: và tạo thư mục ThucHanh_NguyenSonThach.",
      "Tạo tệp GhiChu.txt, đổi tên thành GhiChuQuanTrong.txt.",
      "Tạo thư mục con TaiLieu; sao chép (Copy, Paste) tệp GhiChuQuanTrong.txt vào đó.",
      "Tạo tệp DiChuyen.txt, di chuyển (Cut, Paste) vào thư mục TaiLieu.",
      "Xóa tệp vào Recycle Bin, thử xóa vĩnh viễn bằng Shift + Delete, rồi khôi phục tệp bằng Restore.",
    ],
    congCu: ["File Explorer trên Windows", "Công cụ chụp màn hình"],
    suDungAI:
      "Dùng Claude để hỏi cách khôi phục tệp đã xóa và nhờ góp ý cho quy tắc đặt tên tệp, thư mục.",
    khoKhan:
      "Tệp xóa bằng Shift + Delete không vào Recycle Bin nên không thể khôi phục bằng Restore. Ngoài ra, nếu đặt tên tệp, thư mục tùy ý thì về sau khó tìm và khó biết tệp chứa nội dung gì.",
    cachGiaiQuyet:
      "Phân biệt hai cách xóa: Delete đưa tệp vào Recycle Bin và có thể khôi phục bằng Restore, còn Shift + Delete xóa vĩnh viễn nên cần kiểm tra kỹ trước khi dùng. Đặt ra quy tắc đặt tên thống nhất để tệp dễ tìm và dễ nhận biết nội dung.",
    moTaSanPham: [
      "Cấu trúc thư mục đã tạo: D:\\ThucHanh_NguyenSonThach chứa GhiChuQuanTrong.txt và thư mục con TaiLieu.",
      "Quy tắc đặt tên: viết tiếng Việt không dấu, không dùng khoảng trắng, viết hoa chữ cái đầu mỗi từ; dùng dấu gạch dưới để tách loại bài và họ tên; tên phải cho biết nội dung tệp.",
    ],
    // Ảnh buoc1.png → buoc17.png trong thư mục Drive "images"
    sanPham: [
      "1rz9iz93edD3j5SUvA2Uia2xY9CHb-gTb",
      "1e17zRIcuAhtMTfq1CSVrRQTjpIGXV3gW",
      "1JxWzX_GPs7j9n8pD3U3n2iNMrh1irpoL",
      "1HaZ4sq4CKT4hmMdRvVW_-9P7HIZ77NxB",
      "1TC-uBat9T-MHdkvL5USa9qJRRWdnnalb",
      "13Mqb7N_rK1lk3lb9plzT3_hq35KDGuau",
      "1B1jtdXCjALRlG-5VrzrvXpdPhWwqLcj9",
      "1cIwd8wWcLHprI9RC0_Se9ydbBnAvfPPD",
      "1eH-ZZ0tDLefl213wdJlqqF297IVmEwxL",
      "1gmb1XpJfcLvbJfR-HVY-4F0AZ8Id3DfT",
      "1RnbsbjjV00_yWfMXpBZM2VWKzwA_dQMZ",
      "1VqmoTBFY4ho0H22_j6MDMVbmGRDlr8On",
      "1UFMqoBSOkcHv6CLxarUWFCF7NeKhS7mD",
      "1iqom6SXhMZDIY0tXIC5h6kYZYi442JC1",
      "1dQbf45DMe9aDrI6w3UFelWU_ToBJAVd5",
      "1uTGc67L0W6xZdKIuQmwOtz5VtzT-9Kp0",
      "1Ap0752Iv1FaomzUa3qM4mxrNaOKhzF6X",
    ].map((id, i) => ({
      id,
      type: "image" as const,
      title: `Ảnh chụp màn hình bước ${i + 1}`,
    })),
  },
  {
    ...taoBai("bai-2", 2, "Tìm kiếm và đánh giá thông tin học thuật"),
    mucTieu:
      "Tìm kiếm tài liệu bằng toán tử nâng cao và đánh giá độ tin cậy của nguồn tin.",
    cacBuoc: [
      "Chọn chủ đề: Nhận diện thương hiệu và văn hóa truyền thống (Branding).",
      "Tìm tài liệu học thuật bằng toán tử nâng cao: dấu ngoặc kép, AND, site:, filetype:.",
      "Đánh giá nguồn theo năm tiêu chí: tác giả, cơ quan xuất bản, phương pháp, trích dẫn, tính cập nhật.",
    ],
    congCu: ["Google Scholar"],
    suDungAI: "Sử dụng Gemini trong việc tìm kiếm và kiểm chứng thông tin.",
    // Khó khăn và cách giải quyết: nội dung gợi ý dựa trên báo cáo, cần bạn đọc lại cho khớp thực tế
    khoKhan:
      "Từ khóa chung như \"branding\" trả về quá nhiều kết quả, lẫn cả bài báo, blog và trang quảng cáo. Phần lớn tài liệu học thuật phù hợp viết bằng tiếng Anh, khó đọc nhanh để đánh giá phương pháp nghiên cứu. Một số trang tiếng Việt như Brands Vietnam có nội dung hay nhưng không qua phản biện khoa học.",
    cachGiaiQuyet:
      "Thu hẹp kết quả bằng toán tử nâng cao: đặt cụm từ trong dấu ngoặc kép, kết hợp từ khóa bằng AND, giới hạn nguồn bằng site: và lọc tệp PDF bằng filetype:. Đọc tóm tắt (abstract) trước rồi chấm từng nguồn theo năm tiêu chí: tác giả, cơ quan xuất bản, phương pháp, trích dẫn, tính cập nhật. Dùng Gemini để tóm tắt và đối chiếu thông tin, nhưng luôn kiểm tra lại trên trang gốc của bài báo. Nguồn không qua phản biện chỉ dùng làm ví dụ thực tiễn.",
    bangSanPham: {
      tieuDe: "Bảng 2. Đánh giá nguồn tin học thuật",
      cot: ["Tài liệu", "Tác giả, nơi công bố", "Đóng góp và cách nghiên cứu", "Đánh giá"],
      dong: [
        [
          "Corporate brands with a heritage",
          "Urde, Greyser, Balmer (2007), Journal of Brand Management 15(1), 4-19",
          "Đưa ra khái niệm thương hiệu di sản, dựa chủ yếu trên nghiên cứu tình huống",
          "Tin cậy cao; tài liệu nền tảng, không mới",
        ],
        [
          "Brand heritage: The past in the service of brand management",
          "Pecot, de Barnier (2017), Recherche et Applications en Marketing (bản tiếng Anh) 32(4)",
          "Tổng quan đa ngành; phân biệt di sản thương hiệu với hoài niệm, retro và tính chân thực",
          "Tin cậy cao; phù hợp làm tổng quan",
        ],
        [
          "Operationalising brand heritage and cultural heritage",
          "Hakala, Lätti, Sandberg (2011), Journal of Product & Brand Management 20(6), 447-456",
          "Đề xuất cách đo lường di sản thương hiệu và di sản văn hóa, áp dụng phân tích theo quốc gia",
          "Tin cậy; thang đo mới ở mức sơ bộ",
        ],
      ],
    },
    moTaSanPham: [
      "Ngoài ba bài báo trên, có thể tham khảo tạp chí Văn hóa Nghệ thuật và sách của NXB Chính trị Quốc gia Sự thật để có góc nhìn trong nước; trang Brands Vietnam chỉ dùng làm ví dụ thực tiễn vì không qua phản biện khoa học.",
    ],
    // Ảnh image 1-3 trong thư mục Drive minh chứng chương 2
    sanPham: [
      {
        id: "1KeYaZv2xjteuiWHcIfnXfeN8XoeChvB3",
        type: "image",
        title: 'Google Scholar: tìm với dấu ngoặc kép và AND ("brand heritage" AND "corporate brands")',
      },
      {
        id: "1jUh-zNPezHNwNmJFO9pw8I6U4bTu5EOh",
        type: "image",
        title: 'Google: tìm với toán tử filetype:pdf ("brand heritage" "cultural heritage" filetype:pdf)',
      },
      {
        id: "1iQ11jx7hhJfBRjR11BwBdx0UKRM0rvFS",
        type: "image",
        title: 'Google: tìm với toán tử site: ("brand heritage" site:emerald.com)',
      },
    ],
  },
  {
    ...taoBai("bai-3", 3, "Viết Prompt hiệu quả cho các tác vụ học tập"),
    mucTieu: "Viết và cải tiến prompt để nhận được đầu ra tốt hơn từ AI.",
    cacBuoc: [
      "Viết prompt ban đầu chỉ nêu câu hỏi ngắn về hiệu ứng cánh bướm.",
      "Cải tiến bằng cách nêu mục đích sử dụng, độ dài 300-400 từ và giọng văn học thuật.",
      "Nâng cao bằng cách giao vai chuyên gia tâm lý học và nêu bối cảnh người hỏi.",
      "So sánh ba kết quả đầu ra.",
    ],
    congCu: ["Trợ lý AI Gemini"],
    suDungAI: "Sử dụng trợ lý AI Gemini để chạy và so sánh các prompt.",
    // Khó khăn và cách giải quyết: nội dung gợi ý dựa trên báo cáo và ảnh minh chứng, cần bạn đọc lại cho khớp thực tế
    khoKhan:
      "Prompt ban đầu quá ngắn nên AI chỉ trả lời một định nghĩa chung chung, không đủ dùng cho ôn tập hay viết tiểu luận. Khi thêm nhiều yêu cầu cùng lúc thì khó biết yếu tố nào thực sự làm câu trả lời tốt hơn. Ngoài ra, AI có đưa thêm các thông tin như nguồn gốc khái niệm, mốc thời gian mà người hỏi không thể biết ngay là đúng hay sai.",
    cachGiaiQuyet:
      "Giữ nguyên chủ đề hiệu ứng cánh bướm và cải tiến prompt theo từng mức: mức cải tiến thêm mục đích, độ dài, giọng văn; mức nâng cao thêm vai trò và bối cảnh. Nhờ vậy có thể so sánh ba đầu ra theo cùng tiêu chí trong bảng. Các thông tin AI đưa ra được đối chiếu lại với tài liệu học thuật trước khi sử dụng.",
    bangSanPham: {
      tieuDe: "Bảng 3. So sánh ba mức prompt",
      cot: ["Tiêu chí", "Ban đầu", "Cải tiến", "Nâng cao"],
      dong: [
        ["Vai trò", "Không", "Không", "Chuyên gia tâm lý học"],
        ["Bối cảnh, mục đích", "Không", "Ôn tập, viết tiểu luận", "Sinh viên đang nghiên cứu đề tài"],
        ["Độ dài, giọng văn", "Không nêu", "300-400 từ, học thuật", "300-400 từ, học thuật"],
        [
          "Đầu ra",
          "Định nghĩa ngắn",
          "Định nghĩa, ví dụ, ba đặc điểm, ý nghĩa",
          "Phân tích ba mặt: học tập, phát triển cá nhân, nghề nghiệp",
        ],
      ],
    },
    moTaSanPham: [
      "Prompt càng nêu rõ vai trò, bối cảnh, nhiệm vụ và giới hạn thì câu trả lời càng đúng mục đích và có cấu trúc. Công thức có thể áp dụng là R-C-T-C-F-E: vai trò, bối cảnh, nhiệm vụ, giới hạn, định dạng và ví dụ.",
    ],
    // Ảnh prompt1-3 trong thư mục Drive minh chứng chương 3
    sanPham: [
      {
        id: "1HtWZa3L-IyLr8QCpv0Mnqr7klh4uqene",
        type: "image",
        title: "Prompt ban đầu: chỉ nêu câu hỏi ngắn",
      },
      {
        id: "18d-eCkIE2lbxhKeGxhpSpw8HHnjhBxf9",
        type: "image",
        title: "Prompt cải tiến: thêm mục đích, độ dài 300-400 từ, giọng văn học thuật",
      },
      {
        id: "1CozDzy4EhK1nUBPRLDc1Od31MbCIPXDi",
        type: "image",
        title: "Prompt nâng cao: giao vai chuyên gia tâm lý học và nêu bối cảnh",
      },
    ],
  },
  {
    ...taoBai("bai-4", 4, "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm"),
    mucTieu: "Quản lý công việc và phối hợp nhóm trên công cụ trực tuyến.",
    cacBuoc: [
      "Chọn đề tài: Ảnh hưởng của màu sắc quảng cáo đến hành vi mua sắm trong lĩnh vực ăn uống.",
      "Lập kế hoạch và phân vai: điều phối, thư ký, tìm tài liệu, làm bài trình chiếu, quản lý thời gian.",
      "Họp trực tuyến trên Google Meet, 19h00-19h35 ngày 21/11/2026.",
      "Ghi biên bản, thành viên tự đánh giá và rút kinh nghiệm.",
    ],
    congCu: ["Google Meet", "PowerPoint"],
    suDungAI:
      "Dùng Canva AI để gợi ý ý tưởng và bố cục cho bài trình chiếu về màu sắc quảng cáo.",
    khoKhan:
      "Khó ước lượng chính xác thời gian cho phần tranh luận mở, dễ chậm nhịp khi chia sẻ màn hình và lúng túng khi nhắc rút gọn ý.",
    cachGiaiQuyet:
      "Chừa thời gian dự phòng, thống nhất tín hiệu nhắc giờ qua khung chat, chạy thử lịch trình trước buổi họp.",
    moTaSanPham: [
      "Vai trò của tôi: phân chia và quản lý thời gian cuộc họp; lập khung, phân bổ trọng tâm nội dung dưới góc nhìn sinh viên thiết kế đồ họa và phối hợp với người trình bày.",
      "Bài học: xác định mục tiêu và phân công rõ từ đầu; lắng nghe và tôn trọng ý kiến; phối hợp, hỗ trợ lẫn nhau; quản lý thời gian; có trách nhiệm với phần việc được giao.",
    ],
    sanPham: [
      {
        id: "12yydnf2hyvpapgOfeOThij9ahbPKu2VA",
        type: "image",
        title: "Buổi họp nhóm trên Google Meet, chia sẻ màn hình bài trình chiếu đề tài",
      },
    ],
  },
  {
    ...taoBai("bai-5", 5, "Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung"),
    mucTieu: "Tạo sản phẩm nội dung số hoàn chỉnh với sự hỗ trợ của AI.",
    // Các bước, khó khăn, cách giải quyết: nội dung gợi ý dựa trên báo cáo, cần bạn đọc lại cho khớp thực tế
    cacBuoc: [
      "Nhóm thống nhất chủ đề video về nhập môn công nghệ số và trí tuệ nhân tạo, phân chia phần việc cho từng thành viên.",
      "Dùng ChatGPT gợi ý dàn ý, lời dẫn và cách sắp xếp các cảnh trong video; nhóm chọn lọc và chỉnh sửa lại cho phù hợp.",
      "Các thành viên chuẩn bị nội dung phần mình phụ trách; tôi viết và thực hiện phần mở đầu, kết luận.",
      "Dựng video trên CapCut: ghép các phần, cắt bỏ đoạn thừa, thêm chữ, chuyển cảnh và âm thanh.",
      "Cả nhóm xem lại, góp ý, chỉnh sửa lần cuối rồi xuất video và đăng lên YouTube.",
    ],
    khoKhan:
      "Các phần do nhiều thành viên thực hiện nên khác nhau về cách trình bày, độ dài và chất lượng hình ảnh, âm thanh, khiến video khó liền mạch. Nội dung ChatGPT gợi ý đôi khi chung chung, chưa sát với yêu cầu của bài.",
    cachGiaiQuyet:
      "Khi dựng trên CapCut, thống nhất kiểu chữ, chuyển cảnh và âm lượng giữa các phần; dùng phần mở đầu và kết luận để nối các ý thành một mạch. Với gợi ý của ChatGPT, nhóm chỉ giữ ý chính, tự viết lại lời dẫn và kiểm tra lại thông tin trước khi đưa vào video.",
    congCu: ["ChatGPT", "CapCut"],
    suDungAI: "Sử dụng ChatGPT trong việc dựng video.",
    moTaSanPham: [
      "Vai trò của tôi trong nhóm: làm phần mở đầu và kết luận, chỉnh sửa video.",
    ],
    videoYouTube: [
      {
        id: "r1t7EAcKLTs",
        title: 'Video của Nhóm 9, lớp CNS11: "Bài tập nhập môn công nghệ số và trí tuệ nhân tạo AI"',
      },
    ],
    sanPham: [],
  },
  {
    ...taoBai("bai-6", 6, "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu"),
    mucTieu: "Xây dựng bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm.",
    cacBuoc: [
      "Phân tích chính sách: Thông tư 49/2026/TT-BGDĐT và quy định của UEH.",
      "Dùng AI tổng hợp tài liệu về AI tạo sinh và quyền tác giả trong thiết kế đồ họa.",
      "Kiểm chứng đầu ra theo ba tiêu chí: chính xác, đầy đủ, kiểm chứng được.",
      "Phân tích đạo đức, xây dựng bộ nguyên tắc và infographic.",
    ],
    congCu: ["Claude (Claude Sonnet 5.5)", "ChatGPT"],
    suDungAI:
      "Claude (Claude Sonnet 5.5) dùng để phân tích đề, tìm và tổng hợp tài liệu, lập dàn ý, soạn bản nháp báo cáo và infographic; ChatGPT dùng để đối chiếu.",
    // Khó khăn và cách giải quyết: nội dung gợi ý dựa trên báo cáo, cần bạn đọc lại cho khớp thực tế
    khoKhan:
      "Bản tổng hợp tài liệu do AI tạo ra có thể nêu nguồn hoặc thông tin chưa chính xác, nhất là về quyền tác giả với tác phẩm do AI tạo sinh. Văn bản chính sách dài nên khó xác định đúng các điều khoản liên quan đến việc dùng AI. Ngoài ra, việc để AI soạn bản nháp dễ làm mình phụ thuộc, đi ngược với nguyên tắc tự nghĩ trước.",
    cachGiaiQuyet:
      "Kiểm chứng mọi đầu ra theo ba tiêu chí chính xác, đầy đủ, kiểm chứng được: mở nguồn gốc để đọc, chỉ trích dẫn những gì đã đọc, và dùng ChatGPT để đối chiếu với kết quả của Claude. Đọc trực tiếp Thông tư 49/2026/TT-BGDĐT và quy định của UEH thay vì chỉ dựa vào bản tóm tắt. Tự lập ý chính trước, sau đó mới dùng AI để hoàn thiện, và lưu lại prompt, bản nháp làm bằng chứng.",
    danhSachSanPham: {
      tieuDe: "Bảy nguyên tắc cá nhân",
      muc: [
        "Hỏi quy định trước khi dùng AI.",
        "Tự nghĩ và phác thảo trước, rồi mới mở AI.",
        "Kiểm chứng tại nguồn gốc, không trích dẫn điều chưa đọc.",
        "Tôn trọng tác giả, không cố ý bắt chước họa sĩ còn sống.",
        "Không đưa dữ liệu cá nhân, tệp của khách hàng lên AI khi chưa được phép.",
        "Khai báo công cụ, ngày, mục đích và phạm vi sử dụng.",
        "Lưu prompt, bản nháp và lịch sử chỉnh sửa.",
      ],
    },
    sanPham: [
      {
        id: "15R_AtSmqARR3cEClpboz7mm_A65TQljz",
        type: "image",
        title: "Infographic: Sử dụng AI có trách nhiệm trong học thuật, 7 nguyên tắc cho sinh viên thiết kế đồ họa",
      },
    ],
  },
];

export function timBaiTap(slug: string): BaiTap | undefined {
  return baiTap.find((bai) => bai.slug === slug);
}
