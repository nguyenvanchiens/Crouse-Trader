# Định dạng bài tập

Mỗi file `chuong-N.js` là một ES module, khóa là id bài học (tên file theo số chương cũ của id, ví dụ `c6-b1` nằm trong `chuong-6.js`).

```js
import { f, price } from '../../lib/num.js';

export default {
  'c1-b1': {
    goal: 'Tính được phí và chuỗi thua lấy đi bao nhiêu vốn.',   // một câu: làm xong thì làm được gì
    parts: [ /* 1–4 phần, tất cả phải đạt */ ]
  }
};
```

Mọi phần có `id` (ngắn, không đổi về sau vì tiến độ lưu theo id), `title` (câu lệnh ngắn: "Tính…", "Xếp…", "Tìm lỗi…"), và `q` (đề bài, cho phép HTML inline). Tiêu chí đạt được sinh tự động theo loại.

Mức hỗ trợ giảm dần theo module (1–2: có ví dụ mẫu và gợi ý; 3–4: gợi ý khi bấm; 5: gợi ý sau khi sai; 6–7: chỉ phản hồi). Muốn khác thì đặt `support: 0..3` cho phần đó.

## num: tính số, đề sinh ngẫu nhiên

```js
{
  kind: 'num', id: 'fee', title: 'Phí lấy đi bao nhiêu sau nhiều lệnh',
  make: r => {                       // r.int(a,b,bước) · r.f(a,b,số lẻ) · r.pick([...]) · r.bool(p) · r.shuffle([...])
    const size = r.pick([500, 1000, 2000]), n = r.int(20, 100, 10), fee = 0.1;
    const one = size * fee / 100;
    return {
      q: `Bạn mua rồi bán lệnh ${f(size)} USDT, phí ${f(fee)}% mỗi chiều, lặp lại ${n} vòng.`,
      given: [['Vốn', '1.000 USDT']],                 // tuỳ chọn: bảng dữ kiện
      asks: [
        {
          id: 'total', label: 'Tổng phí', unit: 'USDT', ans: one * 2 * n,
          // tol: 0.01 (mặc định 1%) hoặc abs: 0.5 cho sai lệch tuyệt đối; số đếm dùng tol: 0
          traps: [[one * n, 'Bạn mới tính một chiều. Mỗi vòng có phí mua và phí bán.']]
        }
      ],
      hints: ['Một vòng gồm mấy lần trả phí?', 'Phí một lần = giá trị lệnh × phí%.'],
      steps: [`Phí một chiều: ${f(size)} × 0,1% = ${f(one)}`, `Một vòng: ${f(one)} × 2 = ${f(one * 2)}`, `${n} vòng: ${f(one * 2 * n)} USDT`]
    };
  }
}
```

- `traps` là phần quan trọng nhất: mỗi lỗi hay gặp là một con số sai cụ thể kèm lời giải thích vì sao sai. Ít nhất 2 trap cho mỗi ô khó.
- `steps` là lời giải trọn vẹn bằng chính số của đề. `hints` không được lộ đáp án.
- Không làm tròn `ans` trừ khi đề yêu cầu làm tròn; khi đề yêu cầu làm tròn theo bước, dùng `floorStep`.
- Có thể trả thêm `chart: { candles: [{o,h,l,c}], levels: [{ p, label, tone: 'entry'|'stop'|'target'|'zone' }], ema: [20] }` để vẽ nến kèm đề.

## sort: xếp vào nhóm

```js
{ kind: 'sort', id: 'who', title: 'Xếp mỗi hành vi vào đúng nhóm', q: '…',
  groups: [['invest', 'Đầu tư'], ['trade', 'Giao dịch'], ['gamble', 'Đánh bạc']],
  items: [{ t: 'Mua BTC mỗi tháng 1 triệu trong 5 năm', g: 'invest', why: '…' }] }   // 5–8 mục, mục nào cũng có why
```

## order: xếp thứ tự

```js
{ kind: 'order', id: 'steps', title: 'Xếp thứ tự lập một lệnh', q: '…',
  items: [{ id: 'stop', t: 'Tìm điểm dừng lỗ' }, { id: 'size', t: 'Tính khối lượng' }],
  before: [['stop', 'size', 'Chưa có khoảng dừng lỗ thì chưa tính được khối lượng.']] }   // chỉ ràng buộc những cặp thật sự bắt buộc
```

