# ANTIGRAVITY.md — 專案開發與資安規範

## 專案概述
- **專案名稱**：Muse AI 功能教學實驗室 (`1151213muse`)
- **性質**：純靜態前端互動教學工作台（HTML / CSS / Vanilla JS），可部署於 GitHub Pages。

## 全域資安鋼鐵規則
- **嚴禁明文金鑰**：任何 HTML、JS、CSS、JSON、Markdown、Git 提交日誌與對話中，嚴禁出現存取金鑰明文或禁止字樣。
- **統一專業術語**：僅使用「存取金鑰」、「通行金鑰」、「內部教學資源門禁保護」、「通行驗證」等中立語彙。
- **密碼學實作**：所有受保護教學資料經 PBKDF2-HMAC-SHA256 + AES-256-GCM 加密為 `assets/js/payload.js`，由 `assets/js/crypto.js` 透過原生 `window.crypto.subtle` 在瀏覽器端即時驗證與解密。
- **原始素材保護**：原始研習檔 `04MuseAI教學講義/` 預設於 `.gitignore` 排除，避免大型二進位文件混入靜態網頁發布分支。
