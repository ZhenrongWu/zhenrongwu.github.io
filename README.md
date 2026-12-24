# zhenrongwu.github.io

## 使用技術

- **前端**：React 19、TypeScript、React Router 7、Vite 8
- **UI**：Bootstrap 5 / React Bootstrap、framer-motion、react-icons
- **測試**：Vitest、Testing Library；驗收測試以 playwright-bdd 執行 `specs/truth/features`
- **程式品質**：ESLint、Prettier、SonarQube
- **部署**：GitHub Actions、GitHub Pages

## 規格與驗收測試

採用 AIxBDD，規格結構與執行方式見 [specs/README.md](specs/README.md)。

```bash
npm run build
npm run test:bdd
```

## SonarQube

發 PR 與 push 到 `master` 時，`sonarqube.yml` 會啟動臨時的 SonarQube 掃描，有未解決的問題就失敗，問題列在執行紀錄裡。本機需要 Docker：

```bash
npm run sonar:up
npm run sonar
npm run sonar:down
```

- 每次掃描前都要執行 `sonar:up`，它會重建一個全新的伺服器
- 掃描範圍在 `sonar-project.properties`，伺服器版本在 `sonar/compose.yaml`

## 多語言

- 語言集中在 `src/data/locale.ts` 的 `LOCALES`。中文是預設語言，網址在根目錄；英文在 `/en/` 底下，英文首頁的正式網址是 `/en/`（GitHub Pages 會把同名資料夾 `/en` 轉址到 `/en/`）
- 介面文字在 `src/data/messages.ts`，履歷在 `resume.ts` 與 `resume.en.ts`，作品在 `projects.ts` 與 `projects.en.ts`（依 `id` 對應）。新增作品或經歷時要一起補英文，缺漏會讓 `npm test` 失敗
- `/projects.json` 只輸出中文的 `projects.ts`，devherohub.com 在自己的後台維護英文說明
- 頁首的語言選單連到同一頁的另一種語言，沒有對應頁面時連到該語言的首頁；每頁以 `hreflang` 宣告語言版本，`x-default` 指向中文
- GitHub Pages 只有一份 `404.html`，預先產生的內容是中文，`/en/` 底下的網址在瀏覽器執行程式後顯示英文
- 改到履歷要執行 `npm run generate-resume-pdf`（產生 `resume.pdf` 與 `resume-en.pdf`）；改到中文字要執行 `npm run generate-fonts`

新增一種語言（例如日文 `ja`）：在 `LOCALES` 加上代碼，執行 `npm run typecheck`，照錯誤補齊每一個 `Record<Locale, …>`，再執行 `npm run generate-resume-pdf`、`npm run generate-og-image`，並在 `public/` 提交產物。

## 版面與互動

- 頁首、內容、頁尾共用 `.site-container`，寬度由 `--content-width` 與 `--site-gutter` 決定，左右邊緣在同一條線上
- 滑鼠移到元件上時元件留在原地，以顏色、光暈與由中心微幅放大回應，不往上移；樣式在 `src/styles/_interactions.css` 的 `.hover-card` 與 `.hover-pop`
- 回到頂部按鈕與頁尾最後一列共用 `--float-inset`、`--float-size`，捲到最底時在同一條水平線上
- 作業系統設定減少動態效果時只變換顏色，不縮放

## SEO

- 建置時以 React 的 `prerenderToNodeStream` 預先產生每頁內容（`src/entry-server.tsx`），不執行 JavaScript 的爬蟲也讀得到；瀏覽器端不做 hydration，先載入目前頁面再重新渲染，因為 CSP 會擋下 HTML 裡的 `style` 屬性，hydration 又不會補回
- 每頁的標題、摘要、正式網址由 `scripts/generate-spa-fallback.ts` 寫進 HTML；各語言的首頁另有 `Person` 與 `WebSite` 結構化資料
- 分享預覽圖由 `npm run generate-og-image` 產生（1200×630），中文 `og-image.jpg`、英文 `og-image-en.jpg`，改到名字、職稱或個人照時要重新執行
- sitemap 的最後更新日期取自各頁原始檔最後一次 commit。`scripts/generate-sitemap.ts` 使用固定的 git 路徑，不從 `PATH` 尋找：macOS 與 Linux 是 `/usr/bin/git`，Windows 是 Git for Windows 的預設安裝位置；讀不到 git 時會填當天日期

## 安全性

- **CSP**：建置時注入 `<meta http-equiv="Content-Security-Policy">`，`style-src` 不允許 `'unsafe-inline'`；framer-motion 與 React 的 `style` 屬性是透過 CSSOM 設定，不受此限制
- **防點擊劫持**：GitHub Pages 無法設定 `frame-ancestors` 或 `X-Frame-Options` header，`<meta>` 形式的 CSP 也不支援 `frame-ancestors`，因此由 `preventFraming` 在偵測到被嵌入 iframe 時清空頁面內容，並嘗試將最上層視窗導回本站。各頁內容在建置時預先寫進 HTML，iframe 若以 `sandbox` 禁止執行程式，仍會顯示靜態內容；這些內容只有連結，沒有表單或需要權限的操作，因此接受這個風險
- **個資**：履歷頁與履歷 PDF 只公開 email，不放電話號碼，避免被爬蟲收集
