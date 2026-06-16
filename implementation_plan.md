# Kế hoạch Triển Khai: Ứng Dụng Ôn Thi Bằng Lái Xe Hạng A

Dưới đây là kế hoạch chi tiết và thiết kế kỹ thuật cho web app ôn thi bằng lái xe, tập trung vào UX/UI cho người dùng trung niên (30-60 tuổi), tối ưu tĩnh (React + Vite + HashRouter) trên GitHub Pages.

## 1. Kiến trúc thư mục project

```text
src/
├── assets/          # Hình ảnh tĩnh, icon
├── components/      # UI Components dùng chung
│   ├── common/      # Button, Card, Header, Modal (to, dễ bấm)
│   └── exam/        # QuestionBoard, Timer, AnswerOptions
├── config/
│   └── exam-config.ts  # Cấu hình kỳ thi (thời gian, số lượng câu...)
├── data/
│   └── questions-a.json # Dữ liệu 250 câu hỏi
├── hooks/           # Custom hooks (useStorage, useExam, useSettings)
├── pages/
│   ├── Home/        # Màn hình chính
│   ├── Study/       # Học theo chủ đề
│   ├── Exam/        # Thi thử
│   ├── Result/      # Kết quả thi
│   └── Review/      # Ôn câu sai, câu điểm liệt
├── types/           # TypeScript interfaces/types
├── utils/
│   ├── storage.ts   # Wrapper cho localStorage
│   └── exam.ts      # Logic sinh đề, chấm điểm
├── App.tsx
└── main.tsx         # Setup HashRouter
```

## 2. Danh sách màn hình + luồng người dùng

*   **Trang chủ (Home):** Nơi bắt đầu, chứa 4 nút lớn (Học theo chủ đề, Thi thử, Ôn câu sai, Câu điểm liệt) và cụm nút chỉnh cỡ chữ.
*   **Học theo chủ đề (Study):** Chọn 1 trong 6 chủ đề -> Hiển thị từng câu -> Bấm "Xem đáp án" để hiện kết quả và giải thích. Có thể "Đánh dấu".
*   **Thi thử (Exam):** Đếm ngược 19 phút. Hiển thị 1 câu/trang hoặc cuộn dọc. Dành cho người trung niên, khuyên dùng cuộn dọc nhẹ nhàng hoặc 1 câu/trang với nút "Câu trước/Sau" thật lớn. Bấm Nộp bài -> Hiện xác nhận -> Sang màn Kết quả.
*   **Kết quả thi (Result):** Thông báo ĐẬU/RỚT to rõ. Hiển thị số câu đúng, có dính điểm liệt không. Nút "Xem lại bài thi" (để biết sai chỗ nào) hoặc "Về trang chủ".
*   **Ôn câu sai (Review):** Tương tự màn Học, nhưng chỉ lấy các câu từ mảng ID sai trong localStorage.

## 3. Schema dữ liệu `questions-a.json`

```typescript
// types/question.ts
export type QuestionGroup = 
  | 'rules'      // Quy tắc giao thông
  | 'signs'      // Biển báo
  | 'situations' // Sa hình
  | 'culture'    // Đạo đức/văn hóa
  | 'technique'; // Kỹ thuật/Cấu tạo

export interface Question {
  id: number;
  chapter: number;
  group: QuestionGroup;
  text: string;
  answers: string[];
  correctAnswer: number; // Chỉ số của đáp án đúng (0-indexed)
  isCritical: boolean;   // true nếu là câu điểm liệt
  image: string | null;  // Đường dẫn ảnh (nếu có)
  explanation: string;   // Giải thích đáp án
}
```

## 4. Kiến trúc state + localStorage keys

Sử dụng `localStorage` để duy trì trạng thái:
*   `a1_settings`: `{ fontSize: 'normal' | 'large' | 'xlarge' }`
*   `a1_wrong_ids`: `number[]` (danh sách ID câu làm sai)
*   `a1_bookmarked_ids`: `number[]` (danh sách ID câu lưu lại)
*   `a1_exam_history`: `ExamResult[]` (lịch sử các bài thi gần nhất)
*   `a1_study_progress`: `{ [topic: string]: number[] }` (đã học đến câu nào)

## 5. Logic sinh đề thi đúng cơ cấu

*   Tổng số lượng: 25 câu.
*   Yêu cầu bắt buộc: Rút ngẫu nhiên từ bộ câu hỏi theo cơ cấu:
    *   Quy tắc giao thông (trừ điểm liệt): 8 câu
    *   Câu điểm liệt (chọn từ nhóm điểm liệt): 1 câu
    *   Đạo đức / văn hóa giao thông: 1 câu
    *   Kỹ thuật lái xe / cấu tạo: 1 câu
    *   Biển báo: 8 câu
    *   Sa hình: 6 câu
*   Trộn (shuffle) bộ 25 câu này lại, hoặc giữ nguyên thứ tự quy tắc -> biển báo -> sa hình (dễ thi hơn, giống thi thật).

## 6. Logic chấm điểm

```typescript
function calculateScore(answers: Record<number, number>, questions: Question[]) {
    let score = 0;
    let criticalFailed = false;
    let wrongIds: number[] = [];

    questions.forEach(q => {
        if (answers[q.id] === q.correctAnswer) {
            score++;
        } else {
            wrongIds.push(q.id);
            if (q.isCritical) criticalFailed = true;
        }
    });

    const isPassed = score >= 23 && !criticalFailed;
    return { score, isPassed, criticalFailed, wrongIds };
}
```

## 7. Danh sách component chính

