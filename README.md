# GOLD IN SH*T — 屎里淘金

一本给普通大学生看的非官方校园生存手册，从校园烂事、冷门信息、失败经验和真实生活里淘金。

线上地址：[https://gold-in-shit.vercel.app/](https://gold-in-shit.vercel.app/)

项目当前是纯前端发布验证版：包含 Issue 001、五篇文章详情、固定栏目、编辑部说明、期刊预告和匿名投稿入口。内容与配置均保存在本地文件中，不依赖后端服务。

## 技术栈

- Vite
- React + TypeScript
- React Router
- Tailwind CSS

## 本地运行

需要 Node.js `20.19+` 或 `22.12+`。

```bash
npm install
npm run dev
```

开发服务器默认地址：`http://localhost:5173`。

## 检查与构建

```bash
npm run lint
npm run build
npm run preview
```

一次执行完整检查：

```bash
npm run check
```

构建产物输出到 `dist/`。

## 配置投稿外链

编辑 `src/data/config.ts`：

```ts
export const submitFormUrl = 'https://your-form-url.example'
```

- 地址为空时，投稿单只显示本地暂存提示，不会上传数据。
- 填写地址后，顶部、首屏及投稿区的投稿按钮会在新标签页打开外部表单。
- 可接入飞书表单、腾讯问卷、Tally、Formspree 等服务。

## 部署到 Vercel

### Git 集成

1. 将项目推送到 GitHub、GitLab 或 Bitbucket。
2. 在 Vercel 创建项目并导入仓库。
3. Framework Preset 选择 `Vite`。
4. Build Command 使用 `npm run build`。
5. Output Directory 使用 `dist`。
6. 发布后直接访问任意 `/articles/...` 路径，确认 SPA 路由正常。

项目根目录的 `vercel.json` 已将未知路径重写到 `index.html`，用于支持 React Router 深链接。

### Vercel CLI

```bash
npx vercel
```

首次发布后，建议在 Vercel Preview Deployment 中检查首页、文章详情页、分享卡片和移动端布局，再提升为 Production。

## 内容维护

- 文章：`src/data/articles.ts`
- 固定栏目：`src/data/columns.ts`
- 金句：`src/data/quotes.ts`
- 投稿配置：`src/data/config.ts`
- 分享卡片：`public/og-card.svg`，同时提供转换后的 `public/og-card.png`
- Favicon：`public/favicon.svg`

`index.html` 中的 canonical、`og:url`、`og:image` 和 `twitter:image` 已指向正式 Vercel 域名。

## 数据与隐私

默认状态下，本站不会发送或持久化投稿内容。接入第三方表单后，数据收集、隐私说明和保存期限应以对应服务的配置为准。

## 第一轮冷启动验证方法

先把正式站点发给 10–20 个同学，不解释太多，也不要求转发。每个人只记录四个问题：

- 是否能在几秒内看懂这是什么。
- 是否愿意点开至少一篇文章。
- 是否愿意通过匿名入口投稿。
- “Gold in Shit / 屎里淘金”这个名字是否劝退。

优先记录原话和真实行为，不用“感觉不错”代替反馈。第一轮只验证定位、阅读意愿与投稿意愿，不新增登录、后台或数据库。

## 后续迭代方向

当前目标是验证读者是否看得懂、愿不愿意点开文章、愿不愿意投稿，以及刊名是否影响传播。第一轮验证完成前不增加登录、数据库或复杂后台。

按验证结果再决定是否推进：

- 接入真实投稿表单并补充隐私说明。
- 根据阅读与投稿反馈确定 Issue 002 的选题范围。
- 增加轻量访问统计，观察首页到文章与投稿入口的转化。
- 为正式域名补齐绝对地址的 Open Graph 图片与 canonical URL。
