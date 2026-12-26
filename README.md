# Sổ Lệnh: khóa học giao dịch crypto Spot và Futures có kỷ luật

Website khóa học tiếng Việt, viết bằng React (Vite + React Router). 8 module, 43 bài. Mỗi bài có bài đọc, bài tập chấm tự động và bài kiểm tra; bài chỉ được tính đạt khi qua cả hai. Có phòng luyện trên nến thật đã giấu tên, luyện tính lệnh, kiểm chứng hệ thống, ôn tập giãn cách, dự án từng module, bài thi cuối và hồ sơ tổng hợp kèm rubric. Kèm công cụ tính, nhật ký theo R, từ điển 105 thuật ngữ. Nội dung cập nhật 12/2026.

## Chạy

```bash
npm install
npm run dev               # http://localhost:5392
npm run build             # kiểm tra dữ liệu bài học rồi xuất bản tĩnh ra dist/
npm run preview           # xem thử bản build
npm run deploy            # build và deploy lên Cloudflare Workers
npm run validate          # kiểm tra bài học và toàn bộ bài tập (chạy vài phút)
```

## Deploy

Trang tĩnh, deploy giống dự án Crouse-AI: Cloudflare Workers (`wrangler.jsonc`, SPA fallback) hoặc Cloudflare Pages (build `npm run build`, thư mục `dist`). `public/_headers` đặt CSP và cache.

## Cấu trúc

```
research/                 Dữ kiện đã xác minh (tra bằng Playwright), dùng khi biên soạn
  FACTS.md                thống kê thua lỗ, sự kiện thị trường, pháp lý và thuế Việt Nam
  FUTURES.md              mark price, lệnh stop, thanh lý, ADL, funding, ATR, giờ tin
  SIZING.md               lệnh tối thiểu, phí, ATR thật, độ sâu sổ lệnh (API Binance)
src/
  data/curriculum.js      8 module, 43 bài (kèm phạm vi từng bài)
  data/lessons/*.js       nội dung bài học (định dạng: data/SCHEMA.md)
  data/exercises/*.js     bài tập từng bài (định dạng: data/exercises/SCHEMA.md)
  data/glossary.js        thuật ngữ
  components/Chart.jsx    công cụ vẽ nến SVG
  components/Figures.jsx  23 hình minh hoạ
  components/Tools.jsx    8 công cụ tính
  pages/                  Home, Learn, ToolsPage, Journal, Dashboard, Glossary, Certificate
```

## Đường dẫn

| Trang | URL |
| --- | --- |
| Giới thiệu khóa học | `/` |
| Trình học | `/bai-hoc/:id?tab=kiem-tra\|nguon\|ghi-chu` |
| Công cụ tính | `/cong-cu?c=position-size\|order-plan\|liquidation\|rr\|expectancy\|drawdown\|funding\|dca` |
| Nhật ký lệnh | `/nhat-ky` |
| Học của tôi | `/hoc-cua-toi` |
| Thuật ngữ | `/thuat-ngu` |
| Chứng nhận | `/chung-nhan` |

## Cập nhật nội dung

Pháp lý, phí sàn, mức lệnh tối thiểu và giá thay đổi theo thời gian. Khi cập nhật, sửa `research/*.md` trước, rồi sửa bài liên quan trong `src/data/lessons/` và chạy `npm run validate`.

Nội dung chỉ nhằm mục đích giáo dục, không phải tư vấn đầu tư, pháp lý hay thuế.
