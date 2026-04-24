# 🚀 Vercel 快速部署指南（5分鐘）

## 準備工作

您需要：
- GitHub 帳號（免費註冊：https://github.com）
- Vercel 帳號（免費註冊：https://vercel.com）

---

## 部署步驟

### 第 1 步：上傳代碼到 GitHub

1. **建立 GitHub 倉庫**
   - 登錄 GitHub → 點擊「+」→「New repository」
   - 倉庫名稱：`product-query-app`
   - 選擇「Public」
   - 點擊「Create repository」

2. **複製以下命令到您的電腦終端機**（Windows 用戶使用 PowerShell 或 Git Bash）

   ```bash
   cd /path/to/product-query-web
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/product-query-app.git
   git push -u origin main
   ```

   **注意**：將 `YOUR_USERNAME` 替換為您的 GitHub 用戶名

### 第 2 步：在 Vercel 部署

1. **訪問 Vercel**
   - 打開 https://vercel.com
   - 點擊「Sign Up」
   - 選擇「Continue with GitHub」

2. **授權並導入項目**
   - 授權 Vercel 訪問您的 GitHub
   - 點擊「New Project」
   - 選擇 `product-query-app` 倉庫
   - 點擊「Import」

3. **配置設置**
   - **Framework**: Vite（自動選擇）
   - **Build Command**: `pnpm build`（已自動填充）
   - **Output Directory**: `dist`（已自動填充）
   - 點擊「Deploy」

4. **等待部署完成**
   - 部署通常需要 1-2 分鐘
   - 完成後會顯示您的應用網址

### 第 3 步：分享您的應用

部署完成後，您會得到一個網址，例如：
```
https://product-query-app.vercel.app
```

這就是您的 Web App 網址！您可以：
- 分享給同事或客戶
- 在手機上打開
- 在任何地方訪問

---

## 更新應用

修改代碼後，只需推送到 GitHub，Vercel 會自動重新部署：

```bash
git add .
git commit -m "Update: 說明您的修改"
git push origin main
```

---

## 常見問題

**Q: 部署失敗了？**
A: 檢查 Vercel 部署日誌。點擊「Deployments」→ 選擇失敗的部署 → 查看日誌。

**Q: 我的數據會保存嗎？**
A: 會的。數據保存在用戶的瀏覽器中（LocalStorage），不會丟失。

**Q: 可以使用自訂域名嗎？**
A: 可以。在 Vercel 項目設置中點擊「Domains」添加您的域名。

**Q: 免費版有限制嗎？**
A: 免費版支援無限部署和流量，完全足夠商業使用。

---

## 需要幫助？

- Vercel 文檔：https://vercel.com/docs
- GitHub 幫助：https://docs.github.com

祝部署順利！🎉
