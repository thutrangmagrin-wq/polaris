# UI/UX Specification - Polaris

## 1. Phong cách thiết kế & Nguyên tắc Ngôn ngữ

### 1.1. Phong cách Giao diện (Visual Style)
- **Cảm hứng**: Lấy cảm hứng từ thiết kế của Apple và Notion. Đề cao sự tối giản (Minimalism), khoảng trắng (Whitespace), font chữ hiện đại (San Francisco/Inter), và viền bo góc mượt mà (Rounded corners).
- **Hỗ trợ Theme**: Chế độ Sáng/Tối (Light/Dark Mode) hoạt động mượt mà, người dùng có thể tùy chỉnh trong cài đặt.
- **Thành phần UI**:
  - Dialog, Toast, Notification hiển thị trang nhã, không che khuất vùng nhìn chính.
  - Form thiết kế đơn giản, phân rã thông tin thành các bước (Steppers) nếu quá dài.
  - Sử dụng Skeleton Loading cho các trạng thái chờ tải dữ liệu.

### 1.2. Nguyên tắc Ngôn ngữ (Copywriting Guidelines)
- **100% Giao diện Tiếng Việt**: Toàn bộ Menu, Nút bấm, Thông báo, Form, Tiêu đề, Placeholder, Toast, Dialog, Notification, Dashboard, Error Message phải bằng tiếng Việt.
- **Văn phong**: Tiếng Việt tự nhiên, ngắn gọn, dễ hiểu, trang trọng (Professional/Formal), tuyệt đối không dịch máy (Word-by-word translation).
- **Quy chuẩn Từ vựng (Vocabulary)**:
  - Dashboard -> **Trang chủ**
  - Prediction -> **Dự đoán**
  - Statistics -> **Thống kê**
  - Profile -> **Hồ sơ**
  - News -> **Tin tức**
  - Settings -> **Cài đặt**
  - Save Prediction -> **Lưu dự đoán** (Không dùng "Lưu Prediction")
  - Update successful -> **Cập nhật thành công** (Không dùng "Update thành công")
  - Delete -> **Xóa**
  - Error -> **Lỗi** / **Đã có lỗi xảy ra**

## 2. Chuẩn định dạng (Formatting Standards)
- **Ngày tháng (Date)**: Định dạng chuẩn Việt Nam: `DD/MM/YYYY` (Ví dụ: `01/08/2026`).
- **Giờ (Time)**: Định dạng 24h: `HH:mm` (Ví dụ: `14:30`).
- **Tiền tệ (Currency)**: Sử dụng các ký hiệu phổ biến tương ứng với thị trường: `₫` (VND), `USD`, `EUR`. Đặt sau hoặc trước số tùy chuẩn ngữ cảnh (Ví dụ: 100,000 ₫ hoặc $100).

## 3. Kiến trúc Đa ngôn ngữ (i18n Architecture)
- Dù giao diện hiện tại là 100% tiếng Việt, hệ thống UI phải bọc toàn bộ Text tĩnh bằng thư viện i18n (Ví dụ: `next-intl` hoặc `react-i18next`).
- File ngôn ngữ mặc định là `vi.json`. Các từ khóa (keys) khai báo sẵn sàng để sau này chỉ cần thêm `en.json`, `ja.json`, `ko.json` mà không cần sửa đổi layout.

## 4. Đặc tả Tương tác AI (AI Interaction Specs)
Đây là ứng dụng "AI-First", AI hiện diện ở mọi nơi chứ không chỉ đóng khung trong cửa sổ Chat.

### 4.1. Ứng xử ngôn ngữ của AI
- AI luôn ưu tiên phản hồi bằng Tiếng Việt.
- **Language Detection**: Nếu người dùng hỏi bằng tiếng Anh -> AI trả lời bằng tiếng Anh. Nếu hỏi bằng tiếng Việt -> AI trả lời tiếng Việt. 

### 4.2. UI của AI Component
- **Trạng thái suy nghĩ**: Khi AI đang xử lý (phân tích tin, đọc PDF), hiển thị trạng thái "AI đang phân tích..." kèm hiệu ứng loader mượt mà.
- **Trình bày dữ liệu AI**: Các câu trả lời của AI phải định dạng rõ ràng (Markdown, In đậm, Bullet point). Đặc biệt là phần **Nguồn (Citation)** phải hiển thị dưới dạng link/footnote (Ví dụ: `[1] Reuters`, `[2] IMF`).
- **Cảnh báo từ AI (Conflict/Bias)**: Hiển thị dưới dạng Inline Banner hoặc Toast nhẹ nhàng: *"Bạn có xu hướng đánh giá tích cực với vàng trong 18 dự đoán gần nhất."*

## 5. Tổ chức Màn hình (Screen Organization)

### 5.1. Bảng Tin tức (News Feed)
- Phân tách rõ ràng hai luồng tin chính:
  - 🇻🇳 **Tin tức Việt Nam**
  - 🌍 **Tin tức quốc tế**
- **Quy tắc hiển thị tiêu đề**: Nếu tin quốc tế đã có bản dịch tiếng Việt, chỉ hiển thị tiêu đề tiếng Việt (ẩn tiêu đề tiếng Anh) để tránh rườm rà.

### 5.2. Thanh Tìm kiếm Toàn cục (Omnibar)
- Hiển thị nổi bật ở Header hoặc gọi bằng phím tắt (VD: `Ctrl/Cmd + K`).
- Cho phép tìm kiếm chéo nhiều loại dữ liệu (Tin tức, Dự đoán, Chat, Chủ đề, Tag) dựa trên ngữ nghĩa.

### 5.3. Cài đặt Người dùng (User Settings)
Cung cấp các tùy chọn cá nhân hóa:
- Giao diện (Sáng / Tối).
- Ngôn ngữ (Mặc định Tiếng Việt).
- Múi giờ.
- Nguồn tin ưu tiên (bật/tắt các trang báo yêu thích).
- Chủ đề quan tâm.
- Lựa chọn mô hình AI (OpenAI / Claude / Gemini...) và Mức độ nhận thông báo.
