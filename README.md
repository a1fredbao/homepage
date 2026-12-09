# Alfred Bao — Homepage

双语个人主页，展示学生、开源开发者、XCPC 选手与玩家四个身份。使用 Vue 3、TypeScript 和 Vite，保持纯静态部署；项目内容、界面文案、交互逻辑与视觉样式分别维护。

## 开发

使用 Bun 1.4.5，与 `packageManager` 和 CI 中固定的版本保持一致。`bunfig.toml` 将依赖源明确设为 npm 官方 registry；依赖版本和完整性摘要记录在 `bun.lock`，不维护 npm lockfile。

```sh
bun install --frozen-lockfile
bun run dev
```

提交前运行：

```sh
bun run check
bun run typecheck
bun test
bun run build
```

`bun run format` 使用 Biome 格式化源码。`bun run check` 同时检查格式、推荐 lint 规则与 import 顺序；`bun run typecheck` 使用 `vue-tsc` 检查 TypeScript 与 Vue 模板。Biome 配置开启实验性的完整 Vue SFC 支持，检查模板、脚本和样式，没有排除业务组件。

`bun run preview` 可以预览 `dist/` 中的生产构建。

## 代码组织

- `src/SiteApp.vue`：应用外壳与首页、文章阅读页之间的路由切换。
- `src/pages/HomePage.vue`：组合首页区块，不集中承载内容数据或动效实现。
- `src/components/`：独立区块、交互组件和原创 SVG 插图；插图各自封装样式。
- `src/content/site.ts`：双语身份、项目与外部链接。
- `src/content/journal.ts`：文章类型、文章数据与查询；初始集合为空。
- `src/i18n/copy.ts`：双语界面文案。
- `src/composables/usePreferences.ts`：语言、主题和偏好的持久化。
- `src/composables/useEditorialMotion.ts`：对官方 Motion API 的局部封装与生命周期处理。
- `src/styles/tokens.css`：颜色、字体、间距等设计变量。
- `src/styles/index.css`：全局样式入口。
- `src/lib/navigation.ts`：与 Vue 和 DOM 无关的 hash 路由解析及对应测试。

修改内容的方法见 [内容维护](docs/content.md)。文章通过 `#journal/<slug>` 路由阅读，正文使用类型化的段落、标题、代码和列表块，不接受任意 HTML，也不要求服务器端路由重写。

视觉保留钴蓝主色，lime green 副色在 `tokens.css` 的 `--secondary` 系列变量中定义。`BrandMark.vue` 是 A、B 共用主干的连字，favicon 使用同一轮廓。CPH-NG、四种身份和随笔使用源码内的矢量插图，无额外图片请求或插图运行时依赖。

区块导航使用浏览器原生平滑滚动，首页与文章页使用 Vue `Transition` 衔接。路由更新后的滚动和焦点交接由应用外壳负责；语言切换只更新内容和元信息。系统启用“减少动态效果”时，滚动和过渡立即完成，插图保持静止。

## 依赖来源

动效使用 [Motion 官方 JavaScript API](https://motion.dev/docs/quick-start) 对应的 npm 包 [`motion`](https://www.npmjs.com/package/motion)，由 Bun 从 npm 官方 registry 安装并通过 `bun.lock` 锁定依赖。当前安装版本为 **15.0.1**；Vue 组件中使用的是 JavaScript API，不是另一套 Vue 组件包。

格式化和 lint 使用 npm 包 [`@biomejs/biome`](https://biomejs.dev/)，当前安装版本为 **2.6.10**。无需下载或执行设计 skill 附带的运行时脚本。

字体直接取自 [Google Fonts 官方仓库中的 Host Grotesk](https://github.com/google/fonts/tree/main/ofl/hostgrotesk) 与 [JetBrains Mono](https://github.com/google/fonts/tree/main/ofl/jetbrainsmono)。`public/fonts/` 保存未修改的 TrueType 变量字体及各自的 OFL 1.1 许可证，并在本站提供字体文件；页面不依赖第三方字体请求。下载文件已核对官方 Git blob 摘要及 TrueType 校验和，CSS 与 preload 声明使用真实的 TTF 格式。

## 部署

Vite 的 `base` 为 `/`。`public/CNAME` 会随其他静态资源自动复制到 `dist/CNAME`；修改自定义域名时更新这个文件。

GitHub Actions 在 push 和 pull request 时使用锁定依赖依次运行格式/lint、类型、测试与构建检查。只有 `main` 分支通过全部检查后才会发布构建产物，继续沿用 `gh-pages` 分支的 GitHub Pages 发布方式；`refactor` 等开发分支只做验证。
