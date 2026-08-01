import { User, Award, TrendingUp, ShieldCheck, Clock, CheckCircle2, Star } from "lucide-react";

export default function ProfilePage() {
  const auditLogs = [
    { id: "1", action: "Tạo dự đoán mới theo mốc [Tuần]: Giá Vàng 2.510 - 2.560 USD", time: "Hôm nay, 10:15" },
    { id: "2", action: "Polaris AI xác minh ĐÚNG 100% dự đoán Lãi suất ECB", time: "Hôm qua, 16:30" },
    { id: "3", action: "Khởi tạo Báo cáo AI Phân tích Theo Tháng", time: "2 ngày trước" },
    { id: "4", action: "Đã cập nhật cấu hình API Key Google Gemini", time: "3 ngày trước" },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      {/* Header Profile Card */}
      <div className="bg-background border border-border rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-extrabold text-2xl shadow-md shrink-0">
          PF
        </div>

        <div className="space-y-1 text-center sm:text-left flex-1">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h2 className="text-2xl font-extrabold text-foreground">Polaris User</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              Pro Forecaster
            </span>
          </div>
          <p className="text-xs text-muted-foreground">Thành viên từ tháng 1/2026 • Chuyên gia dự báo vĩ mô & tài chính</p>

          <div className="pt-2 flex items-center justify-center sm:justify-start gap-4 text-xs font-semibold">
            <span className="text-green-600 dark:text-green-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 78.5% Chính xác
            </span>
            <span className="text-blue-600 dark:text-blue-400 flex items-center gap-1">
              <Star className="w-3.5 h-3.5" /> 8.4/10 AI Score
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Accuracy breakdown & Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Horizon Accuracy Breakdown */}
        <div className="bg-background border border-border rounded-2xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-500" />
            Độ chính xác theo mốc thời gian
          </h3>

          <div className="space-y-2.5 pt-1">
            {[
              { label: "Theo Tuần", rate: 85, color: "bg-blue-500" },
              { label: "Theo Tháng", rate: 80, color: "bg-indigo-500" },
              { label: "Theo Kỳ (Quý)", rate: 75, color: "bg-purple-500" },
              { label: "Theo Năm", rate: 90, color: "bg-green-500" },
            ].map((h) => (
              <div key={h.label} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-muted-foreground">{h.label}</span>
                  <span className="text-foreground">{h.rate}%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                  <div className={`${h.color} h-full rounded-full`} style={{ width: `${h.rate}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Earned Badges */}
        <div className="bg-background border border-border rounded-2xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            Huy hiệu & Danh hiệu đạt được
          </h3>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="p-3 bg-muted/30 border border-border/60 rounded-xl space-y-1">
              <span className="text-xs font-bold text-foreground block">Top 5% Predictor</span>
              <p className="text-[10px] text-muted-foreground">Xếp hạng cao nhất hệ thống tháng này.</p>
            </div>
            <div className="p-3 bg-muted/30 border border-border/60 rounded-xl space-y-1">
              <span className="text-xs font-bold text-foreground block">Bias-Free Analyst</span>
              <p className="text-[10px] text-muted-foreground">Chỉ số thiên kiến tư duy &lt; 15%.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Log */}
      <div className="bg-background border border-border rounded-2xl p-5 shadow-sm space-y-3">
        <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          Nhật ký hoạt động (Audit Log)
        </h3>

        <div className="divide-y divide-border/60">
          {auditLogs.map((log) => (
            <div key={log.id} className="py-2.5 flex items-center justify-between text-xs">
              <span className="text-foreground font-medium">{log.action}</span>
              <span className="text-muted-foreground shrink-0">{log.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
