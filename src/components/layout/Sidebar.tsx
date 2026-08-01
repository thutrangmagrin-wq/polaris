import Link from "next/link";
import { LayoutDashboard, Newspaper, LineChart, Settings, User } from "lucide-react";

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-border bg-muted/30 flex flex-col h-full shrink-0">
      <div className="p-4 border-b border-border">
        <h1 className="text-xl font-bold text-foreground tracking-tight">Polaris</h1>
        <p className="text-xs text-muted-foreground mt-1">AI-First Forecasting</p>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <Link href="/" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg bg-background shadow-sm border border-border text-foreground">
          <LayoutDashboard className="w-4 h-4" />
          Trang chủ
        </Link>
        <Link href="/news" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors">
          <Newspaper className="w-4 h-4" />
          Tin tức
        </Link>
        <Link href="/predictions" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors">
          <LineChart className="w-4 h-4" />
          Dự đoán
        </Link>
      </nav>

      <div className="p-4 border-t border-border space-y-1">
        <Link href="/profile" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors">
          <User className="w-4 h-4" />
          Hồ sơ
        </Link>
        <Link href="/settings" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors">
          <Settings className="w-4 h-4" />
          Cài đặt
        </Link>
      </div>
    </aside>
  );
}
