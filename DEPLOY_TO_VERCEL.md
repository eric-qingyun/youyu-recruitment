# 部署到 Vercel 详细步骤指南

## 前提条件

✅ 项目已构建完成（`dist` 目录存在）
✅ 您的项目代码：`c:/Users/林泓鑫/CodeBuddy/20260122114801`

---

## 方法一：通过 Vercel Web 界面部署（最简单，无需 Git）

### 步骤 1：注册 Vercel 账号

1. 访问：https://vercel.com/signup
2. 使用 GitHub、GitLab 或 Bitbucket 账号注册
3. 完成邮箱验证

### 步骤 2：手动上传代码（无需 Git）

Vercel 支持直接上传文件夹，方法如下：

1. **登录 Vercel Dashboard**
   - 访问：https://vercel.com/dashboard

2. **创建新项目**
   - 点击 "Add New..." 按钮
   - 选择 "Project"

3. **上传方式选择**
   - 在 Git 选择页面，向下滚动
   - 找到 "Or upload from your computer" 选项
   - 点击进入上传界面

4. **拖拽上传**
   - 将整个项目文件夹拖入上传区域
   - 或者点击 "Select Folder" 选择：
     ```
     c:/Users/林泓鑫/CodeBuddy\20260122114801
     ```

5. **配置项目**
   Vercel 会自动检测配置：
   ```
   Framework: Vite
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

6. **开始部署**
   - 点击 "Deploy" 按钮
   - 等待 1-3 分钟

7. **获取访问地址**
   部署成功后，Vercel 会显示：
   ```
   ✅ Production: https://your-project-name-xxxxx.vercel.app
   ```

---

## 方法二：使用 GitHub + Vercel（推荐，自动持续部署）

### 步骤 1：安装 Git

由于您的系统没有 Git，需要先安装：

**Windows 安装 Git：**
1. 访问：https://git-scm.com/download/win
2. 下载并安装 Git
3. 安装时选择默认选项即可

### 步骤 2：注册 GitHub

1. 访问：https://github.com/signup
2. 创建账号并登录

### 步骤 3：创建 GitHub 仓库

1. 在 GitHub 创建新仓库：
   - Repository name: `youyu-recruitment`
   - Public: 勾选（公开）
   - 点击 "Create repository"

2. 初始化并推送代码（安装 Git 后执行）：
   ```bash
   cd c:/Users/林泓鑫\CodeBuddy\20260122114801
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/youyu-recruitment.git
   git branch -M main
   git push -u origin main
   ```
   *将 YOUR_USERNAME 替换为您的 GitHub 用户名*

### 步骤 4：在 Vercel 导入项目

1. 登录 Vercel：https://vercel.com/dashboard
2. 点击 "Add New..." → "Project"
3. 在 "Import Git Repository" 列表中找到 `youyu-recruitment`
4. 点击 "Import"

5. **配置项目设置**（保持默认即可）：
   ```
   Framework Preset: Vite
   Root Directory: ./
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

6. **点击 Deploy**

### 步骤 5：完成部署

- 等待 2-3 分钟
- 部署成功后会显示访问地址

---

## 方法三：使用 Vercel CLI（高级用户）

### 步骤 1：安装 Vercel CLI

```bash
npm i -g vercel
```

### 步骤 2：登录 Vercel

```bash
vercel login
```

会自动打开浏览器授权登录。

### 步骤 3：部署项目

```bash
cd c:/Users/林泓鑫\CodeBuddy\20260122114801
vercel --prod
```

---

## 部署成功后的操作

### 1. 访问您的网站

Vercel 会提供类似这样的地址：
```
https://youyu-recruitment.vercel.app
https://your-project-name-xxxxx.vercel.app
```

### 2. 自定义域名（可选）

1. 在 Vercel 项目设置中
2. 点击 "Domains" → "Add Domain"
3. 输入您的域名
4. 按提示配置 DNS

### 3. SEO 优化（让搜索引擎收录）

**提交到百度：**
- 访问：https://ziyuan.baidu.com/
- 注册账号 → 网站验证 → 提交链接

**提交到 Google：**
- 访问：https://search.google.com/search-console/
- 添加资源 → 验证所有权 → 提交 sitemap

**添加网站地图（可选）：**

在 `public/` 目录创建 `sitemap.xml`：
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://your-project.vercel.app/</loc>
    <lastmod>2026-01-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

---

## 快速检查清单

部署前确认：
- [x] 项目已构建（存在 dist 目录）
- [x] package.json 中包含 build 脚本
- [x] Vite 配置正确
- [ ] 已选择部署方式（Web 上传 / GitHub / CLI）
- [ ] 已完成部署
- [ ] 已验证网站可访问
- [ ] 已提交到搜索引擎

---

## 常见问题

**Q: 部署后页面空白？**
A: 检查 `vite.config.ts` 中是否设置了正确的 `base` 路径，通常为 `'/'` 即可。

**Q: 构建失败？**
A: 确保在 Vercel 项目设置中 Build Command 为 `npm run build`。

**Q: 如何更新网站？**
- 方法一（GitHub）：推送代码，Vercel 自动部署
- 方法二（Web）：重新上传文件夹
- 方法三（CLI）：再次运行 `vercel --prod`

---

## 需要帮助？

- Vercel 文档：https://vercel.com/docs
- Vite 文档：https://vitejs.dev/
- React 文档：https://react.dev/

---

## 推荐流程

**最快方式（5分钟内完成）：**
1. 注册 Vercel 账号
2. 使用 Web 界面直接上传项目文件夹
3. 等待部署完成
4. 访问公网 URL

**最推荐方式（10分钟，适合长期维护）：**
1. 安装 Git
2. 创建 GitHub 仓库
3. 推送代码
4. Vercel 导入项目
5. 后续更新只需 `git push`

---

祝部署顺利！🚀
