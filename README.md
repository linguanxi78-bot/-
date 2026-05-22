# 微熹空間設計 — 網站說明文件

## 📁 資料夾結構

```
weixi-site/
├── index.html          ← 主頁面（唯一的 HTML 檔）
├── css/
│   └── style.css       ← 所有樣式（含 CSS 變數、RWD）
├── js/
│   └── main.js         ← 所有互動功能（FAQ、動畫、導覽列）
├── images/
│   ├── favicon.svg     ← 瀏覽器分頁小圖示
│   └── (放你的作品照片)
└── README.md           ← 本說明文件
```

---

## 🎨 如何修改品牌顏色

打開 `css/style.css`，找到頂部的 `:root { }` 區塊：

```css
:root {
  --ink:       #2C2218;  /* 主文字深棕 */
  --gold:      #B8834A;  /* 暖金（CTA按鈕、強調色）*/
  --gold-lt:   #D4A96A;  /* 淺金（hover 狀態）*/
  --cream:     #FBF6EE;  /* 主背景奶油白 */
  --warm:      #F4E8D4;  /* 交替區塊暖杏色 */
}
```

改這裡就能改全站顏色，不需要一個一個找。

---

## 📝 如何換掉示範文字

| 要換的內容         | 在 index.html 搜尋這個關鍵字     |
|--------------------|----------------------------------|
| 電話 / LINE        | `YOUR_LINE_ID`                   |
| 統計數字           | `320+` / `12` / `98%`           |
| 作品案名           | `吳宅` / `林宅` / `Mou Café`    |
| 見證客戶文字       | `testi-text`                     |
| FAQ 問答           | `faq-item`                       |
| 頁腳版權           | `footer-copy`                    |

---

## 🖼️ 如何換作品照片

1. 把你的照片放進 `images/` 資料夾（建議：JPG，寬 1200px）
2. 打開 `index.html`，搜尋 `unsplash.com`
3. 把每個圖片的 `src` 換成你的路徑，例如：
   ```html
   src="images/project-1.jpg"
   ```

---

## 🚀 上線方式（免費，5 分鐘搞定）

### 方法 A：Netlify Drop（最快）
1. 前往 https://netlify.com/drop
2. 把整個 `weixi-site/` 資料夾拖進去
3. 幾秒後得到 `xxx.netlify.app` 網址
4. 可以在 Netlify 後台設定自訂網域

### 方法 B：GitHub Pages（免費 + 版本控制）
1. 到 https://github.com 建立新 Repository
2. 把整個資料夾上傳
3. 到 Settings → Pages → 選 main branch
4. 得到 `yourname.github.io/weixi-site` 網址

### 方法 C：自訂網域（專業）
1. 在 Cloudflare / GoDaddy 購買 `weixi-design.com.tw`（約 NT$300/年）
2. 連結到 Netlify 或 GitHub Pages
3. 即可用 `weixi-design.com.tw` 對外公開

---

## 📱 響應式斷點

| 裝置       | 斷點        | 說明                        |
|------------|-------------|-----------------------------|
| 桌機       | > 1024px    | 雙欄版型，完整導覽列        |
| 平板橫式   | ≤ 1024px    | 部分單欄，隱藏部分導覽連結  |
| 平板直式   | ≤ 768px     | 全部單欄，隱藏導覽連結      |
| 手機       | ≤ 480px     | 精簡排版，按鈕改為堆疊      |

---

## ✏️ 需要後續新增的頁面

- [ ] 作品集頁 `portfolio.html`
- [ ] 個別案例頁 `case-study.html`
- [ ] 聯絡 / 預約表單頁 `contact.html`
- [ ] 關於我們頁 `about.html`

---

© 2025 微熹空間設計
