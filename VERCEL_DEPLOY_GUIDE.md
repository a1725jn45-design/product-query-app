# 商品查詢系統 - Vercel 部署指南

## 5 分鐘快速部署步驟

### 第 1 步：建立 GitHub 帳號（如果沒有）
1. 訪問 https://github.com/signup
2. 填入用戶名、郵箱、密碼
3. 完成郵箱驗證

### 第 2 步：建立 GitHub Repository（倉庫）
1. 登錄 GitHub：https://github.com/login
2. 點擊右上角「+」→「New repository」
3. 填入以下信息：
   - **Repository name**: `product-query-app`
   - **Description**: `商品查詢系統`
   - **Visibility**: 選擇「Public」（公開）
4. 點擊「Create repository」按鈕
5. **複製倉庫 URL**（形如 `https://github.com/YOUR_USERNAME/product-query-app.git`）

### 第 3 步：上傳代碼到 GitHub

在您的電腦上打開終端機（Command Prompt、PowerShell 或 Terminal），執行以下命令：

```bash
# 進入專案目錄
cd /path/to/product-query-web

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交代碼
git commit -m "Initial commit - Product Query App"

# 重命名分支為 main
git branch -M main

# 添加遠程倉庫（將 YOUR_USERNAME 替換為您的 GitHub 用戶名）
git remote add origin https://github.com/YOUR_USERNAME/product-query-app.git

# 推送代碼到 GitHub
git push -u origin main
```

**重要**: 將 `YOUR_USERNAME` 替換為您的實際 GitHub 用戶名

### 第 4 步：在 Vercel 部署

1. 訪問 Vercel 官網：https://vercel.com
2. 點擊「Sign Up」按鈕
3. 選擇「Continue with GitHub」
4. 授權 Vercel 訪問您的 GitHub 帳號
5. 點擊「New Project」
6. 在「Import Git Repository」中選擇 `product-query-app`
7. 點擊「Import」
8. **框架選擇**: 選擇「Vite」
9. **構建設置**: 保持默認（已自動檢測）
10. 點擊「Deploy」按鈕
11. 等待 1-2 分鐘，部署完成！

### 第 5 步：獲取您的在線網址

部署完成後，Vercel 會為您生成一個網址，例如：
```
https://product-query-app.vercel.app
```

您可以：
- 📱 在手機上打開
- 🔗 分享給同事或客戶
- 🌍 在任何地方訪問

---

## 常見問題

### Q: 部署需要付費嗎？
**A**: 不需要！Vercel 提供免費的靜態網站託管服務。

### Q: 部署需要多長時間？
**A**: 通常 1-2 分鐘。首次部署可能需要 3-5 分鐘。

### Q: 如何更新已部署的應用？
**A**: 只需推送代碼到 GitHub，Vercel 會自動重新部署。

```bash
# 修改代碼後
git add .
git commit -m "Update: 修改說明"
git push
```

### Q: 如何自訂域名？
**A**: 在 Vercel 項目設置中，點擊「Domains」添加您自己的域名。

### Q: 數據會丟失嗎？
**A**: 不會。所有數據保存在用戶的瀏覽器本地儲存中，不會丟失。

### Q: 可以離線使用嗎？
**A**: 可以。應用支援 PWA（漸進式網頁應用），可以離線使用。

---

## 部署檢查清單

- [ ] 已建立 GitHub 帳號
- [ ] 已建立 GitHub Repository
- [ ] 已上傳代碼到 GitHub
- [ ] 已連接 Vercel 帳號
- [ ] 已部署到 Vercel
- [ ] 已獲得在線網址
- [ ] 已測試應用功能

---

## 技術詳情

**應用類型**: React + Vite 靜態網站
**構建命令**: `pnpm build`
**輸出目錄**: `dist`
**框架**: Vite
**Node 版本**: 18.x 或更高

---

## 需要幫助？

如果遇到問題，請：
1. 檢查 GitHub 倉庫是否正確上傳
2. 查看 Vercel 部署日誌（Deployments 選項卡）
3. 確認 `vercel.json` 配置正確
4. 聯繫 Vercel 支援：https://vercel.com/support

---

**祝部署順利！** 🚀
