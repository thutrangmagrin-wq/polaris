"use client";

import { useState, useEffect } from "react";
import { Search, ArrowRight, ShieldCheck, Clock, RefreshCw, Zap, ExternalLink, CheckCircle2, AlertTriangle, BookOpen, Globe2, FlaskConical, BellRing, TrendingUp, TrendingDown, Minus, MessageSquare, Send, Sparkles } from "lucide-react";
import Link from "next/link";

interface SourceReference {
  name: string;
  region: "EU" | "US" | "VN" | "INTL" | "ANALYSIS";
  url: string;
  type: "Hãng tin" | "Báo chí" | "Ngân hàng TW" | "Tổ chức quốc tế" | "Phân tích chuyên gia" | "Cơ quan Nhà nước" | "Sàn giao dịch" | "Hãng công nghệ";
}

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  mainSource: string;
  officialBadge: string;
  time: string;
  timeAgo: string;
  category: string;
  isBreaking: boolean;
  truthScore: number;
  truthVerdict: "Xác thực cao" | "Phần lớn chính xác" | "Cần kiểm chứng thêm" | "Có thông tin mâu thuẫn";
  sourcesVerified: number;
  sourceReferences: SourceReference[];
  expertAnalysis?: string;
  expertName?: string;
  expertTitle?: string;
  stockTickers?: { symbol: string; deepLink: string }[];
  aiMarketAnalysis?: { impact: "positive" | "negative" | "neutral"; reason: string };
}

