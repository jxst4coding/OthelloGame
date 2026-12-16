# 1142951-HW07-Othello
原生 HTML/CSS/JS 黑白棋。本機執行：直接開啟 `index.html`（或 `python3 -m http.server`）。測試：`node tests/test.js`。
## GitHub Pages 部署
1. 建立 Repository（如 `1142951-HW07-Othello`）。 2. 上傳全部檔案，`index.html` 位於根目錄。
3. Settings → Pages → Deploy from a branch → main / (root) → Save。 4. 等待 1~2 分鐘，網址：`https://<帳號>.github.io/1142951-HW07-Othello/`。
## 已知限制
AI 在主執行緒以 setTimeout 執行（深度 5，非 Web Worker）；音效皆為 Web Audio 即時合成，未使用外部音檔。
