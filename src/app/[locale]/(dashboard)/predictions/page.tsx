"use client";

import { useState, useEffect } from "react";
import { PredictionForm, PredictionData } from "@/components/predictions/PredictionForm";
import { PredictionList } from "@/components/predictions/PredictionList";
import { PredictionAnalysis } from "@/components/predictions/PredictionAnalysis";
import { LineChart, Plus } from "lucide-react";

// Dữ liệu mẫu ban đầu
const defaultPredictions: PredictionData[] = [
  {
    id: "1",
    title: "Giá Vàng thế giới biến động 2.510 - 2.560 USD/oz tuần này",
    category: "Năng lượng & Hàng hóa",
    timeframe: "Tuần",
    createdDate: "28/07/2026",
    targetDate: "Hạn chót: Cuối tuần này",
    confidence: 85,
    description: "Áp lực lạm phát Mỹ hạ nhiệt cùng với nhu cầu mua ròng của các Ngân hàng Trung ương tạo vùng hỗ trợ vững chắc cho giá vàng.",
    status: "correct",
    aiScore: 94,
    accuracyPercentage: 94,
    aiExplanation: "Dự đoán CHÍNH XÁC: Giá vàng thực tế ghi nhận mức đỉnh 2.545 USD/oz vào giữa tuần và dao động đúng trong khung dự báo 2.510 - 2.560 USD/oz.",
    aiReasoning: {
      isCorrectStatus: "correct",
      accuracyScore: 94,
      reasonSummary: "Dự đoán HOÀN TOÀN CHÍNH XÁC. Giá vàng thực tế ghi nhận mức đỉnh 2.545 USD/oz vào giữa tuần và nằm hoàn toàn trong khung dự báo.",
      detailedAnalysis: "AI đã đối soát dữ liệu biến động giá theo thời gian thực từ LBMA và COMEX. Áp lực giảm lạm phát CPI Mỹ (-0.1%) trùng khớp với giả định rủi ro ban đầu.",
      keyFactors: [
        "LBMA ghi nhận biên độ giao dịch 2.512 - 2.548 USD/oz (Khớp 100%).",
        "Chỉ số CPI Mỹ tháng 7 giảm 0.1% củng cố đà tăng giá vàng.",
      ],
      officialSources: [
        {
          name: "Reuters Commodities",
          url: "https://www.reuters.com/markets/commodities",
          date: "01/08/2026",
          quote: "Vàng vượt mốc 2.500 USD nhờ nhu cầu mạnh từ các NHTW Châu Á."
        },
        {
          name: "Kitco News",
          url: "https://www.kitco.com",
          date: "31/07/2026",
          quote: "Biên độ giao dịch tuần này được các quỹ ETFs duy trì ở mức 2.510 - 2.560."
        }
      ]
    },
    evidenceList: [
      "Chỉ số CPI Mỹ tháng 7 giảm 0.1% so với kỳ trước.",
      "Ngân hàng Trung ương mua ròng thêm 15 tấn vàng.",
    ],
  },
  {
    id: "2",
    title: "Lãi suất Fed sẽ cắt giảm 0.25% trong tháng tới",
    category: "Tài chính & Kinh tế",
    timeframe: "Tháng",
    createdDate: "15/07/2026",
    targetDate: "Hạn chót: Cuối tháng 8/2026",
    confidence: 80,
    description: "Các dữ liệu việc làm và CPI gần đây ủng hộ kịch bản hạ lãi suất nhẹ để hạ nhiệt chi phí vay vốn.",
    status: "pending",
    aiScore: 84,
    accuracyPercentage: 84,
    aiExplanation: "Polaris AI đánh giá khả năng xảy ra là 84%. Thị trường hợp đồng tương lai lãi suất Fed đang định giá 88% khả năng giảm 0.25%.",
    aiReasoning: {
      isCorrectStatus: "pending",
      accuracyScore: 84,
      reasonSummary: "ĐANG THEO DÕI & TÍCH CỰC. Chưa tới hạn chót họp Fed (cuối tháng 8/2026), nhưng chỉ số củng cố AI đang đạt 84%.",
      detailedAnalysis: "Các tín hiệu vĩ mô từ biên bản họp FOMC và bài phát biểu Jackson Hole cho thấy 88% nhà đầu tư đồng thuận về kịch bản hạ 25 điểm cơ bản.",
      keyFactors: [
        "Chủ tịch Fed đưa phát biểu ôn hòa hướng về nới lỏng tiền tệ.",
        "Tỷ lệ thất nghiệp Mỹ nhích nhẹ lên 4.1% khớp điều kiện hạ nhiệt.",
      ],
      officialSources: [
        {
          name: "Wall Street Journal",
          url: "https://www.wsj.com/economy/central-banking",
          date: "01/08/2026",
          quote: "Fed đang mở đường cho đợt cắt giảm lãi suất đầu tiên vào tháng 9."
        },
        {
          name: "CME FedWatch Tool",
          url: "https://www.cmegroup.com/markets/interest-rates/cme-fedwatch-tool.html",
          date: "01/08/2026",
          quote: "Thị trường hợp đồng tương lai định giá 88.5% khả năng giảm lãi suất 25 bps."
        }
      ]
    },
    evidenceList: [
      "Chủ tịch Fed có phát biểu ôn hòa tại hội nghị Jackson Hole.",
      "Tỷ lệ thất nghiệp Mỹ nhích nhẹ lên 4.1%.",
    ],
  },
  {
    id: "3",
    title: "Tăng trưởng GDP Việt Nam Quý 3/2026 đạt mốc 6.5%",
    category: "Vĩ mô & Địa chính trị",
    timeframe: "Kỳ",
    createdDate: "01/07/2026",
    targetDate: "Hạn chót: Kết thúc Quý 3/2026",
    confidence: 75,
    description: "Hoạt động xuất nhập khẩu phục hồi mạnh và giải ngân đầu tư công tăng tốc trong 6 tháng cuối năm.",
    status: "partial",
    aiScore: 78,
    accuracyPercentage: 78,
    aiExplanation: "Dự đoán ĐÚNG MỘT PHẦN: Xuất khẩu tăng trưởng 14%, tuy nhiên tăng trưởng ngành bán lẻ tiêu dùng trong nước còn chậm hơn so với kịch bản.",
    aiReasoning: {
      isCorrectStatus: "partial",
      accuracyScore: 78,
      reasonSummary: "CHÍNH XÁC MỘT PHẦN (78%). Xuất khẩu phục hồi mạnh đúng dự báo nhưng sức mua bán lẻ nội địa phục hồi chậm hơn kỳ vọng.",
      detailedAnalysis: "Tổng cục Thống kê ghi nhận tăng trưởng kim ngạch xuất khẩu đạt 14% (vượt mục tiêu), giải ngân đầu tư công đạt 42%. Tuy nhiên chỉ số bán lẻ tiêu dùng chỉ tăng 7.2%, dẫn đến tốc độ GDP tiệm cận 6.28%.",
      keyFactors: [
        "Kim ngạch xuất khẩu 7 tháng đạt 226 tỷ USD (+14%).",
        "Đầu tư công giải ngân tăng tốc nhưng tiêu dùng nội địa còn yếu.",
      ],
      officialSources: [
        {
          name: "Tổng cục Thống kê VN (GSO)",
          url: "https://www.gso.gov.vn",
          date: "29/07/2026",
          quote: "Báo cáo kinh tế xã hội 7 tháng đầu năm: Điểm sáng từ xuất nhập khẩu và FDI."
        },
        {
          name: "VnEconomy",
          url: "https://vneconomy.vn",
          date: "30/07/2026",
          quote: "Dự báo tăng trưởng GDP Quý 3 dao động ở mức 6.2% - 6.3% do tổng mức bán lẻ hàng hóa chưa bứt phá."
        }
      ]
    },
    evidenceList: [
      "Kim ngạch xuất khẩu 7 tháng đạt 226 tỷ USD.",
      "Đầu tư công giải ngân đạt 42% kế hoạch năm.",
    ],
  },
  {
    id: "5",
    title: "Giá dầu Brent giảm dưới 65 USD/thùng trong tháng 7",
    category: "Năng lượng & Hàng hóa",
    timeframe: "Tháng",
    createdDate: "01/07/2026",
    targetDate: "Hạn chót: 31/07/2026",
    confidence: 70,
    description: "Dự báo nguồn cung từ OPEC+ gia tăng làm sức ép dư cung đè nặng lên giá dầu ngắn hạn.",
    status: "incorrect",
    aiScore: 35,
    accuracyPercentage: 35,
    aiExplanation: "Dự đoán KHÔNG CHÍNH XÁC: Giá dầu Brent duy trì trên mốc 78 - 83 USD/thùng do căng thẳng địa chính trị và tồn kho giảm mạnh.",
    aiReasoning: {
      isCorrectStatus: "incorrect",
      accuracyScore: 35,
      reasonSummary: "DỰ ĐOÁN SAI (Độ chính xác chỉ 35%). Giá dầu thực tế dao động 78.5 - 83.2 USD/thùng, không thủng mốc 65 USD/thùng.",
      detailedAnalysis: "Lý do AI xác định Sai: Dự báo ban đầu chưa lường trước yếu tố căng thẳng vận tải biển qua eo biển Hormuz và việc tồn kho dầu thô Mỹ giảm kỷ lục 4.8 triệu thùng/tuần.",
      keyFactors: [
        "Tồn kho dầu thô Mỹ giảm mạnh 4.8 triệu thùng ngoài dự kiến.",
        "OPEC+ hoãn kế hoạch tăng sản lượng sang Quý 4.",
      ],
      officialSources: [
        {
          name: "Bloomberg Energy",
          url: "https://www.bloomberg.com/energy",
          date: "01/08/2026",
          quote: "Dầu Brent ổn định quanh mốc 80 USD do lo ngại nguồn cung từ Trung Đông."
        },
        {
          name: "S&P Global Platts",
          url: "https://www.spglobal.com/commodityinsights",
          date: "31/07/2026",
          quote: "Tồn kho nhiên liệu Mỹ giảm mạnh kỷ lục, nâng đỡ giá dầu toàn cầu."
        }
      ]
    },
    evidenceList: [
      "Tồn kho nhiên liệu toàn cầu giảm nhanh hơn dự báo.",
      "Rủi ro gián đoạn nguồn cung địa chính trị gia tăng.",
    ],
  },
  {
    id: "4",
    title: "Vốn hóa nhóm doanh nghiệp AI Agent tăng trưởng 35% năm 2026",
    category: "Công nghệ & AI",
    timeframe: "Năm",
    createdDate: "10/01/2026",
    targetDate: "Hạn chót: 31/12/2026",
    confidence: 90,
    description: "Sự bùng nổ của các mô hình AI đa thức và tự động hóa quy trình doanh nghiệp (RPA + LLM).",
    status: "pending",
    aiScore: 88,
    accuracyPercentage: 88,
    aiExplanation: "Polaris AI đánh giá xu hướng dài hạn cả năm có tiềm năng vượt kỳ vọng nhờ doanh thu doanh nghiệp từ AI tăng 45% YoY.",
    aiReasoning: {
      isCorrectStatus: "pending",
      accuracyScore: 88,
      reasonSummary: "ĐANG THEO DÕI DÀI HẠN (Độ củng cố 88%). Doanh thu mảng AI Cloud từ Big Tech đang tăng trưởng 45% YoY.",
      detailedAnalysis: "Báo cáo tài chính nửa đầu năm 2026 của Microsoft, Alphabet và Amazon cho thấy mảng phần mềm AI Agent đóng góp hơn 38% tăng trưởng doanh thu mới.",
      keyFactors: [
        "Doanh thu điện toán đám mây AI tăng mạnh ở Microsoft, Google, AWS.",
        "Tỷ lệ doanh nghiệp triển khai AI tăng từ 22% lên 41%.",
      ],
      officialSources: [
        {
          name: "Forbes Technology",
          url: "https://www.forbes.com/technology",
          date: "25/07/2026",
          quote: "AI Agents đang định hình lại chi tiêu doanh nghiệp, thúc đẩy doanh thu Cloud tăng 38%."
        },
        {
          name: "Gartner",
          url: "https://www.gartner.com/en/newsroom",
          date: "15/07/2026",
          quote: "Tỷ lệ ứng dụng AI tự động hóa trong doanh nghiệp Fortune 500 đã vượt qua mốc 40%."
        }
      ]
    },
    evidenceList: [
      "Doanh thu điện toán đám mây AI tăng mạnh ở Microsoft, Google, AWS.",
      "Tỷ lệ doanh nghiệp triển khai AI tăng từ 22% lên 41%.",
    ],
  },
];

