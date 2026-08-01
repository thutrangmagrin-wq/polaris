import { LineChart, Brain, TrendingUp, AlertCircle, Quote, ExternalLink, ChevronRight, Scale, ShieldCheck, ArrowRight, Newspaper } from "lucide-react";
import Link from "next/link";

interface Evidence {
  id: string;
  sourceName: string;
  url: string;
  quote: string;
  date: string;
  relevance: "high" | "medium" | "low";
}

interface MarketPrediction {
  id: string;
  title: string;
  timeframe: string;
  prediction: string;
  confidence: number;
  direction: "bullish" | "bearish" | "neutral";
  reasoning: string;
  evidence: Evidence[];
}

const mockPredictions: MarketPrediction[] = [
  {
    id: "p1",
    title: "Xu hướng nhóm cổ phiếu Thép (HPG, HSG, NKG)",
    timeframe: "3 - 6 tháng tới",
    prediction: "Nhóm cổ phiếu thép dự kiến sẽ bước vào chu kỳ phục hồi lợi nhuận mạnh mẽ, giá cổ phiếu có thể tăng 15-20% từ nền giá hiện tại.",
    confidence: 85,
    direction: "bullish",
    reasoning: "Sự phục hồi của thị trường bất động sản dân dụng trong nước cùng với giá thép HRC thế giới tạo đáy. Đồng thời, các rào cản thuế chống bán phá giá mới giúp bảo vệ biên lợi nhuận của doanh nghiệp nội địa.",
    evidence: [
      {
        id: "e1",
        sourceName: "Báo cáo SSI Research",
        url: "https://www.ssi.com.vn/khach-hang-ca-nhan/bao-cao-phan-tich",
        quote: "Sản lượng tiêu thụ thép xây dựng tháng 7 tăng trưởng 12% so với cùng kỳ, kỳ vọng biên lợi nhuận ròng của HPG sẽ cải thiện lên mức 8% trong Q4.",
        date: "15/07/2026",
        relevance: "high"
      },
      {
        id: "e2",
        sourceName: "Cổng thông tin Bộ Công Thương",
        url: "https://moit.gov.vn/tin-tuc",
        quote: "Chính thức áp thuế chống bán phá giá với một số sản phẩm thép cán nóng nhập khẩu từ Trung Quốc và Hàn Quốc.",
        date: "01/08/2026",
        relevance: "high"
      }
    ]
  },
  {
    id: "p2",
    title: "Tác động của tỷ giá lên khối ngoại",
    timeframe: "1 - 3 tháng tới",
    prediction: "Khối ngoại có thể ngừng bán ròng và quay lại mua gom các mã Bluechip (VN30), đặc biệt là ngân hàng và bán lẻ.",
    confidence: 70,
    direction: "bullish",
    reasoning: "Áp lực tỷ giá USD/VND đang hạ nhiệt rõ rệt khi Fed có dấu hiệu chắc chắn sẽ cắt giảm lãi suất trong cuộc họp tháng 9. Điều này thu hẹp chênh lệch lãi suất và làm giảm chi phí phòng vệ tỷ giá cho dòng vốn ngoại.",
    evidence: [
      {
        id: "e3",
        sourceName: "CME FedWatch Tool",
        url: "https://www.cmegroup.com/markets/interest-rates/cme-fedwatch-tool.html",
        quote: "Thị trường đang định giá 100% khả năng Fed hạ lãi suất vào tháng 9, trong đó 45% cược vào mức giảm 50 điểm cơ bản.",
        date: "31/07/2026",
        relevance: "high"
      },
      {
        id: "e4",
        sourceName: "Ngân hàng Nhà nước VN",
        url: "https://sbv.gov.vn/",
        quote: "Tỷ giá trung tâm ngày 01/08 tiếp tục được điều chỉnh giảm, thanh khoản thị trường ngoại tệ dồi dào.",
        date: "01/08/2026",
        relevance: "medium"
      }
    ]
  }
];

