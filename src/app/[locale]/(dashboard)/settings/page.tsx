"use client";

import { useState } from "react";
import { Settings, Key, Globe, Shield, Download, Check, Save } from "lucide-react";

export default function SettingsPage() {
  const [geminiKey, setGeminiKey] = useState("************************");
  const [openaiKey, setOpenaiKey] = useState("");
  const [language, setLanguage] = useState("vi");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExportData = () => {
    const data = {
      user: "Polaris Forecaster Pro",
      exportedAt: new Date().toISOString(),
      predictionsCount: 12,
      accuracyRate: "78.5%",
    };
    const jsonStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonStr);
    downloadAnchor.setAttribute("download", `polaris_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-10">
      <div className="bg-background border border-border/80 p-5 rounded-2xl shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-foreground text-background rounded-xl">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-foreground">Cài đặt & Cấu hình Hệ thống</h2>
            <p className="text-xs text-muted-foreground">Quản lý API Key, Ngôn ngữ, và Dữ liệu cá nhân</p>
          </div>
        </div>

        {saved && (
          <span className="px-3 py-1 bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-bold rounded-xl border border-green-500/20 flex items-center gap-1">
            <Check className="w-3.5 h-3.5" /> Đã lưu thay đổi
          </span>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: AI Provider Keys */}
        <div className="bg-background border border-border rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Key className="w-4 h-4 text-blue-500" />
            <h3 className="font-bold text-foreground text-base">Cấu hình AI Provider API Keys</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-foreground mb-1">Google Gemini API Key</label>
              <input
                type="password"
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-muted/30 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-foreground/10"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-foreground mb-1">OpenAI API Key (Tùy chọn)</label>
              <input
                type="password"
                value={openaiKey}
                onChange={(e) => setOpenaiKey(e.target.value)}
                placeholder="sk-proj-..."
                className="w-full px-3.5 py-2 text-sm bg-muted/30 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-foreground/10"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Regional & Language */}
        <div className="bg-background border border-border rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Globe className="w-4 h-4 text-amber-500" />
            <h3 className="font-bold text-foreground text-base">Ngôn ngữ & Hiển thị</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-foreground mb-1">Ngôn ngữ giao diện</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-muted/30 border border-border rounded-xl focus:outline-none"
              >
                <option value="vi">🇻🇳 Tiếng Việt (Mặc định)</option>
                <option value="en">🇺🇸 English</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-foreground mb-1">Chế độ Quyền riêng tư</label>
              <select className="w-full px-3 py-2 text-xs bg-muted/30 border border-border rounded-xl focus:outline-none">
                <option value="private">🔒 Mặc định Riêng tư (Private)</option>
                <option value="public">🌐 Công khai (Public Profile)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Data Export & Backup */}
        <div className="bg-background border border-border rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Shield className="w-4 h-4 text-green-500" />
            <h3 className="font-bold text-foreground text-base">Xuất Dữ Liệu & Sao Lưu (Data Export)</h3>
          </div>

          <p className="text-xs text-muted-foreground">
            Tải về toàn bộ lịch sử dự đoán, báo cáo và đoạn chat AI dưới định dạng tệp JSON.
          </p>

          <button
            type="button"
            onClick={handleExportData}
            className="px-4 py-2 bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs rounded-xl border border-border/70 flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4 text-blue-500" />
            <span>Tải tệp Sao lưu (Backup JSON)</span>
          </button>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-foreground text-background font-bold text-xs rounded-xl hover:bg-foreground/90 transition-all shadow-sm flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Lưu cài đặt</span>
          </button>
        </div>
      </form>
    </div>
  );
}
