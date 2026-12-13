# 004-sonarqube-in-ci：SonarQube 掃描加入 CI

## 目標

發 PR 與 push 到 `master` 時自動以 SonarQube 掃描，有問題就失敗。網站行為不變，沒有 feature 變更。

## 決定

1. 在 GitHub Actions 裡啟動臨時的 SonarQube Community Build，掃描完隨執行環境一起消失。不用 SonarQube Cloud，因此不需要帳號與 token，來自 fork 的 PR 也能掃描。代價是沒有歷史趨勢與網頁報表，問題直接列在執行紀錄。
2. 臨時伺服器沒有前一次的結果，內建的品質閘門只看新程式碼，永遠會通過。因此自訂條件：未解決的問題與待檢視的安全熱點都必須是 0。覆蓋率與重複率只列出，不設門檻。
3. 獨立成 `sonarqube.yml`，與部署同時執行，失敗會通知但不擋部署，避免 Docker Hub 或 SonarQube 暫時異常時網站無法更新。
4. 映像檔固定版本與 digest，規則不會自己改變；由 Dependabot 每週檢查新版，升級 PR 會跑同一個掃描，新規則找到的問題在合併前就看得到。
5. 本機與 CI 執行同一支 `npm run sonar`。伺服器只綁 `127.0.0.1`，管理員密碼每次隨機產生、不輸出。

## 任務

- [x] `sonar/compose.yaml`、`sonar-project.properties`、`scripts/sonar-scan.ts`
- [x] workflow、Dependabot
- [x] README、techstack

## truth 變更

| 路徑           | 變更                   |
| -------------- | ---------------------- |
| `techstack.md` | 程式品質加上 SonarQube |

## 驗證

2026-12-13：

- 本機掃描沒有問題時通過；暫時加入一個違反規則的檔案，指令列出 2 個問題並以失敗結束，移除後恢復通過
