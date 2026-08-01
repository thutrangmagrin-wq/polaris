import { ShieldAlert, BrainCircuit, Sparkles, TrendingUp, AlertTriangle } from "lucide-react";

export function AIBiasInsights() {
  return (
    <div className="bg-gradient-to-br from-amber-500/5 via-background to-background border border-amber-500/20 rounded-2xl p-5 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
              Phát hiện Thiên kiến & Bộ nhớ AI (Bias Radar)
            </h4>
            <p className="text-xs text-muted-foreground">Phân tích hành vi & nhận diện rủi ro tư duy</p>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
          Chỉ số Bias: Thấp (12%)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        {/* Insight 1 */}
        <div className="p-3 bg-background border border-border/60 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-foreground">
            <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-3.5 h-3.5" /> Thiên kiến Lạc quan (Optimism Bias)
            </span>
            <span className="text-[10px] text-muted-foreground">Mức độ: Nhẹ</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            75% các dự đoán mốc <span className="font-semibold text-foreground">Tháng & Kỳ</span> của bạn có xu hướng dự báo tăng giá. AI khuyến nghị bổ sung các kịch bản phòng ngừa rủi ro.
          </p>
        </div>

        {/* Insight 2 */}
        <div className="p-3 bg-background border border-border/60 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-foreground">
            <span className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
              <Sparkles className="w-3.5 h-3.5" /> Khung thời gian ưu chuộng
            </span>
            <span className="text-[10px] text-muted-foreground">Phân bổ chuẩn</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Bạn tập trung nhiều nhất ở mốc <span className="font-semibold text-foreground">Theo Tháng (50%)</span> và <span className="font-semibold text-foreground">Theo Tuần (30%)</span>. Đây là nhịp dự báo cân bằng tốt.
          </p>
        </div>
      </div>
    </div>
  );
}
