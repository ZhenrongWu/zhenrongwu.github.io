# 005-experience-sync：專業簡介更新與年資同步

## 目標

1. 關於我的專業簡介以軟體架構設計為主軸，呈現善用工具與系統廣度，不再只寫遊戲與網頁開發
2. 軟體開發年資與 devherohub.com 一致

## 決定

1. 年資改用 devherohub.com 的起算月與算法：2018 年 9 月起算，滿 12 個月才加一年。原本從 2020 年起按年度計算，2026 年 12 月會顯示七年，devherohub.com 是八年。
2. 兩邊都依訪客當天的日期計算，起算月相同，數字就會同時增加，不另外在網站之間傳資料。起算月在這裡是 `src/utils/yearsOfExperience.ts` 的 `DEV_START`，在 devherohub.com 是 `src/lib/experience.ts` 的 `DEV_SINCE`，要改時兩邊一起改。
3. 用詞各自保留：這裡是「八年以上」，devherohub.com 是「超過 8 年」。
4. 簡介內容以履歷的工作經驗為準，中英文一起改，不綁定特定引擎或框架。內文只是文案，不寫進 feature。

## 任務

- [x] feature、句型、step definition，確認場景失敗
- [x] 年資算法與單元測試
- [x] 中英文簡介

## truth 變更

| 路徑                                    | 變更               |
| --------------------------------------- | ------------------ |
| `features/01-網站導覽/頁面導覽.feature` | 新增：軟體開發年資 |
| `features/01-網站導覽/dsl.md`           | 新增句型：`今天是` |
