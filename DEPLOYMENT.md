# Vercel 部署指南

## 快速部署步驟（5分鐘完成）

### 步驟 1：準備 GitHub 倉庫

1. **建立 GitHub 帳號**（如果還沒有）
   - 訪問 https://github.com
   - 點擊「Sign up」註冊帳號

2. **建立新倉庫**
   - 登錄 GitHub 後，點擊右上角「+」→「New repository」
   - 倉庫名稱：`product-query-app`
   - 選擇「Public」（公開）
   - 點擊「Create repository」

3. **上傳專案代碼到 GitHub**

   在您的電腦上打開終端機，執行以下命令：

   ```bash
   # 進入專案目錄
   cd /path/to/product-query-web

   # 初始化 Git 倉庫
   git init

   # 添加所有文件
   git add .

   # 提交更改
   git commit -m "Initial commit: Product Query System"

   # 添加遠程倉庫（替換 USERNAME 為您的 GitHub 用戶名）
   git remote add origin https://github.com/USERNAME/product-query-app.git

   # 推送到 GitHub
   git branch -M main
   git push -u origin main
   ```

### 步驟 2：在 Vercel 上部署

1. **訪問 Vercel**
   - 打開 https://vercel.com
   - 點擊「Sign Up」

2. **選擇登錄方式**
   - 推薦使用「Continue with GitHub」（用 GitHub 帳號登錄）
   - 授權 Vercel 訪問您的 GitHub 帳號

3. **導入專案**
   - 點擊「New Project」
   - 在「Import Git Repository」中找到 `product-query-app`
   - 點擊「Import」

4. **配置部署設置**
   - **Project Name**: `product-query-app`（或自訂名稱）
   - **Framework Preset**: 選擇「Vite」
   - **Build Command**: `pnpm build`（已自動填充）
   - **Output Directory**: `dist`（已自動填充）
   - **Environment Variables**: 無需設置
   - 點擊「Deploy」

5. **等待部署完成**
   - Vercel 會自動構建和部署您的應用
   - 部署完成後，您會看到「Congratulations!」訊息
   - 您的應用網址會顯示為：`https://product-query-app.vercel.app`

### 步驟 3：驗證部署

1. 點擊「Visit」按鈕或複製網址到瀏覽器
2. 驗證商品查詢系統正常運行
3. 測試所有功能（查詢、新增、修改、刪除等）

---

## 部署後的更新

當您修改代碼後，只需推送到 GitHub，Vercel 會自動重新部署：

```bash
# 修改代碼後
git add .
git commit -m "Update: 新增功能描述"
git push origin main
```

Vercel 會自動檢測到更改並重新構建部署。

---

## 自訂域名（可選）

如果您想使用自己的域名（例如：`query.yourdomain.com`）：

1. 在 Vercel 項目設置中進入「Domains」
2. 添加您的自訂域名
3. 按照 Vercel 的指示更新 DNS 設置
4. 等待 DNS 生效（通常 24-48 小時）

---

## 常見問題

### Q: 部署失敗怎麼辦？
A: 檢查以下幾點：
- 確保 `package.json` 中有 `build` 腳本
- 確保所有依賴都已安裝
- 檢查 Vercel 部署日誌中的錯誤訊息

### Q: 如何查看部署日誌？
A: 在 Vercel 項目頁面點擊「Deployments」標籤，選擇部署記錄查看詳細日誌。

### Q: 部署後數據會丟失嗎？
A: 不會。您的商品數據保存在瀏覽器的 LocalStorage 中，每個用戶的數據是獨立的。

### Q: 可以添加後端數據庫嗎？
A: 可以。目前使用本地 LocalStorage，如需數據庫可以：
- 使用 Firebase（Google 提供的免費後端服務）
- 使用 Supabase（開源 PostgreSQL 後端）
- 自建 Node.js 後端服務

---

## 需要幫助？

- **Vercel 文檔**: https://vercel.com/docs
- **Vite 文檔**: https://vitejs.dev
- **GitHub 幫助**: https://docs.github.com

祝部署順利！🚀
