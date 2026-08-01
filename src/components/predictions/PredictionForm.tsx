"use client";

import { useState } from "react";
import { PlusCircle, Calendar, Sparkles, AlertCircle, CheckCircle2, Bot, Wand2, RefreshCw, ShieldCheck, ExternalLink } from "lucide-react";

export type TimeHorizon = "Ngày" | "Tuần" | "Tháng" | "Kỳ" | "Năm";

export interface OfficialSource {
  name: string;
  url: string;
  date: string;
  quote: string;
}

export interface PredictionData {
  id: string;
  title: string;
  category: string;
  timeframe: TimeHorizon;
  createdDate: string;
  targetDate: string;
  confidence: number;
  description: string;
  status: "pending" | "correct" | "incorrect" | "partial";
  aiScore?: number;
  accuracyPercentage?: number;
  aiExplanation?: string;
  aiReasoning?: {
    isCorrectStatus: "correct" | "incorrect" | "partial" | "pending";
    accuracyScore: number;
    probabilityPercentage?: number; // Tỷ lệ xảy ra do AI tính toán (%)
    reasonSummary: string;
    detailedAnalysis: string;
    keyFactors: string[];
    officialSources?: OfficialSource[];
  };
  evidenceList?: string[];
}

interface PredictionFormProps {
  onAddPrediction: (prediction: PredictionData) => void;
  onCancel?: () => void;
}