function getTruthColor(score: number) {
  if (score >= 90) return { bg: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400", border: "border-emerald-500/30", bgLight: "bg-emerald-500/10" };
  if (score >= 75) return { bg: "bg-blue-500", text: "text-blue-600 dark:text-blue-400", border: "border-blue-500/30", bgLight: "bg-blue-500/10" };
  if (score >= 55) return { bg: "bg-amber-500", text: "text-amber-600 dark:text-amber-400", border: "border-amber-500/30", bgLight: "bg-amber-500/10" };
  return { bg: "bg-red-500", text: "text-red-600 dark:text-red-400", border: "border-red-500/30", bgLight: "bg-red-500/10" };
}

function getRegionFlag(region: string) {
  switch (region) {
    case "EU": return "🇪🇺";
    case "US": return "🇺🇸";
    case "VN": return "🇻🇳";
    case "INTL": return "🌐";
    case "ANALYSIS": return "🧠";
    default: return "📰";
  }
}

function getRegionLabel(region: string) {
  switch (region) {
    case "EU": return "Châu Âu";
    case "US": return "Châu Mỹ";
    case "VN": return "Việt Nam";
    case "INTL": return "Quốc tế";
    case "ANALYSIS": return "Phân tích chuyên gia";
    default: return "Khác";
  }
}

// 20 Tin tức (10 VN, 10 Quốc tế)
const initialNewsList: NewsItem[] = [
  // --- VIỆT NAM (10 TINS) ---
  {
    id: "vn1",
    title: "Thủ tướng phát lệnh khởi công đoạn Hà Nội - Vinh thuộc dự án Đường sắt cao tốc Bắc Nam",
    summary: "Dự án trọng điểm quốc gia chính thức khởi công. Tuyến đường thiết kế tốc độ 350km/h rút ngắn thời gian di chuyển xuống dưới 2 giờ, tạo động lực liên kết vùng mạnh mẽ.",
    mainSource: "VTV News",
    officialBadge: "Cơ quan Nhà nước",
    time: "14:15", timeAgo: "10 phút trước", category: "Chính sách VN", isBreaking: true,
    truthScore: 98, truthVerdict: "Xác thực cao", sourcesVerified: 6,
    sourceReferences: [
      { name: "Cổng TTĐT Chính phủ", region: "VN", url: "https://chinhphu.vn/thu-tuong-phat-lenh-khoi-cong-du-an-duong-sat-cao-toc-bac-nam", type: "Cơ quan Nhà nước" },
      { name: "VTV News", region: "VN", url: "https://vtv.vn/kinh-te/khoi-cong-tuyen-duong-sat-cao-toc-bac-nam-doan-ha-noi-vinh-20260801.htm", type: "Báo chí" }
    ],
    expertAnalysis: "Giảm 40% chi phí logistics cho vùng Bắc Trung Bộ.", expertName: "TS. Trần Đình Thiên", expertTitle: "Viện Kinh tế VN"
  },
  {
    id: "vn2",
    title: "NVIDIA khánh thành Trung tâm R&D Trí tuệ nhân tạo quy mô 1 tỷ USD tại Hòa Lạc",
    summary: "Sự kiện có sự tham gia của CEO Jensen Huang. Trung tâm sẽ tập trung nghiên cứu LLM tiếng Việt và đào tạo 50.000 kỹ sư bán dẫn.",
    mainSource: "Tuổi Trẻ", officialBadge: "Báo chí uy tín",
    time: "12:30", timeAgo: "2 giờ trước", category: "Công nghệ VN", isBreaking: false,
    truthScore: 97, truthVerdict: "Xác thực cao", sourcesVerified: 5,
    sourceReferences: [
      { name: "Tuổi Trẻ", region: "VN", url: "https://tuoitre.vn/nvidia-khanh-thanh-trung-tam-rd-tri-tue-nhan-tao-ty-usd-tai-hoa-lac-20260801.htm", type: "Báo chí" },
      { name: "TechCrunch", region: "US", url: "https://techcrunch.com/2026/08/01/nvidia-opens-1b-ai-research-center-in-vietnam/", type: "Báo chí" }
    ]
  },
  {
    id: "vn3",
    title: "VN-Index bứt phá vượt 1.400 điểm, vốn ngoại mua ròng kỷ lục 2.500 tỷ",
    summary: "Thị trường chứng khoán trong nước bùng nổ. Dòng vốn từ quỹ ETF nước ngoài đổ vào nhóm Ngân hàng và Công nghệ.",
    mainSource: "HoSE / CafeF", officialBadge: "Sàn giao dịch",
    time: "10:20", timeAgo: "4 giờ trước", category: "Thị trường VN", isBreaking: false,
    truthScore: 99, truthVerdict: "Xác thực cao", sourcesVerified: 4,
    sourceReferences: [
      { name: "HoSE", region: "VN", url: "https://hsx.vn", type: "Sàn giao dịch" },
      { name: "Bloomberg", region: "US", url: "https://bloomberg.com", type: "Hãng tin" }
    ],
    stockTickers: [
      { symbol: "FPT", deepLink: "https://fireant.vn/dashboard/content/symbols/FPT" },
      { symbol: "VCB", deepLink: "https://fireant.vn/dashboard/content/symbols/VCB" },
      { symbol: "HPG", deepLink: "https://fireant.vn/dashboard/content/symbols/HPG" }
    ],
    aiMarketAnalysis: {
      impact: "positive",
      reason: "Dòng vốn ngoại quay lại mua ròng mạnh mẽ các mã Bluechip giúp củng cố tâm lý nhà đầu tư, tạo đà bứt phá vững chắc cho VN-Index."
    }
  },
  {
    id: "vn4",
    title: "Xuất khẩu thủy sản tháng 7 bứt phá, Mỹ và EU tăng mạnh đơn hàng",
    summary: "VASEP công bố xuất khẩu thủy sản đạt 950 triệu USD, cao nhất 2 năm qua nhờ tồn kho giảm.",
    mainSource: "VASEP", officialBadge: "Tổ chức trong nước",
    time: "08:15", timeAgo: "6 giờ trước", category: "Kinh tế VN", isBreaking: false,
    truthScore: 92, truthVerdict: "Xác thực cao", sourcesVerified: 3,
    sourceReferences: [
      { name: "VASEP", region: "VN", url: "https://vasep.com.vn/san-pham-xuat-khau/tom/tin-tuc-3.html", type: "Cơ quan Nhà nước" },
      { name: "SeafoodSource", region: "INTL", url: "https://seafoodsource.com", type: "Báo chí" }
    ],
    stockTickers: [
      { symbol: "VHC", deepLink: "https://fireant.vn/dashboard/content/symbols/VHC" },
      { symbol: "ANV", deepLink: "https://fireant.vn/dashboard/content/symbols/ANV" },
      { symbol: "FMC", deepLink: "https://fireant.vn/dashboard/content/symbols/FMC" }
    ],
    aiMarketAnalysis: {
      impact: "positive",
      reason: "Số liệu xuất khẩu khả quan tạo kỳ vọng báo cáo KQKD Quý 3 của nhóm ngành Thủy sản sẽ tiếp tục bứt phá. Đơn hàng từ Mỹ và EU là động lực chính."
    }
  },
  {
    id: "vn5",
    title: "Nghị định thị trường Tín chỉ Carbon chính thức hiệu lực",
    summary: "Nghị định thiết lập hành lang pháp lý cho mua bán tín chỉ carbon. Ngành thép, xi măng tiên phong.",
    mainSource: "Cổng TTĐT Chính phủ", officialBadge: "Cơ quan Nhà nước",
    time: "06:00", timeAgo: "8 giờ trước", category: "Chính sách VN", isBreaking: false,
    truthScore: 99, truthVerdict: "Xác thực cao", sourcesVerified: 4,
    sourceReferences: [
      { name: "Bộ TN&MT", region: "VN", url: "https://monre.gov.vn/Pages/nghi-dinh-thi-truong-tin-chi-carbon.aspx", type: "Cơ quan Nhà nước" }
    ]
  },
  {
    id: "vn6",
    title: "Tín dụng bất động sản phục hồi, giải ngân gói 120.000 tỷ tăng tốc",
    summary: "Ngân hàng Nhà nước báo cáo dòng vốn tín dụng vào nhà ở xã hội và các dự án pháp lý chuẩn bắt đầu tăng trưởng dương trở lại.",
    mainSource: "Ngân hàng Nhà nước", officialBadge: "Ngân hàng TW",
    time: "Hôm qua", timeAgo: "12 giờ trước", category: "Thị trường VN", isBreaking: false,
    truthScore: 95, truthVerdict: "Xác thực cao", sourcesVerified: 5,
    sourceReferences: [
      { name: "SBV", region: "VN", url: "https://sbv.gov.vn/webcenter/portal/vi/menu/trangchu/ttsk/ttsk_chitiet?leftWidth=20%25&showFooter=false&showHeader=false&dDocName=SBV20260801", type: "Ngân hàng TW" },
      { name: "VnEconomy", region: "VN", url: "https://vneconomy.vn/tin-dung-bat-dong-san-phuc-hoi-giai-ngan-goi-120000-ty-tang-toc.htm", type: "Báo chí" }
    ]
  },
  {
    id: "vn7",
    title: "Tập đoàn VinFast chính thức động thổ nhà máy xe điện tại Ấn Độ",
    summary: "VinFast bắt đầu xây dựng tổ hợp sản xuất xe điện trị giá 2 tỷ USD tại bang Tamil Nadu, đánh dấu bước tiến lớn ở Nam Á.",
    mainSource: "Reuters", officialBadge: "Hãng tin quốc tế",
    time: "Hôm qua", timeAgo: "14 giờ trước", category: "Kinh tế VN", isBreaking: false,
    truthScore: 100, truthVerdict: "Xác thực cao", sourcesVerified: 7,
    sourceReferences: [
      { name: "Reuters", region: "INTL", url: "https://reuters.com", type: "Hãng tin" },
      { name: "The Hindu", region: "INTL", url: "https://thehindu.com", type: "Báo chí" }
    ]
  },
  {
    id: "vn8",
    title: "Việt Nam lọt Top 10 điểm đến thu hút FDI chất lượng cao toàn cầu",
    summary: "Báo cáo của UNCTAD xếp Việt Nam vào nhóm dẫn đầu thế giới về khả năng thu hút vốn FDI vào ngành bán dẫn và năng lượng tái tạo.",
    mainSource: "UNCTAD", officialBadge: "Tổ chức quốc tế",
    time: "Hôm qua", timeAgo: "16 giờ trước", category: "Kinh tế VN", isBreaking: false,
    truthScore: 94, truthVerdict: "Xác thực cao", sourcesVerified: 4,
    sourceReferences: [
      { name: "UNCTAD", region: "INTL", url: "https://unctad.org", type: "Tổ chức quốc tế" }
    ]
  },
  {
    id: "vn9",
    title: "Luật Đất đai (sửa đổi) chính thức được hướng dẫn thi hành toàn diện",
    summary: "Bộ TN&MT ban hành loạt thông tư mới giúp khơi thông điểm nghẽn định giá đất, hỗ trợ thị trường bất động sản phát triển minh bạch.",
    mainSource: "Cổng TTĐT Bộ TN&MT", officialBadge: "Cơ quan Nhà nước",
    time: "Hôm qua", timeAgo: "18 giờ trước", category: "Chính sách VN", isBreaking: false,
    truthScore: 98, truthVerdict: "Xác thực cao", sourcesVerified: 3,
    sourceReferences: [
      { name: "Thanh Niên", region: "VN", url: "https://thanhnien.vn", type: "Báo chí" }
    ]
  },
  {
    id: "vn10",
    title: "Grab Việt Nam công bố đạt lợi nhuận ròng kỷ lục sau 10 năm hoạt động",
    summary: "Ứng dụng gọi xe lớn nhất Việt Nam lần đầu tiên công bố biên lợi nhuận dương ấn tượng nhờ cắt giảm chi phí và tối ưu thuật toán AI.",
    mainSource: "Forbes Vietnam", officialBadge: "Báo chí uy tín",
    time: "Hôm qua", timeAgo: "20 giờ trước", category: "Kinh doanh", isBreaking: false,
    truthScore: 89, truthVerdict: "Phần lớn chính xác", sourcesVerified: 2,
    sourceReferences: [
      { name: "Forbes", region: "US", url: "https://forbes.com", type: "Báo chí" }
    ]
  },

  // --- QUỐC TẾ (10 TINS) ---
  {
    id: "intl1",
    title: "Lạm phát Mỹ tháng 7 bất ngờ giảm mạnh, thị trường chắc chắn Fed hạ lãi suất",
    summary: "Báo cáo CPI cho thấy lạm phát Mỹ chỉ tăng 0.1%. Giới đầu tư đang định giá 100% khả năng Fed cắt giảm lãi suất 25 điểm cơ bản.",
    mainSource: "Bloomberg", officialBadge: "Hãng tin quốc tế",
    time: "13:45", timeAgo: "40 phút trước", category: "Kinh tế Quốc tế", isBreaking: true,
    truthScore: 99, truthVerdict: "Xác thực cao", sourcesVerified: 8,
    sourceReferences: [
      { name: "Bloomberg", region: "US", url: "https://bloomberg.com/news/articles/2026-08-01/us-cpi-inflation-data", type: "Hãng tin" },
      { name: "WSJ", region: "US", url: "https://wsj.com/economy/us-inflation-july-2026", type: "Báo chí" }
    ],
    expertAnalysis: "Dữ liệu CPI là 'viên gạch' cuối cùng mở đường cho nới lỏng tiền tệ.", expertName: "Paul Krugman", expertTitle: "Kinh tế gia Nobel"
  },
  {
    id: "intl2",
    title: "Giá vàng thế giới lập đỉnh lịch sử 2.550 USD/oz giữa làn sóng mua ròng của NHTW",
    summary: "Căng thẳng địa chính trị và chu kỳ nới lỏng tiền tệ toàn cầu đẩy giá vàng giao ngay lên mức kỷ lục.",
    mainSource: "Reuters", officialBadge: "Hãng tin quốc tế",
    time: "11:15", timeAgo: "3 giờ trước", category: "Thị trường Quốc tế", isBreaking: false,
    truthScore: 95, truthVerdict: "Xác thực cao", sourcesVerified: 7,
    sourceReferences: [
      { name: "Reuters", region: "INTL", url: "https://reuters.com", type: "Hãng tin" }
    ]
  },
  {
    id: "intl3",
    title: "Ngân hàng Trung ương Nhật Bản (BOJ) bất ngờ tăng lãi suất, đồng Yen tăng vọt",
    summary: "BOJ chấm dứt kỷ nguyên lãi suất âm kéo dài hàng thập kỷ bằng việc tăng lãi suất lên 0.25%.",
    mainSource: "Nikkei Asia", officialBadge: "Báo chí tài chính",
    time: "09:00", timeAgo: "5 giờ trước", category: "Kinh tế Châu Á", isBreaking: false,
    truthScore: 98, truthVerdict: "Xác thực cao", sourcesVerified: 6,
    sourceReferences: [
      { name: "Nikkei Asia", region: "INTL", url: "https://asia.nikkei.com", type: "Báo chí" }
    ]
  },
  {
    id: "intl4",
    title: "Liên minh Châu Âu (EU) chính thức áp dụng đạo luật trí tuệ nhân tạo (AI Act)",
    summary: "Đạo luật toàn diện đầu tiên trên thế giới về AI đã có hiệu lực. OpenAI, Google sẽ phải tuân thủ nghiêm ngặt tại Châu Âu.",
    mainSource: "European Commission", officialBadge: "Cơ quan Nhà nước",
    time: "07:30", timeAgo: "7 giờ trước", category: "Công nghệ Quốc tế", isBreaking: false,
    truthScore: 100, truthVerdict: "Xác thực cao", sourcesVerified: 5,
    sourceReferences: [
      { name: "European Commission", region: "EU", url: "https://ec.europa.eu", type: "Cơ quan Nhà nước" }
    ]
  },
  {
    id: "intl5",
    title: "OPEC+ quyết định giữ nguyên lộ trình cắt giảm sản lượng đến cuối năm 2026",
    summary: "Bất chấp áp lực từ Mỹ, liên minh OPEC+ tiếp tục duy trì chính sách siết nguồn cung để giữ giá dầu ổn định.",
    mainSource: "Financial Times", officialBadge: "Báo chí uy tín",
    time: "05:15", timeAgo: "9 giờ trước", category: "Năng lượng Toàn cầu", isBreaking: false,
    truthScore: 94, truthVerdict: "Xác thực cao", sourcesVerified: 6,
    sourceReferences: [
      { name: "Financial Times", region: "EU", url: "https://ft.com", type: "Báo chí" }
    ]
  },
  {
    id: "intl6",
    title: "Cổ phiếu Tesla bật tăng 12% sau khi ra mắt Robotaxi tự hành tại Los Angeles",
    summary: "Elon Musk chính thức trình làng CyberCab không có vô lăng, dự kiến vận hành thương mại vào cuối năm 2026.",
    mainSource: "CNBC", officialBadge: "Báo chí tài chính",
    time: "Hôm qua", timeAgo: "13 giờ trước", category: "Công nghệ Quốc tế", isBreaking: false,
    truthScore: 99, truthVerdict: "Xác thực cao", sourcesVerified: 12,
    sourceReferences: [
      { name: "CNBC", region: "US", url: "https://cnbc.com", type: "Báo chí" },
      { name: "The Verge", region: "US", url: "https://theverge.com", type: "Báo chí" }
    ]
  },
  {
    id: "intl7",
    title: "Bitcoin bứt phá mốc 80.000 USD sau tín hiệu tích cực từ Bầu cử Mỹ",
    summary: "Dòng vốn từ các quỹ ETF Bitcoin giao ngay ghi nhận mức mua ròng kỷ lục 1 tỷ USD chỉ trong một phiên giao dịch.",
    mainSource: "CoinDesk", officialBadge: "Trang tin chuyên ngành",
    time: "Hôm qua", timeAgo: "15 giờ trước", category: "Tài sản số", isBreaking: false,
    truthScore: 95, truthVerdict: "Xác thực cao", sourcesVerified: 5,
    sourceReferences: [
      { name: "CoinDesk", region: "US", url: "https://coindesk.com", type: "Báo chí" }
    ]
  },
  {
    id: "intl8",
    title: "Ngân hàng Trung ương Châu Âu (ECB) báo hiệu đợt cắt giảm lãi suất thứ 2",
    summary: "Chủ tịch Christine Lagarde xác nhận lạm phát tại Eurozone đã giảm sát mốc 2%, mở đường cho việc nới lỏng tiền tệ tiếp theo.",
    mainSource: "Frankfurter Allgemeine", officialBadge: "Báo chí uy tín",
    time: "Hôm qua", timeAgo: "17 giờ trước", category: "Kinh tế Quốc tế", isBreaking: false,
    truthScore: 92, truthVerdict: "Xác thực cao", sourcesVerified: 4,
    sourceReferences: [
      { name: "Reuters Europe", region: "EU", url: "https://reuters.com", type: "Hãng tin" }
    ]
  },
  {
    id: "intl9",
    title: "Tỷ lệ thất nghiệp tại Mỹ bất ngờ tăng nhẹ, dấy lên lo ngại suy thoái nhẹ",
    summary: "Dữ liệu bảng lương phi nông nghiệp (NFP) tháng 7 thấp hơn kỳ vọng, làm dấy lên tranh luận về việc liệu Fed có đang hành động quá chậm trễ.",
    mainSource: "Wall Street Journal", officialBadge: "Báo chí uy tín",
    time: "Hôm qua", timeAgo: "22 giờ trước", category: "Kinh tế Quốc tế", isBreaking: false,
    truthScore: 98, truthVerdict: "Xác thực cao", sourcesVerified: 8,
    sourceReferences: [
      { name: "WSJ", region: "US", url: "https://wsj.com", type: "Báo chí" }
    ]
  },
  {
    id: "intl10",
    title: "Vốn hóa Microsoft chính thức vượt mốc 4.000 tỷ USD nhờ Azure AI",
    summary: "Doanh thu mảng đám mây tăng trưởng 32% nhờ tích hợp GPT-5, giúp Microsoft củng cố vững chắc ngôi vị công ty giá trị nhất thế giới.",
    mainSource: "Forbes", officialBadge: "Tạp chí tài chính",
    time: "Hôm qua", timeAgo: "23 giờ trước", category: "Công nghệ Quốc tế", isBreaking: false,
    truthScore: 99, truthVerdict: "Xác thực cao", sourcesVerified: 6,
    sourceReferences: [
      { name: "Forbes", region: "US", url: "https://forbes.com", type: "Báo chí" }
    ]
  }
];

// Tin tức giả lập sẽ được bắn vào (Auto-refresh)
const incomingNews: NewsItem[] = [
  {
    id: "auto1",
    title: "🚨 BREAKING: Giá dầu thô WTI vọt lên 85 USD/thùng sau tin tức căng thẳng tại eo biển Hormuz",
    summary: "Một tàu chở dầu thương mại bị tấn công tại eo biển Hormuz. Giá dầu phản ứng mạnh tăng vọt 3% chỉ trong 10 phút.",
    mainSource: "Al Jazeera / Reuters", officialBadge: "Hãng tin quốc tế",
    time: "Vừa xong", timeAgo: "1 phút trước", category: "Năng lượng Toàn cầu", isBreaking: true,
    truthScore: 88, truthVerdict: "Cần kiểm chứng thêm", sourcesVerified: 3,
    sourceReferences: [
      { name: "Reuters", region: "INTL", url: "https://reuters.com", type: "Hãng tin" },
      { name: "Al Jazeera", region: "INTL", url: "https://aljazeera.com", type: "Báo chí" }
    ],
    expertAnalysis: "Thị trường năng lượng đang phản ứng thái quá do algo-trading.", expertName: "Daniel Yergin", expertTitle: "Phó Chủ tịch S&P Global"
  },
  {
    id: "auto2",
    title: "TIN NÓNG: Quốc hội thông qua gói hỗ trợ lãi suất 2% cho doanh nghiệp xuất khẩu công nghệ cao",
    summary: "Phiên họp bất thường chiều nay, gói kích cầu trị giá 40.000 tỷ đồng đã chính thức được thông qua.",
    mainSource: "VTV News", officialBadge: "Cơ quan Nhà nước",
    time: "Vừa xong", timeAgo: "Vừa xong", category: "Chính sách VN", isBreaking: true,
    truthScore: 99, truthVerdict: "Xác thực cao", sourcesVerified: 4,
    sourceReferences: [
      { name: "Quốc hội VN", region: "VN", url: "https://quochoi.vn", type: "Cơ quan Nhà nước" }
    ]
  }
];

// ─── Component ──────────────────────────────────────────────
export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>(initialNewsList);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});
  const [incomingQueue] = useState<NewsItem[]>(incomingNews);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) +
          " — " +
          now.toLocaleDateString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setNews((prev) => [incomingQueue[0], ...prev]);
    }, 10000);

    const timer2 = setTimeout(() => {
      setNews((prev) => [incomingQueue[1], ...prev]);
    }, 25000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [incomingQueue]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const currentIds = news.map(n => n.id);
      const newItems = incomingQueue.filter(n => !currentIds.includes(n.id));
      if (newItems.length > 0) {
        setNews(prev => [...newItems, ...prev]);
      }
      setIsRefreshing(false);
    }, 1200);
  };

  const toggleSources = (id: string) => {
    setExpandedSources((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const categories = [
    { label: "Tất cả (24h)", value: "all" },
    { label: "Quốc tế", value: "intl" },
    { label: "Việt Nam", value: "vn" },
    { label: "Chính sách VN", value: "Chính sách VN" },
    { label: "Thị trường VN", value: "Thị trường VN" },
    { label: "Kinh tế Quốc tế", value: "Kinh tế Quốc tế" },
    { label: "Công nghệ Quốc tế", value: "Công nghệ Quốc tế" },
  ];

  const filtered = news.filter((item) => {
    let matchCat = false;
    if (selectedCategory === "all") matchCat = true;
    else if (selectedCategory === "intl") matchCat = !item.category.includes("VN") && !item.category.includes("Việt Nam");
    else if (selectedCategory === "vn") matchCat = item.category.includes("VN") || item.category.includes("Việt Nam");
    else matchCat = item.category === selectedCategory;

    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-5 max-w-6xl mx-auto pb-10">
      <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white p-6 rounded-2xl shadow-xl border border-blue-800/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
              <span className="text-xs font-black text-red-400 uppercase tracking-widest flex items-center gap-1.5">
                <BellRing className="w-3.5 h-3.5" /> LIVE AUTOREFRESH — Cập nhật liên tục 24/7
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-blue-300/80 bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-400/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <Clock className="w-3 h-3 inline mr-1.5" />
                {currentTime}
              </span>

              <button
                onClick={handleRefresh}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold transition-all border border-white/10 flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
                <span>{isRefreshing ? "Đang tải..." : "Làm mới dữ liệu"}</span>
              </button>
            </div>
          </div>

          <h2 className="text-2xl font-black tracking-tight">Bản tin Đa nguồn Toàn cầu & Việt Nam</h2>
          <p className="text-xs text-blue-100/70 max-w-3xl">
            Tin tức mới nhất được tự động kéo (crawl) từ hệ thống đối tác báo chí Toàn cầu và Việt Nam. Các tin nóng sẽ <strong>tự động xuất hiện</strong> trên màn hình của bạn mà không cần tải lại trang.
          </p>

          <div className="flex items-center gap-3 flex-wrap pt-1">
            {[
              { flag: "🇪🇺", label: "Châu Âu" },
              { flag: "🇺🇸", label: "Châu Mỹ" },
              { flag: "🇻🇳", label: "Việt Nam" },
              { flag: "🌐", label: "Quốc tế" },
              { flag: "🧠", label: "Chuyên gia" },
            ].map((s) => (
              <span key={s.label} className="text-[10px] font-semibold text-blue-200/80 bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-400/10">
                {s.flag} {s.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-background p-2.5 rounded-2xl border border-border/80 shadow-sm">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar w-full sm:w-auto">
          {categories.map((c) => (
            <button
              key={c.value}
              onClick={() => setSelectedCategory(c.value)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                selectedCategory === c.value
                  ? "bg-foreground text-background shadow-xs border border-border/60"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-transparent"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm tin tức..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-muted/30 border border-border/70 rounded-xl focus:outline-none focus:ring-2 focus:ring-foreground/10"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((newsItem) => {
          const truthColor = getTruthColor(newsItem.truthScore);
          const isExpanded = expandedSources[newsItem.id] || false;
          const isNewIncoming = newsItem.id.startsWith("auto");

          const sourcesByRegion: Record<string, SourceReference[]> = {};
          newsItem.sourceReferences.forEach((s) => {
            if (!sourcesByRegion[s.region]) sourcesByRegion[s.region] = [];
            sourcesByRegion[s.region].push(s);
          });

          return (
            <div
              key={newsItem.id}
              className={`bg-background border rounded-2xl shadow-sm hover:shadow-md transition-all group ${
                isNewIncoming ? "animate-in slide-in-from-top-4 duration-500 fade-in zoom-in-95" : ""
              } ${
                newsItem.isBreaking
                  ? "border-red-500/40 ring-2 ring-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]"
                  : "border-border/80 hover:border-blue-500/30"
              }`}
            >
              <div className="p-5">
                <div className="flex gap-4">
                  <div className="shrink-0 w-16 text-center space-y-1.5 pt-0.5">
                    <span className="text-lg font-black text-foreground block leading-none">{newsItem.time}</span>
                    <span className="text-[10px] text-blue-500 font-bold block">{newsItem.timeAgo}</span>
                    {newsItem.isBreaking && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[9px] font-black bg-red-500 text-white uppercase animate-pulse shadow-lg shadow-red-500/30 mt-1">
                        <Zap className="w-2.5 h-2.5" /> LIVE
                      </span>
                    )}

                    <div className={`mt-2 p-1.5 rounded-xl ${truthColor.bgLight} border ${truthColor.border}`}>
                      <div className={`text-xl font-black ${truthColor.text} leading-none`}>{newsItem.truthScore}%</div>
                      <div className={`text-[8px] font-bold ${truthColor.text} mt-0.5 leading-tight`}>Sự thật</div>
                    </div>
                  </div>

                  <div className="w-px bg-border/60 self-stretch shrink-0 relative">
                    <div className={`absolute top-2 -left-[4px] w-[9px] h-[9px] rounded-full border-2 ${
                      newsItem.isBreaking
                        ? "bg-red-500 border-red-300 shadow-lg shadow-red-500/50 animate-pulse"
                        : "bg-blue-500 border-blue-300"
                    }`}></div>
                  </div>

                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-muted text-foreground uppercase tracking-wider">
                        {newsItem.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-0.5">
                        <ShieldCheck className="w-3 h-3" /> {newsItem.officialBadge}
                      </span>

                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${truthColor.bgLight} ${truthColor.text} border ${truthColor.border} flex items-center gap-0.5`}>
                        {newsItem.truthScore >= 85 ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                        {newsItem.truthVerdict} • {newsItem.sourceReferences.length} nguồn
                      </span>
                    </div>

                    <h3 className="font-extrabold text-foreground text-base leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {newsItem.title}
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {newsItem.summary}
                    </p>

                    {newsItem.expertAnalysis && (
                      <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-3 space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <FlaskConical className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                          <span className="text-[10px] font-extrabold text-amber-700 dark:text-amber-400 uppercase tracking-wider">Nhận định Chuyên gia</span>
                        </div>
                        <p className="text-xs text-foreground/90 leading-relaxed italic">
                          &ldquo;{newsItem.expertAnalysis}&rdquo;
                        </p>
                        <div className="flex items-center gap-2 pt-0.5">
                          <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white text-[8px] font-black">
                            {newsItem.expertName?.charAt(0)}
                          </div>
                          <div>
                            <span className="text-[11px] font-bold text-foreground">{newsItem.expertName}</span>
                            <span className="text-[10px] text-muted-foreground ml-1.5">— {newsItem.expertTitle}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Stock Tickers */}
                    {newsItem.stockTickers && newsItem.stockTickers.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap pt-1">
                        {newsItem.stockTickers.map(ticker => (
                          <a 
                            key={ticker.symbol} 
                            href={ticker.deepLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-1.5 py-0.5 rounded border border-blue-500/20 bg-blue-500/5 text-blue-600 dark:text-blue-400 text-[10px] font-bold flex items-center gap-1 hover:bg-blue-500/10 transition-colors"
                          >
                            {ticker.symbol} <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ))}
                      </div>
                    )}

                    {/* AI Market Analysis */}
                    {newsItem.aiMarketAnalysis && (
                      <div className={`mt-2 p-2 rounded-lg border flex gap-2 items-start ${
                        newsItem.aiMarketAnalysis.impact === 'positive' ? 'bg-emerald-500/5 border-emerald-500/20' :
                        newsItem.aiMarketAnalysis.impact === 'negative' ? 'bg-red-500/5 border-red-500/20' :
                        'bg-slate-500/5 border-slate-500/20'
                      }`}>
                        <div className="shrink-0 pt-0.5">
                          <Sparkles className={`w-3.5 h-3.5 ${
                            newsItem.aiMarketAnalysis.impact === 'positive' ? 'text-emerald-500' :
                            newsItem.aiMarketAnalysis.impact === 'negative' ? 'text-red-500' :
                            'text-slate-500'
                          }`} />
                        </div>
                        <div>
                          <div className={`text-[10px] font-extrabold flex items-center gap-1 mb-0.5 ${
                            newsItem.aiMarketAnalysis.impact === 'positive' ? 'text-emerald-600 dark:text-emerald-400' :
                            newsItem.aiMarketAnalysis.impact === 'negative' ? 'text-red-600 dark:text-red-400' :
                            'text-slate-600 dark:text-slate-400'
                          }`}>
                            Phân tích thị trường 
                            {newsItem.aiMarketAnalysis.impact === 'positive' && <TrendingUp className="w-3 h-3" />}
                            {newsItem.aiMarketAnalysis.impact === 'negative' && <TrendingDown className="w-3 h-3" />}
                            {newsItem.aiMarketAnalysis.impact === 'neutral' && <Minus className="w-3 h-3" />}
                          </div>
                          <p className="text-[10px] text-foreground/80 leading-relaxed">
                            {newsItem.aiMarketAnalysis.reason}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] font-semibold text-muted-foreground">{newsItem.mainSource}</span>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleSources(newsItem.id)}
                          className="text-[11px] font-extrabold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                        >
                          <BookOpen className="w-3 h-3" />
                          {isExpanded ? "Ẩn nguồn tham chiếu" : `Xem ${newsItem.sourceReferences.length} bài gốc`}
                        </button>

                        <Link
                          href="/predictions"
                          className="text-[11px] font-extrabold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          Tạo dự đoán <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-border/60 bg-muted/20 p-4 rounded-b-2xl space-y-3 animate-in slide-in-from-top-2 duration-200">
                  <div className="flex items-center gap-2">
                    <Globe2 className="w-4 h-4 text-blue-500" />
                    <h4 className="text-xs font-extrabold text-foreground">Nguồn tham chiếu & Bài gốc</h4>
                    <span className="text-[10px] text-muted-foreground">— Đối chiếu từ {newsItem.sourceReferences.length} nguồn uy tín</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {Object.entries(sourcesByRegion).map(([region, sources]) => (
                      <div key={region} className="space-y-1.5">
                        <div className="flex items-center gap-1.5 pb-0.5">
                          <span className="text-sm">{getRegionFlag(region)}</span>
                          <span className="text-[10px] font-extrabold text-foreground uppercase tracking-wider">{getRegionLabel(region)}</span>
                        </div>
                        {sources.map((src, idx) => (
                          <a
                            key={idx}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between px-2.5 py-1.5 bg-background border border-border/60 rounded-lg hover:border-blue-500/40 hover:bg-blue-500/5 transition-all group/src"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <ExternalLink className="w-3 h-3 text-muted-foreground group-hover/src:text-blue-500 shrink-0" />
                              <span className="text-[11px] font-bold text-foreground truncate group-hover/src:text-blue-600 dark:group-hover/src:text-blue-400">{src.name}</span>
                            </div>
                            <span className="text-[9px] font-semibold text-muted-foreground bg-muted/50 px-1.5 py-0.5 rounded shrink-0 ml-2">{src.type}</span>
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* News Q&A */}
                  <div className="pt-2 border-t border-border/50">
                    <div className="text-[10px] font-extrabold text-foreground uppercase tracking-wider flex items-center gap-1.5 mb-2">
                      <MessageSquare className="w-3 h-3 text-emerald-500" /> Hỏi đáp AI về tin tức này
                    </div>
                    <div className="bg-background border border-border/50 rounded-lg p-2 text-xs flex gap-2 items-end focus-within:border-emerald-500/50 focus-within:ring-1 focus-within:ring-emerald-500/20 transition-all shadow-sm">
                      <textarea 
                        placeholder={`Hỏi thêm chi tiết về "${newsItem.title}"...`}
                        className="w-full bg-transparent border-none outline-none resize-none h-9 text-[11px]"
                      />
                      <button className="p-1.5 bg-emerald-500/10 text-emerald-600 rounded-md hover:bg-emerald-500/20 transition-colors shrink-0">
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[9px] text-muted-foreground mt-1 px-1">AI có thể phân tích sâu hơn bài báo, đối chiếu dữ kiện hoặc tóm tắt các điểm chính.</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