*   `BigButton`: Nút bấm chính, bo góc nhiều, đổ bóng nhẹ, padding lớn.
*   `FontSizeController`: Nút A- / A+ ở góc màn hình.
*   `QuestionCard`: Hiển thị nội dung câu hỏi, ảnh minh họa (nếu có) thật to.
*   `AnswerOption`: Các lựa chọn đáp án (radio button to hoặc nguyên khối div click được).
*   `CountdownTimer`: Đồng hồ góc trên, chữ to, nhấp nháy đỏ khi < 3 phút.
*   `ResultBadge`: Chữ ĐẬU màu xanh lá / RỚT màu đỏ to chiếm 1/3 màn hình.

## 8. Danh sách task triển khai theo thứ tự

1.  Khởi tạo dự án Vite (React + TS).
2.  Cấu hình TailwindCSS (để style nhanh, hoặc dùng CSS Modules nếu muốn nhẹ nhất, nhưng Tailwind dễ tùy biến cỡ chữ/màu sắc đồng bộ).
3.  Tạo cấu trúc thư mục, copy file `questions-a.json`.
4.  Viết các tiện ích utils (`storage.ts`, `exam.ts`).
5.  Thiết lập `HashRouter` trong `main.tsx`.
6.  Phát triển Layout chính và Header (kèm nút đổi cỡ chữ).
7.  Phát triển màn `Home`.
8.  Phát triển màn `Study` (Học theo chủ đề).
9.  Phát triển màn `Exam` (Thi thử) và `Result` (Kết quả).
10. Test trên mobile (mô phỏng) để đảm bảo nút bấm to và dễ dùng.
11. Đẩy lên GitHub và cấu hình GitHub Actions deploy.

## 9. Mã khởi tạo project bằng Vite

```bash
# Lệnh chạy trong terminal
npx -y create-vite@latest a1-exam-app --template react-ts
cd a1-exam-app
npm install
npm install react-router-dom
```

## 10. File `vite.config.ts` phù hợp với GitHub Pages

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Thay 'a1-exam-app' bằng tên repository trên GitHub
export default defineConfig({
  plugins: [react()],
  base: '/a1-exam-app/', // Cực kỳ quan trọng để deploy GitHub Pages không bị lỗi đường dẫn
})
```

## 11. Cấu hình router phù hợp dùng HashRouter

```tsx
// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
```

## 12. Workflow GitHub Actions để deploy GitHub Pages

Tạo file `.github/workflows/deploy.yml`:

```yaml
name: Deploy GitHub Pages

on:
  push:
    branches: ['main']

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18

      - name: Install dependencies
        run: npm ci

      - name: Build project
        run: npm run build

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 13. Skeleton code cốt lõi

**App.tsx**
```tsx
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/Home';
import StudyPage from './pages/Study';
import ExamPage from './pages/Exam';
import ResultPage from './pages/Result';

function App() {
  return (
    <div className="app-container font-sans text-gray-800 bg-gray-50 min-h-screen">
      {/* Header dùng chung có thể đặt ở đây */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/study" element={<StudyPage />} />
        <Route path="/exam" element={<ExamPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </div>
  );
}
export default App;
```

**utils/storage.ts**
```typescript
const WRONG_KEY = 'a1_wrong_ids';

export const storage = {
  getWrongIds: (): number[] => {
    try {
      return JSON.parse(localStorage.getItem(WRONG_KEY) || '[]');
    } catch { return []; }
  },
  addWrongId: (id: number) => {
    const ids = new Set(storage.getWrongIds());
    ids.add(id);
    localStorage.setItem(WRONG_KEY, JSON.stringify(Array.from(ids)));
  }
};
```

**config/exam-config.ts**
```typescript
export const EXAM_CONFIG = {
  totalQuestions: 25,
  timeMinutes: 19,
  passingScore: 23,
  structure: {
    rules: 8,
    critical: 1,
    culture: 1,
    technique: 1,
    signs: 8,
    situations: 6
  }
};
```

## 14. Đề xuất style guide UI ngắn gọn

*   **Màu sắc:** Nền trắng hơi ngà (#F9FAFB), Text màu đen nhám (#1F2937), Primary (Xanh biển an toàn #2563EB), Lỗi/Điểm liệt (Đỏ báo động #DC2626), Thành công (Xanh lá #16A34A).
*   **Typography:** Sans-serif (Inter, Arial, Roboto). Cỡ chữ gốc (base) trên điện thoại là 18px (to hơn bình thường 16px). Các mức: Normal (18px), Large (22px), XLarge (26px).
*   **Interaction:** Các nút bọc thẻ `<button>` hoặc `<a>` với `min-height: 56px` (để ngón tay người lớn tuổi dễ bấm), margin giữa các nút tối thiểu `16px`.

## 15. Những lỗi dễ gặp và cách tránh

1.  **Lỗi trắng trang sau khi refresh trên GitHub Pages:** Tránh bằng cách dùng `HashRouter` thay vì `BrowserRouter`.
2.  **Lỗi không load được tài nguyên (js, css, ảnh):** Tránh bằng cách luôn set property `base` trong `vite.config.ts`.
3.  **Người dùng bấm nhầm nút "Nộp bài" sớm:** Cần có Alert xác nhận "Bạn có chắc chắn nộp bài không?"
4.  **Dùng local storage bị tràn:** (Tuy với mảng ID số thì không đáng lo, nhưng nên dùng `try..catch` khi parse JSON để chống lỗi do data corrupt).
5.  **Giao diện bị zoom khi gõ chữ trên iOS:** Set `viewport` meta tag `maximum-scale=1.0, user-scalable=no`.

> [!NOTE] User Review
> Xin bạn xác nhận kế hoạch trên, đặc biệt là kiến trúc thư mục, việc dùng HashRouter và cấu trúc dữ liệu câu hỏi. Nếu không có thay đổi, tôi sẽ tiến hành tạo repo và viết code cho bản MVP.
