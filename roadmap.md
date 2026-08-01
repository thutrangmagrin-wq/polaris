# Development Roadmap - Polaris

Lộ trình phát triển được chia thành 3 giai đoạn rõ rệt, từ một ứng dụng MVP cốt lõi đến một nền tảng SaaS quy mô doanh nghiệp. Việc chia giai đoạn này giúp đảm bảo ra mắt sản phẩm nhanh chóng, nhận phản hồi sớm, và giảm thiểu rủi ro phải đập bỏ xây lại kiến trúc sau này.

## Giai đoạn 1 – MVP (Minimum Viable Product)
**Mục tiêu**: Chứng minh khái niệm "AI-First Forecasting". Cung cấp giá trị cốt lõi nhất cho người dùng cá nhân.
- **Tính năng**:
  - Đăng nhập (Authentication qua Supabase).
  - Trang chủ tin tức (Phân tách Quốc tế / Việt Nam).
  - Giao diện người dùng 100% Tiếng Việt (chuẩn bị sẵn cấu trúc i18n).
  - AI Chat (Hỗ trợ phân tích cơ bản).
  - Tạo và quản lý dự đoán (Riêng tư mặc định).
  - AI phản biện và AI đánh giá dự đoán (Đúng/Sai/Thiếu dữ liệu...).
  - Lưu trữ và đồng bộ hóa bằng Supabase.
- **Admin**:
  - Quản lý User cơ bản.
  - Quản lý danh sách Nguồn tin tĩnh.

## Giai đoạn 2 – Professional
**Mục tiêu**: Trở thành công cụ phân tích sắc bén và tự động hóa cao cho Power Users, tập trung vào khả năng xử lý dữ liệu lớn và AI thông minh.
- **Tính năng**:
  - **Knowledge Graph & Semantic Search**: Tìm kiếm ngữ nghĩa toàn cục trên toàn bộ dữ liệu.
  - **AI Memory**: Trí nhớ dài hạn, phát hiện thiên kiến (Bias Detection) và mâu thuẫn (Conflict Detection).
  - **Thống kê nâng cao**: Dashboard cá nhân (Forecast Score, Accuracy).
  - **Báo cáo Tự động**: Báo cáo tuần/tháng/Daily Brief sinh bởi AI.
  - **Bookmark thông minh & Tag hệ thống**.
  - **Xuất/Nhập dữ liệu**: PDF, CSV, Excel. Đảm bảo quyền sở hữu dữ liệu của người dùng.
- **Admin**:
  - Dashboard quản trị hoàn chỉnh (Thống kê hệ thống, Log lỗi).
  - Quản lý AI Prompt động (Không còn hardcode).

## Giai đoạn 3 – Enterprise & Ecosystem
**Mục tiêu**: Mở rộng nền tảng cho tổ chức, phát triển hệ sinh thái Plugin và nền tảng di động.
- **Tính năng**:
  - **Workspace & Collaboration**: Không gian làm việc nhóm, phân quyền người dùng (Role-based Access).
  - **Hệ thống Plugin**: Tích hợp các nguồn dữ liệu bên ngoài (Chứng khoán, Thời tiết, Crypto, Google Calendar...).
  - **AI Provider Agnostic**: Cho phép người dùng hoặc Admin chọn đổi giữa nhiều mô hình AI (Claude, OpenAI, Gemini) qua Cài đặt, theo dõi chi phí (Token usage).
  - **Xử lý Đa phương tiện**: AI đọc PDF, tóm tắt video YouTube, tạo Mindmap và Timeline tự động.
  - **Tính năng Ẩn (Feature Flags)**: Triển khai A/B Testing và tắt/bật module nóng.
- **Mở rộng**:
  - Public API (Tài liệu API công khai).
  - Phát hành Ứng dụng Android và iOS (Sử dụng chung Backend & API Layer hiện tại).

## Kế hoạch Triển khai (Timeline & Sprints)
*(Thời gian cụ thể sẽ được team Development ước tính dựa trên nguồn lực thực tế)*
- Đảm bảo viết Unit Test / Integration Test ở mỗi Sprint.
- Luôn cập nhật tự động các tài liệu Technical (Sơ đồ DB, Swagger API) sau mỗi đợt Release.
