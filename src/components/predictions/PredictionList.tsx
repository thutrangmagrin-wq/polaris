"use client";

import { useState } from "react";
import { PredictionData, TimeHorizon } from "./PredictionForm";
import { CheckCircle2, Clock, XCircle, AlertTriangle, ChevronRight, Plus, Search, Filter } from "lucide-react";

interface PredictionListProps {
  predictions: PredictionData[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onOpenCreateForm: () => void;
  isFormOpen: boolean;
}

export function PredictionList({
  predictions,
  selectedId,
  onSelect,
  onOpenCreateForm,
  isFormOpen,
}: PredictionListProps) {
  const [filterTimeframe, setFilterTimeframe] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = predictions.filter((p) => {
    const matchesTimeframe =
      filterTimeframe === "all" || p.timeframe.toLowerCase() === filterTimeframe.toLowerCase();
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTimeframe && matchesSearch;
  });

  const getStatusBadge = (status: PredictionData["status"]) => {
    switch (status) {
      case "correct":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
            <CheckCircle2 className="w-3 h-3" /> Đúng
          </span>
        );
      case "partial":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            <AlertTriangle className="w-3 h-3" /> Đúng 1 phần
          </span>
        );
      case "incorrect":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
            <XCircle className="w-3 h-3" /> Sai
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <Clock className="w-3 h-3" /> Đang chờ
          </span>
        );
    }
  };

  return (
    <div className="space-y-3">
      {/* Top Header & Create Button */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-foreground text-base">Danh sách dự đoán</h3>
          <p className="text-xs text-muted-foreground">Bấm vào mục để xem giải thích từ AI</p>
        </div>

        <button
          onClick={onOpenCreateForm}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 ${
            isFormOpen
              ? "bg-muted text-foreground border border-border"
              : "bg-foreground text-background hover:bg-foreground/90"
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{isFormOpen ? "Đóng form" : "Tạo mới"}</span>
        </button>
      </div>

      {/* Time Horizon Filter Tabs: Ngày, Tuần, Tháng, Kỳ, Năm */}
      <div className="flex items-center gap-1 bg-muted/40 p-1 rounded-xl border border-border/60 overflow-x-auto no-scrollbar">
        {[
          { label: "Tất cả", value: "all" },
          { label: "Theo Ngày", value: "Ngày" },
          { label: "Theo Tuần", value: "Tuần" },
          { label: "Theo Tháng", value: "Tháng" },
          { label: "Theo Kỳ", value: "Kỳ" },
          { label: "Theo Năm", value: "Năm" },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilterTimeframe(tab.value)}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
              filterTimeframe === tab.value
                ? "bg-background text-foreground shadow-xs border border-border/80 font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Tìm tên nhận định..."
          className="w-full pl-8 pr-3 py-1.5 text-xs bg-background border border-border/70 rounded-xl focus:outline-none focus:ring-2 focus:ring-foreground/10"
        />
      </div>

      {/* Predictions Item List */}
      <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
        {filtered.length === 0 ? (
          <div className="p-8 text-center bg-background border border-border/60 rounded-2xl">
            <p className="text-xs text-muted-foreground">Không tìm thấy dự đoán nào phù hợp.</p>
          </div>
        ) : (
          filtered.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <div
                key={item.id}
                onClick={() => onSelect(item.id)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative group ${
                  isSelected
                    ? "bg-background border-blue-500 ring-2 ring-blue-500/20 shadow-sm"
                    : "bg-background border-border/70 hover:border-border hover:bg-muted/20"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      {getStatusBadge(item.status)}
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-muted text-muted-foreground border border-border/50">
                        {item.timeframe}
                      </span>
                      <span className="text-[10px] text-muted-foreground">{item.category}</span>
                    </div>

                    <h4 className="font-semibold text-sm text-foreground leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h4>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? "text-blue-600 translate-x-0.5" : "text-muted-foreground/40 group-hover:text-muted-foreground"
                    }`}
                  />
                </div>

                <div className="mt-2.5 pt-2 border-t border-border/40 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Tự tin: <strong className="text-foreground">{item.confidence}%</strong></span>
                  <span className="font-extrabold text-blue-600 dark:text-blue-400">
                    Độ chính xác AI: {item.accuracyPercentage || item.aiScore || 80}%
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
