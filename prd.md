# Product Requirements Document (PRD) - Polaris

## 1. Tổng quan sản phẩm (Product Overview)
**Polaris** là một ứng dụng "AI-first" chuyên về phân tích, dự đoán và quản lý tri thức. Khác với các công cụ ghi chú hay theo dõi thông thường, AI không chỉ là một công cụ chat phụ trợ mà đóng vai trò là "lớp thông minh" (Intelligence Layer) xuyên suốt mọi tính năng: từ việc đọc tin tức, hỗ trợ tạo dự đoán, phát hiện thiên kiến, phản biện, đến tổng hợp báo cáo. Thiết kế hệ thống nhắm tới việc phục vụ đa dạng đối tượng, từ cá nhân, nhóm nghiên cứu đến doanh nghiệp, đảm bảo tính bảo mật, khả năng mở rộng không giới hạn và hiệu năng cao.

## 2. Mục tiêu (Objectives)
- Xây dựng một nền tảng phân tích và dự đoán nơi AI tham gia vào mọi khâu của luồng công việc (workflow).
- Giúp người dùng nâng cao tư duy, phát hiện thiên kiến (bias) và cải thiện độ chính xác trong các dự đoán cá nhân/tổ chức.
- Cung cấp kiến trúc mở, cho phép dễ dàng mở rộng sang các lĩnh vực (Thị trường tài chính, Thể thao, Khoa học...) thông qua hệ thống Plugin và cấu hình linh hoạt.

## 3. Các tính năng cốt lõi (Core Features)

### 3.1. Trải nghiệm "AI-First" (Core Intelligence)
- **AI Ubiquity**: Mỗi màn hình (tin tức, dự đoán, báo cáo, thống kê) đều có AI đồng hành phân tích và tóm tắt. 
- **AI Memory (Trí nhớ dài hạn)**: AI lưu trữ ngữ cảnh toàn bộ các Dự đoán (Predictions), Tin tức (News) đã đọc, và Cuộc trò chuyện (Chats) trước đó để đảm bảo tính liền mạch và cá nhân hóa.
- **AI Provider Agnostic**: Hỗ trợ chuyển đổi linh hoạt giữa các nhà cung cấp AI (OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Grok) thông qua cấu hình hệ thống, không bị khóa vào một nhà cung cấp duy nhất (Vendor lock-in).
- **Proactive AI (Gợi ý chủ động)**:
  - **Auto-suggestion**: Gợi ý tạo dự đoán khi có tin tức hoặc sự kiện quan trọng.
  - **Conflict Detection**: Tự động cảnh báo khi các dự đoán mới mâu thuẫn với nhận định cũ.
  - **Bias Detection**: Theo dõi và chỉ ra các "thiên kiến" (ví dụ: thường xuyên lạc quan về thị trường Crypto) dựa trên lịch sử hoạt động.

### 3.2. Quản lý Dự đoán (Prediction Management) & Đánh giá (Evaluation)
- **Hệ thống đánh giá đa chiều**:
  - Không chỉ dừng ở Đúng/Sai/Đúng một phần.
  - Bao gồm các trạng thái: Chưa thể đánh giá, Thiếu dữ liệu, Đã hết thời hạn nhưng chưa có kết quả chính thức.
- **Tính minh bạch**: Mọi kết quả đánh giá (đặc biệt từ AI) phải đi kèm **Lý do**, **Nguồn tham khảo (Citation)**, **Thời điểm**, và **Mức độ tin cậy**.
- **AI không bịa đặt (No Hallucination)**: AI phải thừa nhận "Chưa đủ dữ liệu để kết luận" nếu thông tin không chắc chắn, phân định rạch ròi giữa Sự thật, Phân tích, và Dự đoán.

