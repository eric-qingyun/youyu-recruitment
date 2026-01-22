# 游鱼 YOUYU - 应届生远程招聘平台

一个现代化的应届生远程招聘平台，提供招聘广场、技能学习、求职进度管理和简历编辑等功能。

## 项目特点

- ✨ 现代化的 UI 设计，基于 Tailwind CSS
- 🎯 招聘广场：多维度筛选（岗位类型、就业类型、技能）
- 📚 技能学习：课程分类展示，与招聘广场联动
- 💬 求职进度：实时聊天界面，AI 快捷操作
- 📄 简历编辑器：实时预览，板块管理，智能优化

## 技术栈

- React 19+
- TypeScript
- Vite
- Tailwind CSS
- Lucide Icons

## 本地开发

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看项目

### 构建生产版本

```bash
npm run build
```

构建产物位于 `dist` 目录

## 部署到公网

### 方案 1：使用 Vercel（推荐，免费）

1. [注册 Vercel 账号](https://vercel.com/signup)
2. 安装 Vercel CLI：
   ```bash
   npm i -g vercel
   ```
3. 在项目目录运行：
   ```bash
   vercel
   ```
4. 按提示完成部署，Vercel 会提供一个公网 URL

### 方案 2：使用 Netlify（免费）

1. [注册 Netlify 账号](https://app.netlify.com/signup)
2. 将项目推送到 GitHub/GitLab
3. 在 Netlify 中导入项目
4. 配置构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`

### 方案 3：使用 GitHub Pages（免费）

1. 在项目根目录创建 `vite.config.ts`（如果不存在）：
   ```typescript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'

   export default defineConfig({
     plugins: [react()],
     base: '/your-repo-name/',  // 替换为你的仓库名
   })
   ```
2. 将项目推送到 GitHub
3. 在仓库设置中开启 GitHub Pages
4. 选择 `gh-pages` 分支作为源

### 方案 4：部署到腾讯云 CloudBase

1. [开通云开发环境](https://tcb.cloud.tencent.com/)
2. 在控制台开启"静态网站托管"
3. 使用以下命令上传：
   ```bash
   # 需要先安装 @cloudbase/cli
   npm install -g @cloudbase/cli

   # 登录
   tcb login

   # 初始化（如果需要）
   tcb init

   # 上传 dist 目录
   tcb hosting deploy dist
   ```
4. CloudBase 会提供一个公网 URL

### 方案 5：部署到阿里云 OSS / 腾讯云 COS

1. 开通对象存储服务
2. 创建存储桶并配置静态网站
3. 使用命令行工具或管理控制台上传 `dist` 目录内容

## SEO 优化（让搜索引擎找到你的网站）

部署成功后，可以通过以下方式提高搜索引擎收录：

1. **提交到搜索引擎**
   - 百度站长平台：https://ziyuan.baidu.com/
   - Google Search Console：https://search.google.com/search-console/
   - Bing Webmaster Tools：https://www.bing.com/webmasters/

2. **添加网站地图**
   - 在 `public/` 目录创建 `sitemap.xml`
   - 提交到搜索引擎

3. **优化 meta 标签**
   - 在 `index.html` 中添加适当的 description、keywords

## 项目结构

```
src/
├── components/
│   ├── Header.tsx              # 顶部导航
│   ├── RecruitmentSquare.tsx    # 招聘广场
│   ├── JobDetail.tsx           # 职位详情
│   ├── SkillLearning.tsx        # 技能学习
│   ├── ApplicationProgress.tsx   # 求职进度
│   └── Profile.tsx             # 个人中心
├── types.ts                    # TypeScript 类型定义
├── constants.tsx               # Mock 数据
├── App.tsx                    # 主应用
├── main.tsx                   # 入口文件
└── index.css                   # 全局样式
```

## 功能说明

### 招聘广场
- 左侧筛选栏支持多维度筛选
- 中间职位列表实时更新
- 右侧详情页展示完整职位信息

### 技能学习
- 顶部水平滚动分类标签
- 瀑布流课程卡片展示
- 与招聘广场联动跳转

### 求职进度
- 左侧申请列表状态筛选
- 右侧实时聊天界面
- AI 润色和回复建议功能

### 个人中心
- 左侧简历编辑区
- 右侧实时 A4 预览
- 板块显示/隐藏控制
- 智能一页纸优化
- 简历下载功能

## License

MIT