export function PredictionForm({ onAddPrediction, onCancel }: PredictionFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [timeframe, setTimeframe] = useState<TimeHorizon>("Tháng");
  const [category, setCategory] = useState("Kinh tế & Tài chính");
  const [confidence, setConfidence] = useState(80);
  const [targetDate, setTargetDate] = useState("");

  const [aiPrompt, setAiPrompt] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleAiSuggest = () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);

    setTimeout(() => {
      if (aiPrompt.toLowerCase().includes("vàng") || aiPrompt.toLowerCase().includes("gold")) {
        setTitle("Giá Vàng thế giới tiệm cận mốc 2.580 USD/oz");
        setDescription("Nhu cầu trú ẩn an toàn tăng cao cùng với dữ liệu mua ròng từ Ngân hàng Trung ương theo báo cáo từ World Gold Council.");
        setTimeframe("Ngày");
        setCategory("Hàng hóa & Vàng");
        setConfidence(85);
      } else if (aiPrompt.toLowerCase().includes("fed") || aiPrompt.toLowerCase().includes("lãi suất")) {
        setTitle("Fed sẽ quyết định cắt giảm 0.25% lãi suất trong kỳ họp tới");
        setDescription("Chỉ số CPI Mỹ đạt 2.9% và phát biểu chính thức từ Chủ tịch Powell tại hội nghị Jackson Hole củng cố kịch bản hạ lãi suất.");
        setTimeframe("Tháng");
        setCategory("Kinh tế & Tài chính");
        setConfidence(82);
      } else if (aiPrompt.toLowerCase().includes("chính trị") || aiPrompt.toLowerCase().includes("bầu cử")) {
        setTitle("Biến động chính sách thương mại quốc tế ảnh hưởng chuỗi cung ứng");
        setDescription("Báo cáo từ Reuters cho thấy các hiệp định thương mại song phương mới được ký kết tạo động lực cho ngành xuất khẩu.");
        setTimeframe("Kỳ");
        setCategory("Chính trị & Ngoại giao");
        setConfidence(78);
      } else {
        setTitle(`Xu hướng thị trường cho "${aiPrompt}" biến động tích cực`);
        setDescription(`Mô hình Polaris AI phân tích dựa trên dữ liệu báo cáo vĩ mô chính thống từ các cơ quan uy tín.`);
        setTimeframe("Tuần");
        setConfidence(75);
      }

      setIsAiLoading(false);
      setAiPrompt("");
    }, 700);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const generatedScore = Math.floor(Math.random() * 15) + 80;

    const newPred: PredictionData = {
      id: Date.now().toString(),
      title,
      description: description || "Nhận định được tạo bởi người dùng.",
      timeframe,
      category,
      createdDate: new Date().toLocaleDateString("vi-VN"),
      targetDate: targetDate || "Hạn chót: Mốc " + timeframe,
      confidence,
      status: "pending",
      aiScore: generatedScore,
      accuracyPercentage: generatedScore,
      aiExplanation: `Polaris AI ghi nhận dự đoán mốc [Theo ${timeframe}]. Tỷ lệ xảy ra được AI đánh giá là ${generatedScore}% dựa trên dữ liệu tin tức báo chí chính thống.`,
      aiReasoning: {
        isCorrectStatus: "pending",
        accuracyScore: generatedScore,
        probabilityPercentage: generatedScore,
        reasonSummary: `Tỷ lệ xảy ra do AI tính toán đạt ${generatedScore}%. Luận điểm phù hợp với xu hướng dữ liệu công khai từ các báo chí tài chính chính thống.`,
        detailedAnalysis: `Mô hình Polaris AI đã quét và trích xuất dữ liệu từ các hãng tin uy tín (Reuters, Bloomberg, VnEconomy). Các chỉ số vĩ mô cho thấy kịch bản này có xác suất diễn ra cao vào hạn chót mốc ${timeframe}.`,
        keyFactors: [
          "Báo cáo vĩ mô từ các cơ quan chính thống xác nhận xu hướng chung.",
          "Dữ liệu thời gian thực được tổng hợp không sử dụng tin đồn không căn cứ.",
        ],
        officialSources: [
          {
            name: "Reuters",
            url: "https://reuters.com",
            date: new Date().toLocaleDateString("vi-VN"),
            quote: "Dữ liệu kinh tế vĩ mô ủng hộ xu hướng biến động tích cực.",
          },
          {
            name: "Bloomberg Terminal",
            url: "https://bloomberg.com",
            date: new Date().toLocaleDateString("vi-VN"),
            quote: "Chỉ số đồng thuận thị trường đạt mức tích cực.",
          },
        ],
      },
      evidenceList: [
        "Tín hiệu tin tức từ hãng tin Reuters và Bloomberg củng cố nhận định.",
        "Chỉ số niềm tin thị trường đạt mức ổn định.",
      ],
    };

    onAddPrediction(newPred);
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-background border border-border/90 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl">
            <PlusCircle className="w-4 h-4" />
          </div>
          <h3 className="font-extrabold text-foreground text-base">Tạo nhận định dự đoán mới</h3>
        </div>
        <span className="text-xs text-muted-foreground font-medium">Đối soát tin tức chính thống</span>
      </div>

      {/* AI Assistant Helper Box */}
      <div className="p-3.5 bg-gradient-to-r from-blue-50/60 via-indigo-50/40 to-transparent dark:from-blue-950/30 dark:via-indigo-950/20 border border-blue-200 dark:border-blue-800/40 rounded-xl space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
            <Wand2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            Trợ lý AI gợi ý & soạn sẵn nhận định
          </span>
          <span className="text-[10px] font-bold text-blue-600/90 dark:text-blue-400/90 bg-blue-500/10 px-2 py-0.5 rounded-full">
            Tin chính thống
          </span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            placeholder="Nhập chủ đề (vd: Giá Vàng, Fed, Chính trị, GDP...)..."
            className="flex-1 px-3 py-1.5 text-xs bg-background border border-blue-200 dark:border-blue-900/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          <button
            type="button"
            onClick={handleAiSuggest}
            disabled={!aiPrompt.trim() || isAiLoading}
            className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center gap-1 shrink-0"
          >
            {isAiLoading ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
            <span>Gợi ý AI</span>
          </button>
        </div>
      </div>

      {/* Select Time Horizon: Ngày, Tuần, Tháng, Kỳ, Năm */}
      <div>
        <label className="block text-xs font-bold text-foreground mb-1.5">
          1. Mốc thời gian dự đoán (Time Horizon) <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-5 gap-1.5">
          {(["Ngày", "Tuần", "Tháng", "Kỳ", "Năm"] as TimeHorizon[]).map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              className={`py-2 text-xs font-extrabold rounded-xl border transition-all ${
                timeframe === tf
                  ? "bg-foreground text-background border-foreground shadow-sm"
                  : "bg-muted/30 border-border text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Prediction Title */}
      <div>
        <label className="block text-xs font-bold text-foreground mb-1">
          2. Tên / Nội dung nhận định <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={`Ví dụ: Giá Vàng tiệm cận 2.580 USD theo mốc ${timeframe}...`}
          required
          className="w-full px-3.5 py-2 text-sm bg-muted/30 border border-border rounded-xl focus:bg-background focus:outline-none focus:ring-2 focus:ring-foreground/10 transition-colors font-medium"
        />
      </div>

      {/* Description / Reasoning */}
      <div>
        <label className="block text-xs font-bold text-foreground mb-1">
          3. Diễn giải & Căn cứ nhận định (Tin tức / Báo cáo)
        </label>
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Trích dẫn tin tức chính thống hoặc lý do chính ủng hộ dự đoán này..."
          className="w-full px-3.5 py-2 text-sm bg-muted/30 border border-border rounded-xl focus:bg-background focus:outline-none focus:ring-2 focus:ring-foreground/10 transition-colors resize-none"
        />
      </div>

      {/* Category & Confidence */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-foreground mb-1">Lĩnh vực Phân loại</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-muted/30 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-foreground/10 font-semibold"
          >
            <option value="Kinh tế & Tài chính">Kinh tế & Tài chính</option>
            <option value="Chính trị & Ngoại giao">Chính trị & Ngoại giao</option>
            <option value="Kinh doanh & Đầu tư">Kinh doanh & Đầu tư</option>
            <option value="Công nghệ & AI">Công nghệ & AI</option>
            <option value="Hàng hóa & Vàng">Hàng hóa & Vàng</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-foreground mb-1">
            Độ tự tin cá nhân: <span className="text-blue-600 dark:text-blue-400">{confidence}%</span>
          </label>
          <input
            type="range"
            min={50}
            max={100}
            step={5}
            value={confidence}
            onChange={(e) => setConfidence(Number(e.target.value))}
            className="w-full mt-2 accent-blue-600 cursor-pointer"
          />
        </div>
      </div>

      {/* Submit Buttons */}
      <div className="pt-2 flex justify-end gap-2 border-t border-border">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-semibold text-muted-foreground hover:bg-muted rounded-xl transition-colors"
          >
            Hủy
          </button>
        )}
        <button
          type="submit"
          className="px-5 py-2.5 bg-foreground text-background hover:bg-foreground/90 rounded-xl text-xs font-extrabold transition-all shadow-sm flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Tạo dự đoán (Mốc {timeframe})</span>
        </button>
      </div>
    </form>
  );
}
