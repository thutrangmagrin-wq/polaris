import { NextResponse } from 'next/server';

// Định nghĩa interface cho request body
interface ChatRequest {
  message: string;
  context?: string; // Các dự đoán hoặc tin tức đang thảo luận
}

export async function POST(req: Request) {
  try {
    const body: ChatRequest = await req.json();
    const { message } = body;

    // Giả lập độ trễ của AI (1.5 giây)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock logic: Nếu người dùng hỏi bằng tiếng Anh -> trả lời tiếng Anh.
    const isEnglish = /^[A-Za-z0-9\s\?\,\.\!]+$/.test(message.substring(0, 20));

    let aiResponse = "";
    let citations: string[] = [];

    if (message.toLowerCase().includes("vàng") || message.toLowerCase().includes("gold")) {
      aiResponse = isEnglish 
        ? "Based on your recent predictions, you have a strong bias towards Gold. Current data from Bloomberg suggests it's stabilizing around $2500."
        : "Dựa trên 18 dự đoán gần nhất, bạn có xu hướng thiên kiến (bias) đánh giá rất tích cực về Vàng. Dữ liệu hiện tại cho thấy giá đang ổn định quanh mốc 2500 USD. Bạn có muốn xem lại luận điểm không?";
      citations = ["Bloomberg (01/08)", "Lịch sử dự đoán cá nhân"];
    } 
    else if (message.toLowerCase().includes("fed") || message.toLowerCase().includes("lãi suất")) {
      aiResponse = isEnglish
        ? "Fed just kept the interest rate unchanged. This aligns with your prediction from last month."
        : "Fed vừa quyết định giữ nguyên lãi suất trong kỳ họp tháng 8. Điều này **hoàn toàn khớp** với dự đoán bạn đã tạo vào tháng trước. Tôi đã tự động cập nhật trạng thái dự đoán của bạn thành 'Đúng'.";
      citations = ["Reuters", "Biên bản FOMC"];
    }
    else {
      aiResponse = isEnglish
        ? "I am Polaris AI. I have analyzed your request, but I need more specific data to formulate a prediction."
        : "Chào bạn, tôi là AI của Polaris. Theo nguyên tắc minh bạch, tôi chưa đủ dữ liệu để kết luận chắc chắn về vấn đề này. Bạn có thể cung cấp thêm nguồn tin không?";
    }

    return NextResponse.json({
      status: 'success',
      data: {
        role: 'assistant',
        content: aiResponse,
        citations: citations,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
