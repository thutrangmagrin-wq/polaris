"use client";

import { useState } from "react";
import { Sparkles, Send, Bot, User, ArrowRight, RefreshCw, MessageSquare } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  timeframe?: "Tuần" | "Tháng" | "Kỳ" | "Năm";
  suggestion?: string;
}

export function AIChat() {
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "ai",
      text: "Xin chào! Tôi là Polaris AI - Trợ lý phân tích & dự đoán tri thức. Bạn muốn hỏi về xu hướng thị trường, dự đoán theo tuần/tháng/kỳ/năm hay phân tích tin tức nào hôm nay?",
      timestamp: "12:00",
    },
  ]);

  const quickPrompts = [
    { label: "Dự đoán giá Vàng tuần này", timeframe: "Tuần" },
    { label: "Xu hướng lãi suất Fed tháng tới", timeframe: "Tháng" },
    { label: "Tăng trưởng GDP Quý 3/2026", timeframe: "Kỳ" },
    { label: "Dự báo công nghệ AI 2026", timeframe: "Năm" },
  ];

  const handleSend = (textToSend?: string, timeframeHint?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    // Simulate AI response calculation
    setTimeout(() => {
      let aiText = `Dựa trên dữ liệu tài chính & tin tức vĩ mô mới nhất: Dữ liệu dự đoán cho "${query}" có xác suất xảy ra là 76%. Các chỉ số tín hiệu ngắn hạn đang tích cực.`;
      
      if (query.toLowerCase().includes("vàng") || query.toLowerCase().includes("gold")) {
        aiText = `[Dự đoán Theo Tuần] Xu hướng Giá Vàng tuần này dự báo biến động trong biên độ 2.510 - 2.560 USD/oz. Động lực chính từ áp lực lạm phát Mỹ hạ nhiệt và nhu cầu trú ẩn an toàn.`;
      } else if (query.toLowerCase().includes("lãi suất") || query.toLowerCase().includes("fed")) {
        aiText = `[Dự đoán Theo Tháng] Khả năng Fed cắt giảm 0.25% lãi suất trong tháng tới đạt 82%. Báo cáo việc làm và chỉ số CPI gần đây củng cố kịch bản hạ lãi suất mềm.`;
      } else if (query.toLowerCase().includes("gdp") || query.toLowerCase().includes("quý")) {
        aiText = `[Dự đoán Theo Kỳ/Quý] Tăng trưởng GDP Quý 3 dự kiến đạt mốc 6.5%. Nhóm ngành xuất khẩu và sản xuất công nghiệp đang có tốc độ phục hồi nhanh vượt kỳ vọng.`;
      } else if (query.toLowerCase().includes("năm") || query.toLowerCase().includes("2026")) {
        aiText = `[Dự đoán Theo Năm] Thị trường AI năm 2026 tiếp tục tăng trưởng kép 34%. Các ứng dụng AI Agent doanh nghiệp và chip xử lý thế hệ mới sẽ đóng vai trò dẫn dắt chính.`;
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestion: "Bạn có muốn lưu nhận định này thành một Dự đoán để theo dõi không?",
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="bg-background border border-border/80 rounded-2xl shadow-md overflow-hidden flex flex-col h-[460px]">
      {/* Header Chat */}
      <div className="p-4 border-b border-border bg-muted/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-foreground text-sm">Hỏi đáp & Trợ lý AI</h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
                Sẵn sàng
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Phân tích tin tức & dự báo đa mốc thời gian (Tuần / Tháng / Kỳ / Năm)</p>
          </div>
        </div>

        <button
          onClick={() => setMessages([messages[0]])}
          className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors text-xs flex items-center gap-1"
          title="Xóa trò chuyện"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Làm mới</span>
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-transparent via-muted/5 to-muted/10">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.sender === "user"
                  ? "bg-foreground text-background"
                  : "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-sm"
              }`}
            >
              {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`max-w-[80%] space-y-1.5 ${msg.sender === "user" ? "text-right" : "text-left"}`}>
              <div
                className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-foreground text-background rounded-tr-none font-medium shadow-sm"
                    : "bg-background border border-border text-foreground rounded-tl-none shadow-sm"
                }`}
              >
                {msg.text}
              </div>

              {msg.suggestion && (
                <div className="mt-2 p-2.5 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/50 rounded-xl text-xs flex items-center justify-between text-blue-700 dark:text-blue-300">
                  <span>💡 {msg.suggestion}</span>
                  <a
                    href="/predictions"
                    className="ml-2 font-semibold underline hover:text-blue-900 dark:hover:text-blue-100 flex items-center gap-1 shrink-0"
                  >
                    Tạo ngay <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              )}

              <p className="text-[10px] text-muted-foreground px-1">{msg.timestamp}</p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3 items-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3 bg-background border border-border rounded-2xl rounded-tl-none text-xs text-muted-foreground flex items-center gap-2 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"></div>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:0.4s]"></div>
              <span>Polaris AI đang phân tích dữ liệu...</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Suggestions Chips */}
      <div className="px-4 py-2 bg-muted/20 border-t border-border/50 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-[11px] font-semibold text-muted-foreground shrink-0 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-blue-500" /> Gợi ý:
        </span>
        {quickPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p.label, p.timeframe)}
            className="px-2.5 py-1 text-xs font-medium bg-background hover:bg-muted border border-border/60 rounded-full text-foreground whitespace-nowrap transition-colors flex items-center gap-1.5 shadow-2xs"
          >
            <span>{p.label}</span>
            <span className="text-[9px] px-1 py-0.2 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 rounded font-bold">
              {p.timeframe}
            </span>
          </button>
        ))}
      </div>

      {/* Chat Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-background border-t border-border flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nhập câu hỏi hoặc nhận định dự đoán (vd: Giá xăng tuần tới thế nào?)..."
          className="flex-1 px-4 py-2.5 text-sm bg-muted/30 border border-border/70 rounded-xl focus:bg-background focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
        />
        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          className="px-4 py-2.5 bg-foreground text-background hover:bg-foreground/90 disabled:opacity-50 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 shadow-sm shrink-0"
        >
          <span>Gửi</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
