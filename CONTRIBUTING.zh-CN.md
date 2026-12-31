# 开发与维护指南

<p align="center">
  <a href="./CONTRIBUTING.md">English</a> · <strong>简体中文</strong>
</p>

本文档面向 `china-license-plate` 的开发者与维护者，使用说明请参阅 [README.zh-CN.md](./README.zh-CN.md)（[English](./README.md)）。

## 环境要求

- Node.js >= 18（CI 发版使用 Node 24）
- npm >= 9（若使用 npm Trusted Publishing OIDC 需 npm >= 11.5.1）

## 目录结构

```text
china-license-plate/
├── src/
│   ├── index.ts         # 包入口，导出 API 与公共类型
│   ├── core.ts          # GA 36—2018（含第 1、2 号修改单）规格、色板、几何计算
│   ├── glyphs.ts        # 内置 SVG 矢量字形表与查找逻辑
│   └── render.ts        # SVG / HTML 字符串与原生 DOM 挂载渲染（内联样式）
├── demo/
│   ├── index.html       # 落地页入口
│   ├── main.ts          # 交互式预览、图鉴、分类筛选与颜色推导展示
│   ├── dev-glyphs.ts    # 仅开发环境加载的字形总览（生产构建自动移除）
│   ├── style.css        # 落地页样式
│   ├── vite-env.d.ts    # Vite 客户端类型声明
│   └── vite.config.ts   # Vite 配置（通过 PAGES_BASE 控制 GitHub Pages 路径）
├── .github/workflows/
│   ├── ci.yml           # PR / push main：类型检查、库构建、展示页构建
│   ├── pages.yml        # push main：自动部署 GitHub Pages
│   └── release.yml      # push v* tag：校验版本、构建、发布 npm 与 GitHub Release
├── package.json
├── tsconfig.json
└── tsup.config.ts
```

## 常用命令

```bash
# 安装依赖
npm install

# 启动展示页本地开发服务（默认 http://localhost:5173）
npm run dev

# TypeScript 类型检查
npm run typecheck

# 打包库产物（生成 dist/index.js、dist/index.cjs 及 .d.ts/.d.cts）
npm run build

# 构建展示页（模拟 GitHub Pages 二级路径）
PAGES_BASE=/china-license-plate/ npm run demo:build

# 本地预览已构建的展示页
npm run demo:preview

# 预览 npm 发布包内容（确保只有 dist、README*、LICENSE、package.json）
npm pack --dry-run
```

## 开发约束

- **零运行时依赖**：`src/` 下不得引入第三方运行时依赖（如 `lodash` 等），保持开箱即用和最小体积。
- **内联样式**：核心库渲染的所有容器样式、字体栈与 SVG 属性必须保持内联，不依赖外部 CSS 或构建工具插件。
- **HTTP 安全上下文兼容**：禁止使用 `crypto.randomUUID()` 等仅限 HTTPS 的 API；SVG `<defs>` ID 统一使用 `src/render.ts` 中的自增计数器生成。
- **标准依据**：号牌外观与分类以 **GA 36—2018** 及其第 1、2 号修改单为准（修改单覆盖条款以修改单为准，未覆盖条款以原标准为准；拖拉机号牌参照 NY 345.1）。

## CI / CD 工作流

1. **`ci.yml`**：每次推送 `main` 或发起 PR 时执行 `typecheck`、`build` 与 `demo:build`。
2. **`pages.yml`**：每次推送 `main`（或手动触发 `workflow_dispatch`）时自动构建 `demo/` 并部署至 [GitHub Pages](https://liuyuan22.github.io/china-license-plate/)。
3. **`release.yml`**：仅在推送 `v*` tag 时触发，不会因 `main` 普通更新自动发布 npm：
   - 校验 tag 版本号与 `package.json` 中的 `version` 一致；
   - 执行 `npm ci`、`npm run typecheck`、`npm run build`；
   - 执行 `npm publish --provenance --access public`；
   - 自动创建 GitHub Release 并生成 Release Notes。

## 发版流程

### 首次绑定 npm Trusted Publishing（OIDC，仅需一次）

`0.1.0` 在本地执行 `npm publish --access public` 完成占位后：

1. 登录 [npmjs.com](https://www.npmjs.com/)，进入 `china-license-plate` 包的 **Settings → Trusted Publisher**，选择 **GitHub Actions**。
2. 填写：
   - **Organization or user**：`liuyuan22`
   - **Repository**：`china-license-plate`
   - **Workflow filename**：`release.yml`
   - **Environment name**：留空
   - **Allowed actions**：勾选 **`Allow npm publish`**（用于支持 `release.yml` 直接全自动执行 `npm publish`）
3. 保存后，首次通过 CI 推 tag 发布即可完成验证激活。

### 日常发版

确保 `main` 分支工作区干净且已通过检查后，执行：

```bash
npm version patch   # 补丁版本；次版本用 minor，主版本用 major
git push origin main --follow-tags
```

`npm version` 会自动完成：更新 `package.json` 与 `package-lock.json` 版本号 → 创建 git commit → 创建 `vX.Y.Z` tag。`--follow-tags` 会一并推送 tag 并触发 `release.yml`。

> 请勿仅手动执行 `git tag vX.Y.Z` 而不修改 `package.json` 版本号，否则 CI 版本校验会失败。
