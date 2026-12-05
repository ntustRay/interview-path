# Interview Path

## 題庫與資料

- `src/questions.ts` 維護題庫。題目 ID 要唯一且穩定，選項 ID 亦須保留既有紀錄的對應。
- `src/study.ts` 負責 localStorage、備份格式與合併策略。變更資料時，測試舊備份、兩端互補欄位、實際衝突及失敗的匯入。
- `src/views.ts` 處理畫面輸出，`src/main.ts` 接操作。輸出筆記、作答等使用者文字時，沿用既有 HTML 跳脫方式。

## 開發與驗證

- 使用 Bun。跑 `bun run dev` 預覽，並執行 `bun test` 與 `bun run build`。
- 畫面有改動時，在桌機及手機檢查篩題、筆記、作答和備份合併。Pages 使用 `dist/` 靜態輸出。[開發方式](README.md#開發)

## 專案導覽

從[架構與資料流](agents/architecture/README.md)找修改入口。[project.json](project.json) 提供看板可讀的路徑與驗證指令。變更流程後，在已啟用 RepoTrail 的環境執行 `codegraph sync`，核對 `.repotrail/workflow.json` 的來源位置。
