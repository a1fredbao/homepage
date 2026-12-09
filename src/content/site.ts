export type Locale = 'en' | 'zh'

export type LocalizedText = Record<Locale, string>

export const siteLinks = {
  github: 'https://github.com/a1fredbao',
  email: 'mailto:me@alfredbao.cn',
  x: 'https://x.com/Alfred_7c00',
  bilibili: 'https://space.bilibili.com/1638383707',
  codeforces: 'https://codeforces.com/profile/Dr.Alfred',
  atcoder: 'https://atcoder.jp/users/DrAlfred',
  fileShare: 'https://share.alfredbao.cn',
  imageHosting: 'https://image.alfredbao.cn',
  clipboard: 'https://clip.alfredbao.cn',
  cphNg: 'https://github.com/langningchen/cph-ng',
  cpTemplateLibrary: 'https://cplib.alfredbao.cn',
  cpTemplateRepository: 'https://github.com/a1fredbao/cpp-templates',
  muninn: 'https://github.com/a1fredbao/muninn',
  muninnDocs: 'https://muninn.alfredbao.cn/',
  ojBundleHelper: 'https://github.com/a1fredbao/oj-bundle-helper',
  calcite: 'https://github.com/a1fredbao/calcite',
  lynx: 'https://github.com/a1fredbao/lynx',
  homepageRepository: 'https://github.com/a1fredbao/homepage',
} as const

export interface Project {
  id: string
  name: string
  role: LocalizedText
  description: LocalizedText
  tags: string[]
  href?: string
  status: 'active' | 'planned'
}

export const projects: Project[] = [
  {
    id: 'cph-ng',
    name: 'CPH-NG',
    role: { en: 'Maintainer', zh: '项目维护者' },
    description: {
      en: 'Compile, run, judge, and stress-test competitive programming solutions in VS Code.',
      zh: '在 VS Code 里编译、运行和评测程序，也能对拍。',
    },
    tags: ['TypeScript', 'VS Code', 'Competitive programming'],
    href: siteLinks.cphNg,
    status: 'active',
  },
  {
    id: 'cp-template-library',
    name: 'CP Template Library',
    role: { en: 'Personal library', zh: '个人算法模板库' },
    description: {
      en: 'A contest-oriented C++ library, with Library Checker and AOJ verification and printable PDF tooling.',
      zh: '面向 XCPC 的 C++ 算法模板库，用 Library Checker 和 AOJ 验证，也能生成 PDF。',
    },
    tags: ['C++', 'Algorithms', 'XCPC'],
    href: siteLinks.cpTemplateLibrary,
    status: 'active',
  },
  {
    id: 'muninn',
    name: 'muninn',
    role: { en: 'Developer', zh: '开发者' },
    description: {
      en: 'An extensible CLI for memory and problem-solving practice, with training packs and progress tracking.',
      zh: '在终端里练习记忆和解题，支持自定义题包和进度记录，也能用插件扩展功能。',
    },
    tags: ['Python', 'Textual', 'CLI'],
    href: siteLinks.muninn,
    status: 'active',
  },
  {
    id: 'oj-bundle-helper',
    name: 'oj-bundle-helper',
    role: { en: 'Developer', zh: '开发者' },
    description: {
      en: 'Bundle C++ code in VS Code, apply syntax-aware compression, and copy submission-ready source.',
      zh: '在 VS Code 里打包 C++ 代码，按语法压缩后复制，方便提交到 OJ。',
    },
    tags: ['TypeScript', 'Tree-sitter', 'VS Code'],
    href: siteLinks.ojBundleHelper,
    status: 'active',
  },
  {
    id: 'ksp',
    name: 'KSP',
    role: { en: 'Learning project', zh: '学习计划' },
    description: {
      en: 'A Kerbal Space Program learning project. Still in the planning stage.',
      zh: '想围绕 Kerbal Space Program 做些学习和实验，目前还在规划。',
    },
    tags: ['Kerbal Space Program', 'Learning'],
    status: 'planned',
  },
]

export interface Identity {
  id: 'student' | 'developer' | 'competitor' | 'gamer'
  name: LocalizedText
  description: LocalizedText
  detail: LocalizedText
}

export const identities: Identity[] = [
  {
    id: 'student',
    name: { en: 'Student', zh: '高中学生' },
    description: {
      en: 'A high school student in Shanghai.',
      zh: '我在上海读高中。',
    },
    detail: { en: 'Shanghai, China', zh: '中国 · 上海' },
  },
  {
    id: 'developer',
    name: { en: 'Developer', zh: '开源开发者' },
    description: {
      en: 'I build open-source tools and help maintain CPH-NG.',
      zh: '我写开源工具，也参与维护 CPH-NG。',
    },
    detail: { en: 'CPH-NG maintainer', zh: 'CPH-NG 项目维护者' },
  },
  {
    id: 'competitor',
    name: { en: 'Competitor', zh: 'XCPC 选手' },
    description: {
      en: 'An XCPC competitor with a C++ template library of my own.',
      zh: '参加 XCPC，也维护自己的 C++ 算法模板库。',
    },
    detail: { en: 'Algorithms · C++ · XCPC', zh: '算法 · C++ · XCPC' },
  },
  {
    id: 'gamer',
    name: { en: 'Gamer', zh: '游戏玩家' },
    description: {
      en: 'A gamer. Arknights is my favorite.',
      zh: '手游基本只玩《明日方舟》，这也是我最喜欢的游戏。',
    },
    detail: { en: 'Arknights', zh: '明日方舟' },
  },
]
