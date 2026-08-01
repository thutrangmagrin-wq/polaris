import { Eye, ExternalLink, CheckCircle2, AlertTriangle, FlaskConical, BookOpen, Clock, BellRing, RefreshCw, TrendingUp, TrendingDown, Minus, MessageSquare, Send, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

interface SourceRef {
  name: string;
  region: "EU" | "US" | "VN" | "INTL" | "ANALYSIS";
  url: string;
}

interface TrendingNewsItem {
  id: string;
  tag: string;
  tagColor: string;
  title: string;
  mainSource: string;
  timeAgo: string;
  views: string;
  category: string;
  truthScore: number;
  truthVerdict: string;
  sourcesCount: number;
  sourceReferences: SourceRef[];
  expertQuote?: string;
  expertName?: string;
  expertTitle?: string;
  stockTickers?: { symbol: string; deepLink: string }[];
  aiMarketAnalysis?: { impact: "positive" | "negative" | "neutral"; reason: string };
}

function getTruthColor(score: number) {
  if (score >= 90) return { text: "text-emerald-600 dark:text-emerald-400", bgLight: "bg-emerald-500/10", border: "border-emerald-500/20" };
  if (score >= 75) return { text: "text-blue-600 dark:text-blue-400", bgLight: "bg-blue-500/10", border: "border-blue-500/20" };
  if (score >= 55) return { text: "text-amber-600 dark:text-amber-400", bgLight: "bg-amber-500/10", border: "border-amber-500/20" };
  return { text: "text-red-600 dark:text-red-400", bgLight: "bg-red-500/10", border: "border-red-500/20" };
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

const initialTrending: TrendingNewsItem[] = [
  {
    id: "t1",
    tag: "🇻🇳 Nóng VN",
    tagColor: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
    title: "Khởi công tuyến Đường sắt cao tốc Bắc Nam đoạn Hà Nội - Vinh",
    mainSource: "VTV News",
    timeAgo: "10 phút trước",
    views: "1.5M",
    category: "Chính sách VN",
    truthScore: 98,
    truthVerdict: "Xác thực cao",
    sourcesCount: 6,
    sourceReferences: [
      { name: "Cổng TTĐT Chính phủ", region: "VN", url: "https://chinhphu.vn/" },
      { name: "VTV News", region: "VN", url: "https://vtv.vn/" },
    ],
    expertQuote: "Đây là dự án tạo động lực lan tỏa cực lớn cho kinh tế vùng.",
    expertName: "TS. Trần Đình Thiên",
    expertTitle: "Viện Kinh tế VN",
  },
  {
    id: "t2",
    tag: "🌐 Quốc tế",
    tagColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    title: "Lạm phát Mỹ tháng 7 bất ngờ giảm mạnh, thị trường đặt cược Fed hạ lãi suất",
    mainSource: "Bloomberg",
    timeAgo: "40 phút trước",
    views: "2.1M",
    category: "Kinh tế Toàn cầu",
    truthScore: 99,
    truthVerdict: "Xác thực cao",
    sourcesCount: 8,
    sourceReferences: [
      { name: "Bloomberg", region: "US", url: "https://bloomberg.com/" },
      { name: "WSJ", region: "US", url: "https://wsj.com/" },
    ],
    expertQuote: "Dữ liệu CPI là 'viên gạch' cuối cùng mở đường cho đợt nới lỏng tiền tệ.",
    expertName: "Paul Krugman",
    expertTitle: "Kinh tế gia Nobel",
  },
  {
    id: "t3",
    tag: "🇻🇳 Tài chính",
    tagColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    title: "VN-Index vượt 1.400 điểm, vốn ngoại mua ròng kỷ lục 2.500 tỷ",
    mainSource: "HoSE / CafeF",
    timeAgo: "2 giờ trước",
    views: "890K",
    category: "Thị trường Chứng khoán",
    truthScore: 99,
    truthVerdict: "Xác thực cao",
    sourcesCount: 4,
    sourceReferences: [
      { name: "HoSE", region: "VN", url: "https://www.hsx.vn/Modules/Rsde/Report/Record/32145" },
      { name: "Bloomberg", region: "US", url: "https://www.bloomberg.com/news/articles/2026-08-01/vietnam-stocks" },
    ],
    stockTickers: [
      { symbol: "FPT", deepLink: "https://fireant.vn/dashboard/content/symbols/FPT" },
      { symbol: "HPG", deepLink: "https://fireant.vn/dashboard/content/symbols/HPG" }
    ],
    aiMarketAnalysis: { 
      impact: "positive", 
      reason: "Dòng vốn ngoại quay lại mua ròng mạnh mẽ các mã Bluechip giúp củng cố tâm lý nhà đầu tư, tạo đà bứt phá vững chắc cho VN-Index." 
    },
  },
  {
    id: "t4",
    tag: "🌐 Châu Á",
    tagColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    title: "BOJ bất ngờ tăng lãi suất lần đầu sau 17 năm, đồng Yen tăng vọt",
    mainSource: "Nikkei Asia",
    timeAgo: "3 giờ trước",
    views: "950K",
    category: "Tiền tệ",
    truthScore: 98,
    truthVerdict: "Xác thực cao",
    sourcesCount: 5,
    sourceReferences: [
      { name: "Nikkei Asia", region: "INTL", url: "https://asia.nikkei.com/" },
      { name: "Reuters", region: "INTL", url: "https://reuters.com/" },
    ],
  },
  {
    id: "t5",
    tag: "🇻🇳 Công nghệ",
    tagColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    title: "NVIDIA khánh thành Trung tâm R&D Trí tuệ nhân tạo 1 tỷ USD tại Hòa Lạc",
    mainSource: "Tuổi Trẻ",
    timeAgo: "4 giờ trước",
    views: "1.2M",
    category: "FDI",
    truthScore: 97,
    truthVerdict: "Xác thực cao",
    sourcesCount: 5,
    sourceReferences: [
      { name: "Tuổi Trẻ", region: "VN", url: "https://tuoitre.vn/" },
      { name: "TechCrunch", region: "US", url: "https://techcrunch.com/" },
    ],
  },
  {
    id: "t6",
    tag: "🌐 Châu Âu",
    tagColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    title: "Liên minh Châu Âu (EU) chính thức áp dụng đạo luật AI (AI Act)",
    mainSource: "European Commission",
    timeAgo: "5 giờ trước",
    views: "650K",
    category: "Chính sách Công nghệ",
    truthScore: 100,
    truthVerdict: "Xác thực cao",
    sourcesCount: 4,
    sourceReferences: [
      { name: "European Commission", region: "EU", url: "https://ec.europa.eu" },
    ],
  },
];

const autoNewsItem: TrendingNewsItem = {
  id: "t-auto1",
  tag: "⚡ NÓNG",
  tagColor: "bg-red-500 text-white border-red-400 shadow-lg shadow-red-500/30 animate-pulse",
  title: "BREAKING: Giá vàng thế giới bất ngờ lao dốc 50 USD sau phát biểu của Chủ tịch Fed",
  mainSource: "Reuters",
  timeAgo: "Vừa xong",
  views: "Đang cập nhật...",
  category: "Thị trường Toàn cầu",
  truthScore: 90,
  truthVerdict: "Đang xác minh thêm",
  sourcesCount: 2,
  sourceReferences: [
    { name: "Reuters", region: "INTL", url: "https://reuters.com/" },
    { name: "Kitco News", region: "INTL", url: "https://kitco.com/" },
  ],
  expertQuote: "Thị trường phản ứng mạnh với từ khóa diều hâu từ Fed, một đợt chốt lời diện rộng đang diễn ra trên COMEX.",
  expertName: "Bart Melek",
  expertTitle: "TD Securities",
};

export function NewsFeed() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [news, setNews] = useState<TrendingNewsItem[]>(initialTrending);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Giả lập Auto Refresh
  useEffect(() => {
    const timer = setTimeout(() => {
      // Chỉ bắn vào nếu chưa có
      setNews(prev => {
        if (prev.find(n => n.id === autoNewsItem.id)) return prev;
        return [autoNewsItem, ...prev].slice(0, 6); // Giữ tối đa 6 tin
      });
    }, 12000); // 12 giây

    return () => clearTimeout(timer);
  }, []);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setNews(prev => {
        if (prev.find(n => n.id === autoNewsItem.id)) return prev;
        return [autoNewsItem, ...prev].slice(0, 6);
      });
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <div className="space-y-2.5 relative">
      {/* 24h filter indicator */}
      <div className="flex items-center justify-between mb-2 px-1">
        <div className="flex items-center gap-1.5">
          <BellRing className="w-3.5 h-3.5 text-red-500 animate-bounce" />
          <span className="text-[11px] font-extrabold text-foreground">LIVE — Tin Mới Cập Nhật Tự Động</span>
        </div>
        
        <button 
          onClick={handleManualRefresh}
          className="text-[10px] text-blue-600 dark:text-blue-400 font-bold hover:bg-blue-500/10 px-2 py-1 rounded-md transition-colors flex items-center gap-1"
        >
          <RefreshCw className={`w-3 h-3 ${isRefreshing ? "animate-spin" : ""}`} /> Làm mới
        </button>
      </div>

      {news.map((item, idx) => {
        const truthColor = getTruthColor(item.truthScore);
        const isExpanded = expandedId === item.id;
        const isAuto = item.id.startsWith("t-auto");

        return (
          <div
            key={item.id}
            className={`bg-background border rounded-xl hover:border-blue-500/30 hover:bg-blue-500/[0.02] transition-all group ${
              isAuto ? "animate-in slide-in-from-top-4 duration-500 fade-in border-red-500/30 ring-1 ring-red-500/10" : "border-border/70"
            }`}
          >
            <div className="p-3.5">
              <div className="flex items-start gap-3">
                {/* Rank + Truth Score */}
                <div className="shrink-0 space-y-1.5 text-center">
                  <div className="w-7 h-7 rounded-lg bg-muted/60 flex items-center justify-center text-xs font-black text-muted-foreground group-hover:bg-blue-500/10 group-hover:text-blue-600 transition-colors">
                    {idx + 1}
                  </div>
                  <div className={`px-1.5 py-1 rounded-lg ${truthColor.bgLight} border ${truthColor.border}`}>
                    <span className={`text-xs font-black ${truthColor.text} leading-none block`}>{item.truthScore}%</span>
                  </div>
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${item.tagColor}`}>
                      {item.tag}
                    </span>
                    <span className="text-[10px] font-bold text-blue-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {item.timeAgo}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-medium">{item.category}</span>
                    <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold ${truthColor.bgLight} ${truthColor.text} border ${truthColor.border} flex items-center gap-0.5`}>
                      {item.truthScore >= 85 ? <CheckCircle2 className="w-2.5 h-2.5" /> : <AlertTriangle className="w-2.5 h-2.5" />}
                      {item.truthVerdict}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-foreground leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {item.title}
                  </h4>

                  {/* Expert micro-quote */}
                  {item.expertQuote && (
                    <div className="flex items-start gap-1.5 bg-amber-500/5 border border-amber-500/15 rounded-lg px-2.5 py-1.5 mt-2">
                      <FlaskConical className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-foreground/80 italic leading-snug line-clamp-2">&ldquo;{item.expertQuote}&rdquo;</p>
                        <span className="text-[9px] font-bold text-muted-foreground">{item.expertName} — {item.expertTitle}</span>
                      </div>
                    </div>
                  )}

                  {/* Stock Tickers */}
                  {item.stockTickers && item.stockTickers.length > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap pt-1">
                      {item.stockTickers.map(ticker => (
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
                  {item.aiMarketAnalysis && (
                    <div className={`mt-2 p-2 rounded-lg border flex gap-2 items-start ${
                      item.aiMarketAnalysis.impact === 'positive' ? 'bg-emerald-500/5 border-emerald-500/20' :
                      item.aiMarketAnalysis.impact === 'negative' ? 'bg-red-500/5 border-red-500/20' :
                      'bg-slate-500/5 border-slate-500/20'
                    }`}>
                      <div className="shrink-0 pt-0.5">
                        <Sparkles className={`w-3.5 h-3.5 ${
                          item.aiMarketAnalysis.impact === 'positive' ? 'text-emerald-500' :
                          item.aiMarketAnalysis.impact === 'negative' ? 'text-red-500' :
                          'text-slate-500'
                        }`} />
                      </div>
                      <div>
                        <div className={`text-[10px] font-extrabold flex items-center gap-1 mb-0.5 ${
                          item.aiMarketAnalysis.impact === 'positive' ? 'text-emerald-600 dark:text-emerald-400' :
                          item.aiMarketAnalysis.impact === 'negative' ? 'text-red-600 dark:text-red-400' :
                          'text-slate-600 dark:text-slate-400'
                        }`}>
                          Phân tích thị trường 
                          {item.aiMarketAnalysis.impact === 'positive' && <TrendingUp className="w-3 h-3" />}
                          {item.aiMarketAnalysis.impact === 'negative' && <TrendingDown className="w-3 h-3" />}
                          {item.aiMarketAnalysis.impact === 'neutral' && <Minus className="w-3 h-3" />}
                        </div>
                        <p className="text-[10px] text-foreground/80 leading-relaxed">
                          {item.aiMarketAnalysis.reason}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1">
                    <span className="font-semibold">{item.mainSource}</span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 hidden sm:flex">
                        <Eye className="w-3 h-3" />
                        {item.views}
                      </span>
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="flex items-center gap-1 font-bold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <BookOpen className="w-3 h-3" />
                        {isExpanded ? "Ẩn" : `${item.sourcesCount} bài gốc`}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Expandable Source References & Q&A */}
            {isExpanded && (
              <div className="border-t border-border/50 bg-muted/15 px-3.5 py-3 rounded-b-xl space-y-3 animate-in slide-in-from-top-1 duration-150">
                
                {/* Source Links */}
                <div>
                  <div className="text-[10px] font-extrabold text-foreground uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                    <ExternalLink className="w-3 h-3 text-blue-500" /> Bài viết / Tin tức gốc (Deep Link)
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {item.sourceReferences.map((src, i) => (
                      <a
                        key={i}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-2 py-1.5 bg-background border border-border/50 rounded-lg hover:border-blue-500/40 hover:bg-blue-500/5 transition-all text-[11px]"
                      >
                        <span>{getRegionFlag(src.region)}</span>
                        <span className="font-bold text-foreground hover:text-blue-600 dark:hover:text-blue-400 truncate">{src.name}</span>
                        <span className="text-[9px] text-muted-foreground truncate max-w-[150px]">{src.url}</span>
                        <ExternalLink className="w-2.5 h-2.5 text-muted-foreground ml-auto shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* News Q&A */}
                <div className="pt-2 border-t border-border/50">
                  <div className="text-[10px] font-extrabold text-foreground uppercase tracking-wider flex items-center gap-1.5 mb-2">
                    <MessageSquare className="w-3 h-3 text-emerald-500" /> Hỏi đáp AI về tin tức này
                  </div>
                  <div className="bg-background border border-border/50 rounded-lg p-2 text-xs flex gap-2 items-end focus-within:border-emerald-500/50 focus-within:ring-1 focus-within:ring-emerald-500/20 transition-all">
                    <textarea 
                      placeholder={`Hỏi thêm chi tiết về "${item.title}"...`}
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

      {/* Bottom Link */}
      <Link
        href="/news"
        className="block text-center py-2.5 text-xs font-extrabold text-blue-600 dark:text-blue-400 hover:bg-blue-500/5 rounded-xl transition-colors"
      >
        Xem toàn bộ tin tức Toàn cầu & VN →
      </Link>
    </div>
  );
}
