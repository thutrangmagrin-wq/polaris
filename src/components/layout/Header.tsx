"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Bell, LineChart, Home, Newspaper, Cpu, ChevronDown, Sparkles, ArrowRight, User, TrendingUp } from "lucide-react";
import { GlobalSearchModal } from "./GlobalSearchModal";

export function Header() {
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState("Gemini 3.6 Flash");
  const [isModelDropdownOpen, setIsModelDropdownOpen] = useState(false);

  const models = [
    { id: "gemini", name: "Gemini 3.6 Flash", provider: "Google AI", speed: "Rất nhanh", badge: "Mặc định" },
    { id: "claude", name: "Claude 3.5 Sonnet", provider: "Anthropic", speed: "Sâu sắc", badge: "Phân tích" },
    { id: "gpt4o", name: "GPT-4o", provider: "OpenAI", speed: "Cân bằng", badge: "Pro" },
    { id: "deepseek", name: "DeepSeek-R1", provider: "DeepSeek", speed: "Phản biện", badge: "Reasoning" },
  ];

  const normalizedPath = pathname ? pathname.replace(/^\/[a-z]{2}(\/|$)/, "/") : "/";
  const isHomeActive = normalizedPath === "/" || normalizedPath === "";
  const isPredictionsActive = normalizedPath.startsWith("/predictions");
  const isNewsActive = normalizedPath.startsWith("/news");
  const isMarketActive = normalizedPath.startsWith("/market-analysis");

  const navItems = [
    { href: "/", label: "Trang chủ", icon: Home, isActive: isHomeActive },
    { href: "/predictions", label: "Dự đoán AI", icon: LineChart, isActive: isPredictionsActive },
    { href: "/news", label: "Tin tức", icon: Newspaper, isActive: isNewsActive },
    { href: "/market-analysis", label: "Thị trường", icon: TrendingUp, isActive: isMarketActive },
  ];

  return (
    <>
      <header className="h-16 border-b border-border bg-background/95 backdrop-blur-md flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30 shrink-0 shadow-xs">
        {/* Left Section: Brand Logo & Navigation Tabs */}
        <div className="flex items-center gap-4 sm:gap-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 text-white flex items-center justify-center font-black text-xl shadow-md group-hover:scale-105 transition-transform">
              P
            </div>
            <div className="flex flex-col hidden sm:flex">
              <span className="font-extrabold text-base tracking-tight text-foreground leading-none">Polaris</span>
              <span className="text-[10px] text-muted-foreground font-semibold leading-tight">AI Forecasting Platform</span>
            </div>
          </Link>

          {/* Navigation Pill Router Tabs: Trang chủ, Dự đoán & Tin tức */}
          <nav className="flex items-center gap-1 bg-muted/50 p-1 rounded-xl border border-border/60">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 text-xs font-extrabold rounded-lg transition-all ${
                    item.isActive
                      ? "bg-background text-foreground shadow-xs border border-border/80"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-blue-500" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Section: Model Selector, Search & Profile Avatar */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* AI Model Switcher Dropdown */}
          <div className="relative hidden lg:block">
            <button
              onClick={() => setIsModelDropdownOpen(!isModelDropdownOpen)}
              className="px-3 py-1.5 bg-muted/40 border border-border/70 hover:border-border rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-2xs"
            >
              <Cpu className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-foreground">{selectedModel}</span>
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            </button>

            {isModelDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-background border border-border rounded-2xl shadow-xl p-2 z-50 space-y-1 animate-in fade-in zoom-in-95 duration-100">
                <div className="px-3 py-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border/50">
                  Chọn Mô hình AI
                </div>
                {models.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setSelectedModel(m.name);
                      setIsModelDropdownOpen(false);
                    }}
                    className={`w-full text-left p-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      selectedModel === m.name
                        ? "bg-muted text-foreground font-bold"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    }`}
                  >
                    <div>
                      <p className="leading-tight">{m.name}</p>
                      <p className="text-[10px] text-muted-foreground/70">{m.provider} • {m.speed}</p>
                    </div>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold">
                      {m.badge}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Search Input Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="px-3 py-1.5 text-xs bg-muted/40 border border-border/70 rounded-xl text-muted-foreground hover:bg-background hover:text-foreground transition-all flex items-center gap-2 shadow-2xs"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline-block font-medium">Tìm kiếm...</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 bg-background border border-border rounded text-[10px] font-mono text-muted-foreground">
              ⌘K
            </kbd>
          </button>

          {/* User Profile Avatar */}
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
            AI
          </div>
        </div>
      </header>

      {/* Global Search Modal Overlay */}
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
