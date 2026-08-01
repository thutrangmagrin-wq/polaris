import { TrendingUp, Clock, Award, Calendar } from "lucide-react";

export function StatsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Stat 1 */}
      <div className="bg-background border border-border p-5 rounded-2xl shadow-sm hover:border-border/80 transition-all flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tỉ lệ chính xác</p>
            <h4 className="text-3xl font-extrabold text-foreground mt-2">78.5%</h4>
          </div>
          <div className="p-2.5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-xs">
          <span className="text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
            +5.2% tháng này
          </span>
          <span className="text-muted-foreground">Đã kiểm chứng 34 dự đoán</span>
        </div>
      </div>

      {/* Stat 2 */}
      <div className="bg-background border border-border p-5 rounded-2xl shadow-sm hover:border-border/80 transition-all flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Dự đoán đang theo dõi</p>
            <h4 className="text-3xl font-extrabold text-foreground mt-2">12</h4>
          </div>
          <div className="p-2.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-border/50 flex items-center gap-2 text-[11px]">
          <span className="px-2 py-0.5 bg-muted rounded font-medium text-foreground">3 Tuần</span>
          <span className="px-2 py-0.5 bg-muted rounded font-medium text-foreground">4 Tháng</span>
          <span className="px-2 py-0.5 bg-muted rounded font-medium text-foreground">3 Kỳ</span>
          <span className="px-2 py-0.5 bg-muted rounded font-medium text-foreground">2 Năm</span>
        </div>
      </div>

      {/* Stat 3 */}
      <div className="bg-background border border-border p-5 rounded-2xl shadow-sm hover:border-border/80 transition-all flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Điểm số AI Forecast</p>
            <h4 className="text-3xl font-extrabold text-foreground mt-2">
              8.4<span className="text-sm font-normal text-muted-foreground"> /10</span>
            </h4>
          </div>
          <div className="p-2.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl">
            <Award className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-xs">
          <span className="text-foreground font-semibold">Xếp hạng: Chuyên gia</span>
          <span className="text-muted-foreground">Top 5% người dự báo</span>
        </div>
      </div>
    </div>
  );
}
