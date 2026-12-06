# 如意烘焙 Ruyi Bakery — 靜態網站專案說明

純傳統多頁 HTML5 / CSS3 / Vanilla JS 架構（無 React），可獨立更新每一頁並直接部署至 Vercel。

## 資料夾結構

```text
ruyi-bakery-site/
├── index.html          # 首頁
├── products.html       # 蛋糕產品及價目頁（含 JS 分類篩選）
├── about.html          # 自我介紹與門市資訊頁
├── css/
│   └── style.css       # 共用樣式表
├── js/
│   └── main.js         # 手機選單、產品篩選、GA4 whatsapp_click 追蹤
├── images/             # 所有網站圖片
├── sitemap.xml         # 搜尋引擎網站地圖
├── robots.txt          # 爬蟲規則
└── vercel.json         # Vercel 乾淨網址設定 (cleanUrls: true)
```

## 上線前必改項目（搜尋取代即可）

1. **補全 WhatsApp 電話號碼**
   - 將所有檔案內的 `8526542xxxx` 及 `852-6542xxxx` 換成你完整的 8 位香港電話號碼（例如 `85265421234`）。
2. **換上你的自訂網域**
   - 將 `index.html`、`products.html`、`about.html`、`sitemap.xml`、`robots.txt` 中的 `https://yourdomain.com` 換成你的實際網址。
3. **接駁 Google Tag Manager (GTM) 與 GA4**
   - 打開 3 個 HTML 檔，取消 `<head>` 及 `<body>` 內的 GTM 註解，並將 `GTM-XXXXXXX` 換成你的 GTM Container ID。
   - `js/main.js` 已預先寫好 `window.dataLayer.push({ event: 'whatsapp_click', ... })`。於 GTM 後台建立「自訂事件（Custom Event）」觸發條件，事件名稱填寫 `whatsapp_click`，再連接至 GA4 事件代碼即可。
4. **更改門市地址與蛋糕資料**
   - 3 頁 HTML 互相獨立，想更新文案、價錢或圖片，直接修改對應頁面即可。

## 部署至 Vercel 步驟

1. 將整個資料夾上傳至 GitHub（或直接於 Vercel CLI 執行 `vercel --prod`）。
2. 於 Vercel Dashboard 匯入 Repo，Framework Preset 選 **Other**（無需 Build Command）。
3. 部署完成後，於 Vercel Project **Settings → Domains** 綁定你的自訂網址並設定 DNS（A Record / CNAME）。
