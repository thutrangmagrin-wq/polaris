"use client";

import { useState } from "react";
import { FileText, Download, Copy, Check, X, Sparkles, Calendar } from "lucide-react";

interface ReportGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReportGeneratorModal({ isOpen, onClose }: ReportGeneratorModalProps) {
  const [period, setPeriod] = useState<"Tuần" | "Tháng" | "Kỳ" | "Năm">("Tháng");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reportContent, setReportContent] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = () => {
    setIsGenerating(true);
    setReportContent(null);

    setTimeout(() => {
      const generated = `# Báo Cáo Phân Tích & Dự Báo Polaris (Theo ${period})
**Ngày khởi tạo:** ${new Date().toLocaleDateString("vi-VN")}
**Người thực hiện:** Polaris AI Engine v2.0

---

## 1. Tổng Quan Hiệu Suất (Accuracy Overview)
- **Tổng số nhận định đã theo dõi:** 12 dự đoán
- **Tỉ lệ chính xác:** 78.5%
- **Điểm số AI Forecast Score:** 8.4/10 (Top 5% Chuyên gia)

## 2. Phân Tích Chi Tiết Theo Mốc ${period}
- **Vốn hóa & Tài chính:** Đã ghi nhận 3 nhận định đúng về Giá Vàng và Lãi suất Fed.
- **Tín hiệu vĩ mô:** Áp lực lạm phát hạ nhiệt, hỗ trợ kịch bản hạ lãi suất từ các Ngân hàng Trung ương.

## 3. Khuyên Dùng & Định Hướng Tiếp Theo
- Tiếp tục theo dõi biến động chỉ số CPI tháng tới.
- Cân nhắc cân bằng tỷ trọng dự đoán giữa mốc ngắn hạn (Tuần) và mốc dài hạn (Năm).

---
*Báo cáo được tự động khởi tạo bởi Polaris AI Intelligence Layer.*`;

      setReportContent(generated);
      setIsGenerating(false);
    }, 800);
  };

  const handleCopy = () => {
    if (reportContent) {
      navigator.clipboard.writeText(reportContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-background border border-border w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 border-b border-border bg-muted/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-xl shadow-xs">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-base">Khởi tạo Báo cáo AI Định kỳ</h3>
              <p className="text-xs text-muted-foreground">Tổng hợp & xuất báo cáo phân tích theo mốc thời gian</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          {/* Period Selector */}
          <div>
            <label className="block text-xs font-bold text-foreground mb-2">Chọn mốc báo cáo (Report Horizon):</label>
            <div className="grid grid-cols-4 gap-2">
              {(["Tuần", "Tháng", "Kỳ", "Năm"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                    period === p
                      ? "bg-foreground text-background border-foreground shadow-sm"
                      : "bg-muted/30 border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Theo {p}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          {!reportContent && (
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-xs font-bold hover:opacity-95 transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isGenerating ? "Polaris AI đang tổng hợp..." : `Tạo báo cáo tổng hợp Theo ${period}`}</span>
            </button>
          )}

          {/* Generated Report Content Preview */}
          {reportContent && (
            <div className="space-y-3 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs font-bold text-muted-foreground border-b border-border pb-2">
                <span>Nội dung Báo cáo Markdown:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="px-3 py-1 bg-muted hover:bg-muted/80 text-foreground rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Đã chép" : "Sao chép"}</span>
                  </button>
                </div>
              </div>

              <pre className="p-4 bg-muted/30 border border-border/70 rounded-xl text-xs font-mono text-foreground whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
                {reportContent}
              </pre>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-muted/20 border-t border-border flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Báo cáo sẵn sàng để chia sẻ & lưu trữ</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-foreground text-background font-semibold rounded-xl hover:bg-foreground/90 transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
