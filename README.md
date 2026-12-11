# PILLAR Group 研究组网站

使用 Astro、TypeScript、Markdown / MDX 和 GitHub Pages 的静态研究组网站。默认使用英文，导航栏中的“中文”可打开同一页面的简体中文版。现有项目、文章、成员和论文记录都标有示例。四张几何插画为本项目生成，描绘数学形状。成员照片与联系地址留待研究组补充。网站标志取自 [PILLAR Group 的 GitHub 组织头像](https://github.com/PKU-PILLAR-Group)。

## 维护双语内容

英文页面沿用原网址，中文版使用 `/zh/` 前缀。两种语言共用样式、图片、联系邮箱和外部链接。英文站点文案在 `src/data/site.json`，中文站点文案在 `src/data/zh.json`。

给文章、研究项目、论文或成员添加中文译本时，在对应集合的 `zh/` 子目录中创建同名 Markdown 文件。例如 `src/content/blog/geometry-of-a-feature.md` 对应 `src/content/blog/zh/geometry-of-a-feature.md`。翻译标题、摘要、分类、标签、正文和图片说明；日期与作者身份保持一致。中文文件比英文文件多一层目录，图片路径使用 `../../../assets/文件名.webp`。项目的中文关联论文 ID 写作 `zh/representation-record`。成员的 `role` 和论文的 `status` 继续使用原有枚举值，界面会显示相应的中文标签。

两种语言可独立发布。只有一种语言的条目会在页首标明可用语言；同名译本加入后，下一次构建会自动启用双向切换。

## 本地运行

使用 Node.js 24 和 npm，在项目根目录执行：

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。生产预览使用以下命令：

```sh
npm run build
npm run check:links
npm run preview
```

生成的静态文件位于 `dist/`。链接检查会验证所有 HTML 页面中的站内链接、页内锚点、图片、响应式图片候选、CSS 字体资源和 sitemap 链接。代码、样式、图片和字体均可由 GitHub Pages 直接提供。

## 在 GitHub 网页上编辑内容

打开以下目录中的一个现有文件，点击铅笔编辑。新增内容时，复制同类文件的全文，选择 **Add file → Create new file**，粘贴并修改。文件头两条 `---` 之间是 YAML 属性，后面是正文。文件名用小写英文和连字符，例如 `my-first-note.md`。文件名决定公开网址，发布后请保持稳定。每次修改可创建分支并提交 pull request，由组员审阅后合并至 `main`。

| 内容 | 位置 | 编辑要点 |
| --- | --- | --- |
| 站点设置 | `src/data/site.json` | 名称、首页标题、研究方向、简介、联系邮箱、导航与外部资源 |
| 博客 | `src/content/blog/` | 每篇一个文件，自动生成详情页和按日期排序的索引 |
| 项目 | `src/content/projects/` | 每项一个文件，填写主题、摘要、图片及关联论文 |
| 论文 | `src/content/publications/` | 每篇一个文件，填写作者、年份、会议或期刊、状态、资源链接 |
| 成员 | `src/content/people/` | 每人一个文件，填写姓名、角色、研究兴趣、照片及个人链接 |
| 插图和照片 | `src/assets/` | 通过 **Add file → Upload files** 上传，用相对路径引用 |

真实内容请将其 `example` 改为 `false`，移除示例措辞。替换站点名称、首页简介、About 文字和示例内容后，将站点设置中的 `example` 改为 `false`，即可移除页脚中的演示标识。填写 `contactEmail` 后，About 页面会自动显示邮件链接。

### 发布一篇博客

以 `src/content/blog/geometry-of-a-feature.md` 为样本。以下内容可保存到同目录下的新文件：

```yaml
---
title: "文章标题"
date: 2026-04-01
authors: ["作者姓名"]
summary: "用一两句话介绍文章的问题与内容。"
category: "Methods"
tags: ["Geometry", "Methods"]
cover: "../../assets/representations.webp"
alt: "由一系列截面构成的紫色曲面"
featured: false
example: true
---

## 研究问题

在此撰写正文。行内公式示例为 $x^2 + y^2$。
```

`paperUrl` 和 `codeUrl` 为可选属性，填入真实的完整 HTTPS 地址后，文章底部会显示相关链接。省略未提供的字段。将一篇文章设为 `featured: true` 会在博客顶部展示它。多篇入选时展示日期最新的一篇。分类、标签和相关文章均随内容自动更新。

文章支持标准 Markdown 表格、带语言名的围栏代码块、行内公式及用成对 `$$` 包裹的独立公式。正文图片可写作 `![替代文字](../../assets/文件名.webp)`。也可使用 `.mdx`。站内页面链接建议使用相对路径，例如从博客详情页链接研究目录可写 `[Research](../../research/)`，以兼容仓库子路径。

### 添加项目、论文与成员

- **项目**可复制 `src/content/projects/reading-representations.md`。设置 `featured: true` 可展示在首页，`order` 越小排序越靠前。`publications` 数组填写论文文件名，去掉扩展名。构建时会验证关联记录。
- **论文**可复制 `src/content/publications/representation-record.md`。`status` 必须是 `Preprint` 或 `Published`。设置 `selected: true` 可进入首页精选列表。正文填写摘要或引用说明。`links` 支持任意数量的资源，可使用 `Paper`、`Code`、`Supplement` 等标签。
- **成员**可复制 `src/content/people/faculty-profile.md`。`role` 为 `Faculty`、`Students` 或 `Alumni`。`photo` 和 `alt` 可选，例如 `photo: "../../assets/member.jpg"`。省略照片时显示占位图。正文写个人简介，`links` 可添加个人主页或学术档案。

论文与成员使用相同的链接格式。请将下例地址替换为真实链接，或者使用 `links: []`。

```yaml
links:
  - label: "Paper"
    url: "https://example.org/paper"
  - label: "Code"
    url: "https://example.org/code"
```
