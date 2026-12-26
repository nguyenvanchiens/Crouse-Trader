// Checklist trước lệnh, dùng ở trang Công cụ và mục Ra thị trường. Thứ tự cố định vì trạng thái lưu theo vị trí.
export const PRE_TRADE = [
  'Setup này có trong kế hoạch đã viết sẵn của tôi.',
  'Cấu trúc D1 rõ ràng, giá đóng D1 cùng phía EMA 50 và cùng chiều với lệnh.',
  'Giá đang ở vùng đã đánh dấu từ trước, không phải giữa biên độ.',
  'Tín hiệu kích hoạt đã xuất hiện trên nến <strong>đã đóng</strong>.',
  'Dừng lỗ nằm ở nơi ý tưởng sai, có đệm 0,2–0,5 ATR.',
  'Khối lượng tính từ khoảng dừng lỗ, gồm cả phí, rủi ro không quá 1% tài khoản.',
  'Từ giá vào tới vật cản gần nhất có ít nhất 2R.',
  'Giá thanh lý cách giá vào ít nhất 3 lần khoảng dừng lỗ, đòn bẩy thật không quá 3x (futures).',
  'Không nằm trong 30 phút trước tới 30 phút sau CPI, bảng lương; với FOMC là tới 30 phút sau khi họp báo bắt đầu.',
  'Hôm nay chưa thua 2 lệnh liên tiếp; lỗ đã chốt + rủi ro đang mở + lệnh này không quá 2R; tối đa 2 lệnh mở.',
  'Tôi không vào lệnh để gỡ lỗ, vì sợ lỡ hay vì chán.',
  'Dừng lỗ stop-market theo Mark Price sẽ được đặt ngay khi mở vị thế.'
];
