# Interview Path 專案架構

Interview Path 將題庫、互動與學習紀錄打包成靜態網站。[scripts/build.ts](../../scripts/build.ts) 使用 Bun 打包 [src/main.ts](../../src/main.ts)，並將公開 HTML、CSS 與 favicon 放進 `dist/`。

## 從一道題到還原備份

1. [src/questions.ts](../../src/questions.ts) 提供題目與主題。控制器依關鍵字、題型及學習狀態計算練習佇列，再交由 [src/views.ts](../../src/views.ts) 畫出題目與答案。新增題目時保留既有題目、選項 ID，存檔依這些 ID 對應。
2. [src/study.ts](../../src/study.ts) 的 `StudyStore` 管理狀態，控制器以瀏覽器的 localStorage 初始化它。作答、筆記和進度由此保存；口說錄音另由 [src/speaking.ts](../../src/speaking.ts) 隨練習畫面建立與清除。
3. 匯入 JSON 時，控制器先呼叫 `parseBackup()`，以 `countConflicts()` 決定是否需要使用者選擇，再用 `mergeBackup()` 合併。修改合併規則時以 [study.test.ts](../../tests/study.test.ts) 驗證互補欄位、衝突及無效輸入。

以 `bun test` 驗證資料行為，`bun run build` 驗證瀏覽器 bundle。若改了表單或篩選器，用 `bun run dev` 從輸入答案走到匯出、重新匯入。
