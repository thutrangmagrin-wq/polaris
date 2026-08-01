"use client";

import { useState } from "react";
import { AIChat } from "@/components/home/AIChat";
import { StatsOverview } from "@/components/home/StatsOverview";
import { NewsFeed } from "@/components/home/NewsFeed";
import { AIBiasInsights } from "@/components/home/AIBiasInsights";
import { ReportGeneratorModal } from "@/components/reports/ReportGeneratorModal";
import { Sparkles, LineChart, FileText, ArrowRight, MessageSquareText, Newspaper, HelpCircle, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-10">
      {/* ---------------------------------------------------- */}
      {/* REDESIGNED HOME PAGE HEADER BANNER WITH NAVIGATION    */}
      {/* ---------------------------------------------------- */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-blue-800/40 relative overflow-hidden">
        {/* Subtle Glow Decorator */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-blue-500/20 text-blue-300 border border-blue-400/30">
                ✨ Polaris v2.0 • AI-First Platform
              </span>
              <span className="text-xs text-blue-200/70 font-medium">Trang chủ: Tin nổi bật, Giải trí & Hỏi đáp AI</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
              Tin Quan Trọng, Giải Trí & Hỏi Đáp AI
            </h1>

            <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed">
              Xem tin quan trọng nhiều người quan tâm, giải trí & công nghệ — hỏi đáp trực tiếp với Polaris AI và quản lý dự đoán.
            </p>
          </div>

          {/* Quick Action Navigation Buttons */}
          <div className="flex items-center gap-3 w-full md:w-auto shrink-0 flex-wrap sm:flex-nowrap">
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="flex-1 md:flex-none px-4 py-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl text-xs font-bold transition-all border border-white/20 flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <FileText className="w-4 h-4 text-blue-400" />
              <span>Tạo báo cáo</span>
            </button>

            {/* Nút Chuyển Qua Trang Dự Đoán */}
            <Link
              href="/predictions"
              className="flex-1 md:flex-none px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-2xl text-xs font-black transition-all shadow-lg flex items-center justify-center gap-2.5 group"
            >
              <LineChart className="w-4 h-4" />
              <span>Chuyển qua trang Dự đoán</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Summary Section */}
      <StatsOverview />

      {/* ---------------------------------------------------- */}
      {/* MAIN CONTENT SECTION: AI Q&A ASSISTANT & MARKET NEWS */}
      {/* ---------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 cols: Hỏi Đáp AI Section */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-500/10 rounded-xl text-blue-600 dark:text-blue-400 border border-blue-500/20">
                <MessageSquareText className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-foreground text-base leading-snug">
                  Hỏi Đáp với Polaris AI
                </h3>
                <p className="text-[11px] text-muted-foreground">Đặt câu hỏi vĩ mô hoặc phân tích xu hướng</p>
              </div>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold border border-blue-500/20">
              Trực tuyến 24/7
            </span>
          </div>

          {/* AI Chat Box */}
          <AIChat />
        </div>

        {/* Right 5 cols: Market News & AI Signals */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <Newspaper className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-foreground text-base leading-snug">
                  Tin nổi bật & Giải trí
                </h3>
                <p className="text-[11px] text-muted-foreground">Tin quan trọng nhiều người quan tâm</p>
              </div>
            </div>

            {/* Nút Xem Tất Cả chuyển sang trang News */}
            <Link
              href="/news"
              className="text-xs font-extrabold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 bg-blue-500/10 px-3 py-1.5 rounded-xl border border-blue-500/20"
            >
              <span>Xem tất cả</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <NewsFeed />
        </div>
      </div>

      {/* AI Bias & Memory Insights Panel */}
      <AIBiasInsights />

      {/* Bottom Jump Card to Predictions Page */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-background border border-border/90 p-6 rounded-2xl shadow-sm flex flex-col justify-between gap-4 relative overflow-hidden group/card hover:border-blue-500/50 transition-colors">
          <div className="flex items-start gap-4 z-10">
            <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-600 dark:text-blue-400 border border-blue-500/20 shrink-0">
              <LineChart className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-foreground text-base">Quản lý Dự đoán AI</h4>
              <p className="text-xs text-muted-foreground mt-1">
                Xem độ chính xác % do AI tính toán (Đúng/Sai) và lý do chi tiết cho các dự đoán của bạn.
              </p>
            </div>
          </div>
          <Link
            href="/predictions"
            className="w-full py-2.5 bg-foreground text-background hover:bg-foreground/90 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 z-10 group"
          >
            <span>Đến trang Dự đoán</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="bg-background border border-border/90 p-6 rounded-2xl shadow-sm flex flex-col justify-between gap-4 relative overflow-hidden group/card hover:border-emerald-500/50 transition-colors">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-emerald-500/5 rounded-full blur-2xl group-hover/card:bg-emerald-500/10 transition-colors"></div>
          <div className="flex items-start gap-4 z-10">
            <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-foreground text-base">Phân tích Tương lai Thị trường</h4>
              <p className="text-xs text-muted-foreground mt-1">
                Báo cáo vĩ mô, dự báo tài chính được tổng hợp từ các nguồn báo cáo đáng tin cậy.
              </p>
            </div>
          </div>
          <Link
            href="/market-analysis"
            className="w-full py-2.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 z-10 group"
          >
            <span>Xem Phân tích Thị trường</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Report Generator Modal */}
      <ReportGeneratorModal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} />
    </div>
  );
}
