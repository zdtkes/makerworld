# Site Architecture — 科技創客探險基地

| 頁面 | 路由 | 核心定位 | 主要 CTA |
| :--- | :--- | :--- | :--- |
| 首頁總覽 | `index.html` | 課程主視覺、四大模組 Bento 入口、精選活動相簿與 Scratch 作品雲端區 | 瀏覽四大課程 / 開啟活動相簿與 Google Drive |
| 運算思維 | `ct.html` | 四大核心能力拆解與線上邏輯挑戰資源 | 前往 Bebras 等線上練功平台 |
| 積木程式 | `coding.html` | Scratch、QUNO 軟硬體互動、廣達游智盃與作品資源 | 開啟 Scratch / 學生作品展示區 |
| 創客教室 | `maker.html` | xTool M2、A2LC、熱轉印、徽章機設備與安全原則 | 開啟設備操作教學 / Tinkercad |
| 無人機足球 | `drone.html` | S3 無人機竹球實飛與虛擬模擬器資源 | 開啟無人機足球模擬器 / GitHub 開源 |

## 共用結構
- **Header**：黏著式微透毛玻璃導覽列（品牌識別 + 5 個頁面導覽連結）
- **Footer**：簡潔單層頁尾（品牌名稱與返回首頁連結）
- **Showcase Module**（僅首頁）：`showcase-config.js` 驅動之 Google 相簿封面卡片 + Google Drive 內嵌預覽
