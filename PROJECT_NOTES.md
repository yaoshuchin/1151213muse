# PROJECT_NOTES.md

## 2026-12-16 擴充紀錄（新增 Muse 應用靈感庫 7 大實戰應用與投稿器）
### 已完成
- 新增 `#inspiration-apps` 區段，完整收錄《Muse 應用靈感庫》7 大實戰應用（效率工具 1、生活 2、投資理財 1、溝通翻譯 3），提供分類篩選、亮點標籤、功能詳解、實務提醒、還原可重現提示詞一鍵複製及「投稿你的應用」投稿文字生成器。
- 重新以 PBKDF2 + AES-256-GCM 加密更新 `assets/js/payload.js`。

## 2026-12-14 擴充紀錄（新增台灣登台資訊圖與 42 頁教師實戰簡報）
### 已完成
- 新增兩張「Meta Muse AI 台灣登場／正式登台」總覽資訊圖（`meta-muse-tw-comic.jpg`、`meta-muse-tw-overview.jpg`）並結構化呈現核心能力、3 分鐘設定、台灣在地支援平台（電商／旅遊交通／餐飲）、台灣訂閱方案（免費版／Power／Maximum）與限制說明。
- 收錄 `1151213Muse_AI_教師實戰指南`（手繪手帳風 21 頁）與 `1151213Muse_AI_教師應用實戰`（完整簡報 21 頁）全部 42 張投影片至 `assets/slides/guide/` 與 `assets/slides/practice/`，並建置雙軌投影片互動瀏覽器。
- 新增教師 AI Agent 實戰區塊：三階段演化、任務指令五要素、教師工作自動化四方向、四組可直接複製的教師實戰指令集、100 分評量規準與五項安全原則。
- 重新加密產出 `assets/js/payload.js`（PBKDF2 + AES-256-GCM），並更新 `.gitignore` 排除原始大型投影片資料夾重複追蹤。
