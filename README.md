# 匯昇活動策劃有限公司（Glow Up Event Limited Company）官方網站

香港一站式活動策劃、場地用品租購、體育及文儀用品供應、專業校園印刷、淘寶企業代購及全港搬運物流官方網站。

## 公司資料
- **公司名稱**：匯昇活動策劃有限公司 / Glow Up Event Limited Company
- **官方網域**：https://glowupevent.com.hk/
- **熱線 / WhatsApp**：`+852 6990 8080`
- **官方電郵**：`info@glowupevent.com.hk`
- **地址**：荃灣橫窩仔街2-8號永桂第三工業大廈 8樓817室

## SEO / GEO 與 AI 搜尋設定
- `llms.txt` / `llms-full.txt`：供 ChatGPT、Perplexity、Gemini、Claude 等 AI 搜尋檢索的精簡與完整知識庫
- `robots.txt` / `sitemap.xml`：搜尋與 AI 爬蟲索引配置
- `_headers` / `_redirects`：Cloudflare Pages 安全標頭、快取策略及 `www` → 主網域 301 統一轉址
- `index.html`：內建 `@graph` JSON-LD（`LocalBusiness`、`OfferCatalog`、`WebSite`、`FAQPage`、`BreadcrumbList`）

## 六大核心業務
1. **活動策劃及用品租購**：Production、策劃管理、人手營運、牌照申請；Marquee 帳篷、摺檯摺椅、舞台 Backdrop 租借及展覽活動用品採購
2. **體育用品採購**：學校及團體球類、田徑器材、體操墊及球場防護設施
3. **文儀用品供應**：影印紙（A4 / A3）、辦公室文具、列印耗材批發及配送
4. **專業校園印刷**：校刊年報、學生手冊、運動會場刊、橫額海報及獎狀證書
5. **淘寶代購及企業集運**：支援學校／公司正規港幣報價單與發票報銷、驗貨集運直送
6. **專業搬運及物流**：寫字樓／學校／家居及村屋搬遷、活動物資來回運送與存倉

## 專案結構
```text
.
├── index.html          # 主頁面（零框架依賴，可直接瀏覽或部署至 Cloudflare Pages）
├── css/
│   └── style.css       # 品牌配色系統（取樣自 Glow Up 官方名片 Logo）與動效樣式
├── js/
│   └── main.js         # 捲動動效編排、六大業務互動工作台與 WhatsApp / 電郵報價產生器
└── assets/
    └── images/         # Glow Up 官方 Logo 處理檔與專屬商業實景配圖
```
