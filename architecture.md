# Technical Architecture Document - Polaris

## 1. High-Level Architecture
Polaris sử dụng kiến trúc Web Application hiện đại kết hợp với AI Agent. Hệ thống được chia thành 3 lớp (Tiers) chính để dễ dàng mở rộng từ Giai đoạn MVP sang Enterprise.

### 1.1. Frontend & Client-side
- **Framework**: `Next.js` (React).
- **Styling**: `TailwindCSS` (hoặc Vanilla CSS tuỳ biến), đảm bảo UI/UX cao cấp, hỗ trợ Dark/Light Theme.
- **State Management**: `Zustand` hoặc `Redux Toolkit` để quản lý Global State (Session, AI Conversations).
- **i18n**: Sử dụng thư viện như `next-intl` để load file ngôn ngữ (`vi.json`, `en.json`), chuẩn bị sẵn cho đa ngôn ngữ.

### 1.2. Backend & API Layer
Hệ thống sử dụng mô hình Backend phân tách (Decoupled Backend) để phục vụ cả Website và các Ứng dụng di động (Android, iOS) sau này:
- **Core API & Realtime**: `Supabase`. Supabase cung cấp PostgreSQL (với pgvector cho AI search), Authentication, và Storage.
- **AI Service Layer**: Xây dựng bằng `FastAPI` (Python). Lý do: Python có hệ sinh thái mạnh nhất cho AI, NLP, LangChain, LlamaIndex, dễ dàng tích hợp và xử lý PDF, YouTube transcript.
- Cả hai kết nối qua hệ thống RESTful API độc lập.

### 1.3. AI Intelligence Layer (FastAPI Service)
- **AI Provider Adapter Pattern**: Thiết kế interface để dễ dàng plug-and-play các mô hình khác nhau (OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Grok). Hệ thống gọi AI qua interface chung thay vì gọi API trực tiếp.
- **Memory Management**: Sử dụng `pgvector` trong Supabase để lưu trữ Vector Embeddings của Predictions, Chats, News. Điều này cho phép **Semantic Search** toàn cục và giúp AI có "Trí nhớ dài hạn" (Long-term Memory).
- **Knowledge Graph**: Lưu trữ các thực thể (Entity) và quan hệ (Relationship) hỗ trợ cho tính năng Mindmap.

## 2. Naming Conventions (Quy chuẩn Code)
Toàn bộ mã nguồn (Source Code) **phải được viết bằng Tiếng Anh**. Tuyệt đối không dùng tiếng Việt trong code (kể cả comment nếu team toàn cầu).
- **Variables / Functions**: `camelCase` (e.g., `getPredictions()`, `calculateForecastScore()`).
- **Classes / Services / Interfaces**: `PascalCase` (e.g., `PredictionService`, `UserRepository`, `AIProviderAdapter`).
- **Database Tables**: `snake_case`, số nhiều (e.g., `users`, `predictions`, `news_sources`, `ai_prompts`).
- **API Endpoints**: Kebab-case, RESTful (e.g., `GET /api/v1/predictions`, `POST /api/v1/workspaces`).

## 3. Database Schema (Core Tables Draft)
Sử dụng **PostgreSQL** (thông qua Supabase). Một số bảng lõi:
- `users`: Thông tin người dùng.
- `workspaces`: Hỗ trợ chế độ cá nhân, nhóm, doanh nghiệp.
- `workspace_members`: Phân quyền (Role-based access).
- `predictions`: Lưu trữ các dự đoán (title, description, status, evaluation_result, workspace_id, is_public).
- `news_sources`: Danh sách nguồn tin (name, url, is_active).
- `ai_prompts`: Lưu trữ Prompt cứng cho Admin quản lý (type: Research, Coach, Critic, Evaluation; content).
- `activity_logs`: Nhật ký hệ thống cho chức năng Audit.
- `vector_embeddings`: Bảng chứa vector cho tính năng Semantic Search (Sử dụng extension `pgvector`).

## 4. Feature Flags & Plugin System
- **Feature Flags**: Lưu trữ trong Database hoặc dịch vụ Config riêng. Cho phép bật/tắt (Toggle) tính năng (như Knowledge Graph, Báo cáo nâng cao) trực tiếp trên Production mà không cần Deploy lại.
- **Plugin System**: Các Service bên thứ ba (Weather, Stock Data, Crypto API) được viết dưới dạng các Service Modules (Plugin) độc lập trong thư mục `plugins/` của backend.

## 5. Testing & CI/CD
- **Testing**: Áp dụng TDD hoặc bắt buộc phải có test coverages.
  - `Unit Test`: `Jest` (Frontend), `PyTest` (FastAPI backend).
  - `Integration Test` & `API Test`: Đảm bảo API luôn hoạt động đúng trước khi Release.
- **Tài liệu kỹ thuật (Auto-generated)**: 
  - API Document: Tự động sinh qua `Swagger/OpenAPI` (tích hợp sẵn trong FastAPI).
  - Yêu cầu AI sinh và maintain `README.md`, sờ đồ Database (ERD).
