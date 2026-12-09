# 内容维护

个人信息和项目存放于 `src/content/site.ts`，文章存放于 `src/content/journal.ts`。中英文内容共用同一份结构，通过 `en`、`zh` 两个字段分别维护。

## 修改项目

在 `projects` 数组中添加或修改项目，提供唯一且稳定的 `id`、名称、中英文角色与介绍、技术标签和状态。`href` 是可选的：只有确实存在且适合公开的项目地址才填写。`active` 表示已有实际内容，`planned` 表示规划中；不要为尚未实现的项目编造成果。展示顺序就是数组顺序。

`siteLinks` 集中管理账号、项目与服务地址。账号链接不等于当前竞赛成绩，不应从旧数据推断现时 Rating。

## 添加文章

`journalPosts` 初始为空，不包含示范或虚构文章。发布真实文章时，添加一项满足 `JournalPost` 的数据：

- `slug`：唯一、稳定的英文短路径，建议只用小写字母、数字与连字符。修改已公开的 slug 时需要考虑旧链接。
- `title` 和 `summary`：分别填写中英文标题与摘要。
- `publishedAt`：真实发布日期，使用 `YYYY-MM-DD` 格式。
- `tags`：文章标签。
- `content.en` 和 `content.zh`：对应语言的正文块数组。

正文支持四种原生结构：`paragraph`（`text`）、`heading`（`level: 2 | 3` 与 `text`）、`code`（`language` 与 `code`）、`list`（`items` 与可选 `ordered`）。一级标题由文章标题提供。每个文本字段只放纯文本，不插入 HTML；页面通过 Vue 原生文本渲染和组件呈现正文，而不是把正文传给 `v-html`。

`getPostBySlug(slug)` 根据 slug 查找真实文章，不存在时返回 `undefined`。页面应为不存在的文章显示正常的未找到状态，并保留返回入口。