export default function PredictionsPage() {
  const [predictions, setPredictions] = useState<PredictionData[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(true);

  // Khởi tạo dữ liệu từ localStorage khi load trang
  useEffect(() => {
    // Note: Changed key to 'polaris_predictions_v3' to force loading the new data with source URLs
    const saved = localStorage.getItem("polaris_predictions_v3");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPredictions(parsed);
        if (parsed.length > 0) setSelectedId(parsed[0].id);
      } catch (e) {
        console.error("Failed to parse predictions", e);
        setPredictions(defaultPredictions);
        setSelectedId(defaultPredictions[0].id);
      }
    } else {
      setPredictions(defaultPredictions);
      setSelectedId(defaultPredictions[0].id);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("polaris_predictions_v3", JSON.stringify(predictions));
    }
  }, [predictions, isLoaded]);

  const selectedPrediction = predictions.find((p) => p.id === selectedId) || null;

  const handleAddPrediction = (newPred: PredictionData) => {
    setPredictions([newPred, ...predictions]);
    setSelectedId(newPred.id);
  };

  if (!isLoaded) return null; // Avoid hydration mismatch

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-background border border-border/80 p-5 rounded-2xl shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              Quản lý Phân tích
            </span>
            <span className="text-xs text-muted-foreground">Phân loại: Tuần • Tháng • Kỳ • Năm</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
            Quản lý & Đánh giá Dự đoán
          </h2>
          <p className="text-muted-foreground mt-0.5 text-xs sm:text-sm">
            Tạo nhận định theo mốc thời gian và xem giải thích, căn cứ chi tiết được xác minh bởi Polaris AI.
          </p>
        </div>

        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="bg-foreground text-background px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold hover:bg-foreground/90 transition-all shadow-sm flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{isFormOpen ? "Ẩn form tạo" : "Tạo dự đoán mới"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          {isFormOpen && (
            <PredictionForm
              onAddPrediction={handleAddPrediction}
              onCancel={() => setIsFormOpen(false)}
            />
          )}

          <PredictionList
            predictions={predictions}
            selectedId={selectedId}
            onSelect={(id) => setSelectedId(id)}
            onOpenCreateForm={() => setIsFormOpen(!isFormOpen)}
            isFormOpen={isFormOpen}
          />
        </div>

        <div className="lg:col-span-7 sticky top-20">
          <PredictionAnalysis prediction={selectedPrediction} />
        </div>
      </div>
    </div>
  );
}