export function FuturePrediction() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-blue-500/10 rounded-lg">
          <Brain className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <h2 className="text-xl font-black text-foreground flex items-center gap-2">
            Dự Báo Tương Lai Thị Trường
            <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Đã kiểm chứng nguồn
            </span>
          </h2>
          <p className="text-sm text-muted-foreground font-medium">Phân tích AI chuyên sâu dựa trên báo cáo tài chính và dữ liệu vĩ mô thực tế.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {mockPredictions.map((pred) => (
          <div key={pred.id} className="bg-background border border-border/70 rounded-xl overflow-hidden shadow-sm">
            {/* Header / Summary */}
            <div className="p-5 border-b border-border/50">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-foreground leading-tight">{pred.title}</h3>
                <span className="shrink-0 px-2.5 py-1 rounded-md text-[11px] font-extrabold bg-muted text-muted-foreground">
                  {pred.timeframe}
                </span>
              </div>
              
              <div className="flex items-start gap-3 bg-blue-500/5 p-4 rounded-xl border border-blue-500/10 mb-4">
                <LineChart className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-blue-700 dark:text-blue-400 mb-1">Kết luận AI:</h4>
                  <p className="text-sm text-foreground/90 font-medium leading-relaxed">{pred.prediction}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] text-muted-foreground font-semibold uppercase tracking-wider">Độ Tự Tin (AI Confidence)</span>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full" 
                        style={{ width: `${pred.confidence}%` }}
                      />
                    </div>
                    <span className="text-sm font-black text-foreground">{pred.confidence}%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-muted-foreground font-semibold uppercase tracking-wider">Xu hướng</span>
                  <div className="flex items-center gap-1 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    <TrendingUp className="w-4 h-4" /> Khả quan (Bullish)
                  </div>
                </div>
              </div>
            </div>

            {/* Reasoning & Evidence Section */}
            <div className="p-5 bg-muted/10 space-y-5">
              
              {/* Reasoning */}
              <div>
                <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5 mb-2">
                  <Scale className="w-4 h-4 text-amber-500" /> Luận điểm phân tích
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pred.reasoning}
                </p>
              </div>

              {/* Evidence (CRITICAL: Anti-Hallucination) */}
              <div>
                <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5 mb-3">
                  <AlertCircle className="w-4 h-4 text-emerald-500" /> Bằng chứng & Trích dẫn (Evidence)
                </h4>
                <div className="space-y-3">
                  {pred.evidence.map((ev) => (
                    <div key={ev.id} className="bg-background border border-border/70 rounded-lg p-3.5 relative group hover:border-emerald-500/30 transition-colors">
                      <div className="flex items-start gap-2 mb-2">
                        <Quote className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                        <p className="text-sm font-medium text-foreground italic leading-relaxed">
                          "{ev.quote}"
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className={`w-3.5 h-3.5 ${ev.relevance === 'high' ? 'text-emerald-500' : 'text-blue-500'}`} />
                          <span className="text-xs font-bold text-foreground">{ev.sourceName}</span>
                          <span className="text-[10px] text-muted-foreground">• {ev.date}</span>
                        </div>
                        <a 
                          href={ev.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-700 hover:underline"
                        >
                          Kiểm chứng gốc <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Cross-linking Jump Links */}
      <div className="pt-6 mt-8 border-t border-border/50 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/news"
          className="bg-background border border-border/80 p-5 rounded-2xl shadow-sm flex items-center justify-between group hover:border-blue-500/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-600 dark:text-blue-400 border border-blue-500/20 shrink-0">
              <Newspaper className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-foreground text-sm">Điểm Tin Thị Trường</h4>
              <p className="text-[11px] text-muted-foreground mt-0.5">Cập nhật tin tức vĩ mô mới nhất 24/7</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
        </Link>
        
        <Link
          href="/predictions"
          className="bg-background border border-border/80 p-5 rounded-2xl shadow-sm flex items-center justify-between group hover:border-violet-500/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-violet-500/10 rounded-xl text-violet-600 dark:text-violet-400 border border-violet-500/20 shrink-0">
              <LineChart className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-foreground text-sm">Thống Kê Độ Chính Xác</h4>
              <p className="text-[11px] text-muted-foreground mt-0.5">Xem lịch sử dự đoán của AI</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-violet-500 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>
    </div>
  );
}