## pick: tìm lỗi, chọn mọi dòng đúng yêu cầu

```js
{ kind: 'pick', id: 'bad', title: 'Tìm lỗi trong phiếu lệnh', q: 'Phiếu này phạm mấy quy tắc? Chọn hết các dòng sai.',
  items: [{ t: 'Đòn bẩy 25x, cross', ok: true, why: 'Vượt trần 10x và phải dùng isolated.' }, { t: 'Rủi ro 1%', why: 'Đúng quy tắc.' }] }   // ok: true = dòng phải chọn
```

## case: tình huống nhiều bước, chọn rồi thấy hậu quả

```js
{ kind: 'case', id: 'scam', title: 'Xử lý tình huống', intro: '…',
  steps: [
    { s: 'Một người lạ nhắn…', opts: [
      { t: 'Hỏi thêm rồi nạp thử 100 USDT', why: '…', fatal: true },   // fatal: mất tiền/tài khoản → phải làm lại
      { t: 'Chặn và báo cáo', good: true, why: '…' },
      { t: 'Im lặng', why: '…' } ] }
  ], need: 3 }   // số bước đúng tối thiểu; bỏ trống = phải đúng hết
```

Phương án sai phải là điều người mới thật sự hay làm, không phải lựa chọn ngớ ngẩn. Độ dài các phương án gần nhau để độ dài không lộ đáp án.

## chart: làm trên biểu đồ thật (nến BTC/ETH/SOL 2020–2026, đã giấu tên, đổi thang giá)

```js
{ kind: 'chart', id: 'trend', task: 'trend', title: '…', q: '…', n: 5, need: 4 }
```

| task | Người học làm gì |
|---|---|
| `trend` | Gắn nhãn cấu trúc D1: tăng, giảm, không rõ |
| `flip` | Chỉ ra mức giá mà nếu nến D1 đóng qua thì nhãn hiện tại hết hiệu lực |
| `swing` | Bấm đúng 2 đỉnh và 2 đáy swing gần nhất |
| `zone` | Kéo một vùng hỗ trợ hoặc kháng cự có ít nhất 2 lần phản ứng, không quá rộng |
| `stop` | Đặt dừng lỗ cho một setup có sẵn hướng và giá vào |
| `decide` | Long, short hay đứng ngoài theo đủ quy tắc phòng luyện |

## write: tự viết, máy soát rồi tự chấm

```js
{ kind: 'write', id: 'rule', title: 'Viết quy tắc của bạn', q: '…',
  fields: [{ id: 'entry', label: 'Điều kiện vào lệnh', rows: 3, ph: 'Ví dụ: …', min: 40, number: true, novague: true, checks: [{ re: /H4|D1/, msg: 'Chưa ghi khung thời gian.' }] }],
  model: 'Một bản mẫu đạt yêu cầu…',          // hiện sau khi qua phần soát
  self: ['Một người lạ đọc sẽ chỉ ra cùng một nến vào lệnh.'] }   // tiêu chí tự chấm, phải tick hết
```

## Quy tắc viết
- Xưng "bạn", câu ngắn, có dấu câu. Không hứa lợi nhuận, không gọi kèo. Giá trong đề là giả định, không cần nhắc lại ở từng câu.
- Phản hồi giải thích vì sao sai và sửa thế nào, không chỉ "sai rồi".
- Chỉ kiểm tra điều đã dạy ở bài đó hoặc các bài trước theo thứ tự học mới (1 → 2 → toán rủi ro c6-b1..b3 → spot c4 → futures c5 → bối cảnh c3, tâm lý c6-b4, nhật ký c6-b5 → hệ thống c7).
- Nhắc tới bài khác bằng token `[[c6-b1]]` (hiện ra "bài 3.1" có liên kết), không gõ số bài.
- Chạy `node scripts/validate-exercises.mjs` sau khi sửa: script sinh mỗi đề 300 lần để bắt NaN, trap trùng đáp án, thiếu lời giải.
