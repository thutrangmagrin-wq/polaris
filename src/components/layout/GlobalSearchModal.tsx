"use client";

import { useEffect, useState } from "react";
import { Search, X, LineChart, Newspaper, MessageSquare, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery("");
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const mockPredictions = [
    { id: "1", title: "Giá Vàng thế giới biến động 2.510 - 2.560 USD/oz", type: "Dự đoán", timeframe: "Tuần", href: "/predictions" },
    { id: "2", title: "Lãi suất Fed cắt giảm 0.25% trong tháng tới", type: "Dự đoán", timeframe: "Tháng", href: "/predictions" },
    { id: "3", title: "Tăng trưởng GDP Quý 3/2026 đạt 6.5%", type: "Dự đoán", timeframe: "Kỳ", href: "/predictions" },
  ];

  const mockNews = [
    { id: "1", title: "Fed chuẩn bị họp định kỳ: Tín hiệu hạ lãi suất", type: "Tin tức", category: "Kinh tế Mỹ", href: "/" },
    { id: "2", title: "Tăng trưởng tín dụng 6 tháng đạt 6%", type: "Tin tức", category: "Việt Nam", href: "/" },
  ];

  const filteredPredictions = mockPredictions.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );
  const filteredNews = mockNews.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4 animate-in fade-in duration-150">
      <div
        className="bg-background border border-border/80 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 border-b border-border flex items-center gap-3 bg-muted/20">
          <Search className="w-5 h-5 text-blue-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm ngữ nghĩa (vd: Fed, Vàng, GDP, AI, tin tức...)..."
            className="w-full bg-transparent text-foreground placeholder:text-muted-foreground text-base focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 text-muted-foreground hover:text-foreground rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="px-2 py-1 bg-muted border border-border rounded-md text-[10px] font-mono text-muted-foreground shrink-0">
            ESC
          </kbd>
        </div>

        {/* Search Results List */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {/* Predictions Category */}
          {filteredPredictions.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                <LineChart className="w-3.5 h-3.5 text-blue-500" />
                <span>Dự đoán ({filteredPredictions.length})</span>
              </div>
              <div className="space-y-1">
                {filteredPredictions.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={onClose}
                    className="p-3 bg-background hover:bg-muted/40 border border-border/50 rounded-xl flex items-center justify-between group transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400">
                        {item.timeframe}
                      </span>
                      <span className="text-sm font-semibold text-foreground group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-blue-600 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* News Category */}
          {filteredNews.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                <Newspaper className="w-3.5 h-3.5 text-amber-500" />
                <span>Tin tức & Tín hiệu ({filteredNews.length})</span>
              </div>
              <div className="space-y-1">
                {filteredNews.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={onClose}
                    className="p-3 bg-background hover:bg-muted/40 border border-border/50 rounded-xl flex items-center justify-between group transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-muted text-muted-foreground">
                        {item.category}
                      </span>
                      <span className="text-sm font-semibold text-foreground group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-blue-600 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {filteredPredictions.length === 0 && filteredNews.length === 0 && (
            <div className="p-8 text-center space-y-2">
              <Sparkles className="w-8 h-8 text-muted-foreground/40 mx-auto" />
              <p className="text-sm font-medium text-foreground">Không tìm thấy kết quả cho "{query}"</p>
              <p className="text-xs text-muted-foreground">Thử tìm bằng các từ khóa như: Fed, Vàng, GDP, AI...</p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-muted/20 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Sử dụng phím mũi tên để di chuyển • Enter để chọn</span>
          <span className="font-semibold text-foreground">Polaris Semantic Search v2.0</span>
        </div>
      </div>
    </div>
  );
}