### 3.3. Tổ chức dữ liệu & Phân tích (Data & Analysis)
- **Semantic Search (Tìm kiếm ngữ nghĩa)**: Ô tìm kiếm toàn cục duy nhất. Hỗ trợ tìm kiếm theo ngữ nghĩa (ví dụ: gõ "Fed" có thể tìm ra "Lãi suất Mỹ", "Powell") xuyên suốt Tin tức, Dự đoán, Chat, Tag.
- **Hệ thống Smart Tag**: Tự động gợi ý tag theo ngữ cảnh và phân cấp (ví dụ: Fed → Mỹ → Lãi suất → USD).
- **Phân tích Đa phương tiện**: AI có khả năng đọc URL trang web, xử lý link YouTube (tóm tắt, phân tích), đọc tài liệu PDF (như báo cáo IMF, World Bank).
- **AI Visualization**: Tự động sinh Timeline (Dòng thời gian sự kiện) và Mindmap (Sơ đồ tư duy) để trực quan hóa mối quan hệ giữa các sự kiện.

### 3.4. Cấu trúc Workspace & Phân quyền
- Hỗ trợ 3 cấp độ Workspace: Cá nhân (Personal), Nhóm (Team), Doanh nghiệp (Enterprise).
- **Bảo mật & Quyền riêng tư mặc định**: Mọi dự đoán mặc định ở chế độ riêng tư (Private). Chế độ công khai (Public) chỉ được bật khi người dùng chủ động chọn (nếu có tính năng Cộng đồng sau này).

### 3.5. Báo cáo & Tiện ích (Reports & Utilities)
- **Báo cáo tự động hóa**:
  - **Daily Brief**: Tóm tắt buổi sáng (sự kiện quan trọng, dự đoán cần xem xét).
  - **Weekly/Monthly/Quarterly/Annual Report**: Báo cáo chi tiết định kỳ bao gồm Biểu đồ, Xu hướng, Accuracy, Forecast Score, Top/Worst Predictions.
- **Bookmark & Lưu trữ**: Đánh dấu tin tức, dự đoán, đoạn chat quan trọng. Tính năng AI Notebook lưu lại các highlight (giống NotebookLM).
- **Quản lý dữ liệu**: Hỗ trợ xuất dữ liệu (PDF, Excel, CSV) và cơ chế Backup/Restore (Export toàn bộ, Import lại).
- **Quản lý AI Prompts**: Hệ thống lưu trữ và quản lý prompts riêng biệt trong Admin (Research, Coach, Critic, Evaluation), không hard-code.

## 4. Bảng điều khiển Quản trị (Admin Panel)
Hệ thống Admin độc lập dành cho quản trị viên, bao gồm:
- Quản lý User (Khóa/Mở tài khoản, Phân quyền).
- Quản lý Nguồn tin (Bật/tắt các nguồn: Reuters, Bloomberg, Ngân hàng Nhà nước...).
- Quản lý AI Prompts, Danh mục, Thông báo hệ thống.
- Thống kê toàn hệ thống và xem Log lỗi.

## 5. Yêu cầu phi chức năng (Non-Functional Requirements)
- **Đa ngôn ngữ (i18n)**: Mặc định Tiếng Việt. Kiến trúc sẵn sàng hỗ trợ Tiếng Anh, Tiếng Nhật, Tiếng Hàn...
- **Hiệu năng (Performance)**: Tải trang < 2 giây (khi có cache), xử lý mượt mà hàng nghìn records/người dùng.
- **Kiểm thử (Testing)**: Yêu cầu Unit Test, Integration Test, API Test cho các luồng quan trọng.
- **Audit & Logging**: Hệ thống ghi nhận (Nhật ký hoạt động) toàn bộ thao tác (Đăng nhập, Tạo/Sửa dự đoán, Đánh giá của AI, Thay đổi cài đặt).
- **Theo dõi chi phí AI (Cost Tracking)**: Hiển thị số lượng API calls, số token đã sử dụng, ước tính chi phí, giới hạn (quota) theo ngày/tháng.
- **Khả năng mở rộng**: Tích hợp Feature Flag để bật/tắt module không cần deploy, kiến trúc Plugin sẵn sàng kết nối API bên thứ ba (Thời tiết, Chứng khoán, Google Calendar).
