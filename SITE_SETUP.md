# GitHub Pages Public Profile

這個資料夾是一個可直接上傳到 GitHub 的獨立靜態站，目的是快速建立一個公開可讀、長期可用的「身份 / 品牌 / 聯絡方式」門牌頁，方便填 Meta 驗證或 App Review。

## 你先改哪裡

只要先改這個檔：

- `site.json`

建議至少改這幾項：

- `owner_name`
- `verification_note`
- `contacts`
- `primary_links`

如果你要拿去做 Meta 驗證，最好把 `owner_name` 改成你的法定姓名，並確保 email 與送審資料一致。

## 本地預覽

在這個資料夾內執行：

```bash
python3 -m http.server 4173
```

然後打開：

- `http://127.0.0.1:4173`

## 部署到 GitHub Pages

最簡單做法：

1. 在 GitHub 建立一個新的 repo。
2. 把這個資料夾內的所有內容上傳到 repo 根目錄。
3. push 到 `main`。
4. 去 GitHub repo 的 `Settings -> Pages`。
5. 把 source 設為 `GitHub Actions`。
6. 等待 workflow `Deploy GitHub Pages` 跑完。
7. GitHub 會提供一個 `https://<username>.github.io/<repo>/` 網址。

## 檔案說明

- `index.html`: 頁面骨架
- `styles.css`: 樣式
- `app.js`: 讀取 `site.json` 並渲染內容
- `site.json`: 你最常改的公開資料設定
- `.github/workflows/deploy.yml`: GitHub Pages 自動部署
- `.nojekyll`: 關閉 Jekyll 預設處理

## 建議用途

- Meta business verification / app review 的公開網址
- 品牌 / 個人身份門牌頁
- 對外合作聯絡入口

## 不建議直接這樣做的情況

- 你需要完整官網
- 你要放敏感資料
- 你要收集用戶表單資料但未準備私隱政策
