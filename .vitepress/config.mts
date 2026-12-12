import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type DefaultTheme } from 'vitepress';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function extractTitle(filePath: string, fallback: string): string {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const frontmatterTitle = raw.match(/^---[\s\S]*?^title:\s*["']?(.+?)["']?\s*$/m);
  if (frontmatterTitle?.[1]) {
    return frontmatterTitle[1].trim();
  }
  const h1 = raw.match(/^#\s+(.+)$/m);
  if (h1?.[1]) {
    return h1[1].trim();
  }
  return fallback;
}

function loadSectionItems(
  dirName: string,
  emptyFallback: DefaultTheme.SidebarItem[]
): DefaultTheme.SidebarItem[] {
  const targetDir = path.join(rootDir, dirName);
  if (!fs.existsSync(targetDir)) {
    return emptyFallback;
  }

  const entries = fs
    .readdirSync(targetDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'index.md')
    .sort((a, b) => b.name.localeCompare(a.name));

  if (entries.length === 0) {
    return emptyFallback;
  }

  return entries.map((entry) => {
    const slug = entry.name.replace(/\.md$/, '');
    return {
      text: extractTitle(path.join(targetDir, entry.name), slug),
      link: `/${dirName}/${slug}`
    };
  });
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'Scaloptic',
  description: 'Seeing AI clearly at scale — through real evals, field engineering, and useful craft.',
  base: '/scaloptic/',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['README.md', '**/node_modules/**', '.github/**', 'public/**'],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/scaloptic/favicon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/scaloptic/favicon-32x32.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/scaloptic/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/scaloptic/site.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#0f766e' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Scaloptic' }],
    ['meta', { property: 'og:title', content: 'Scaloptic — 用长期尺度的透镜看清 AI' }],
    ['meta', { property: 'og:description', content: 'Seeing AI clearly at scale — through real evals, field engineering, and useful craft.' }],
    ['meta', { property: 'og:url', content: 'https://scaloptic.github.io/scaloptic/' }],
    ['meta', { property: 'og:image', content: 'https://scaloptic.github.io/scaloptic/og-image.png' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Scaloptic — 用长期尺度的透镜看清 AI' }],
    ['meta', { name: 'twitter:description', content: 'Seeing AI clearly at scale — through real evals, field engineering, and useful craft.' }],
    ['meta', { name: 'twitter:image', content: 'https://scaloptic.github.io/scaloptic/og-image.png' }]
  ],

  themeConfig: {
    logo: {
      light: '/logo-light.svg',
      dark: '/logo-dark.svg',
      alt: 'Scaloptic'
    },
    siteTitle: 'Scaloptic',

    nav: [
      { text: '0 号宣言', link: '/MANIFESTO' },
      { text: '内容模板', link: '/templates/' },
      { text: '社群文档', link: '/docs/' },
      { text: '参与贡献', link: '/CONTRIBUTING' },
      {
        text: '交流入口',
        items: [
          { text: 'GitHub Discussions', link: 'https://github.com/scaloptic/scaloptic/discussions' },
          { text: 'GitHub Issues', link: 'https://github.com/scaloptic/scaloptic/issues' },
          { text: '组织主页', link: 'https://github.com/scaloptic' }
        ]
      }
    ],

    sidebar: [
      {
        text: '从这里开始',
        items: [
          { text: '0 号宣言（Manifesto）', link: '/MANIFESTO' },
          { text: '如何参与贡献', link: '/CONTRIBUTING' }
        ]
      },
      {
        text: '探索 · Evals',
        collapsed: false,
        items: loadSectionItems('evals', [
          { text: '冷启动筹备中 · 查看实测模板', link: '/templates/eval-case' }
        ])
      },
      {
        text: '落地 · Field Notes',
        collapsed: false,
        items: loadSectionItems('field-notes', [
          { text: '冷启动筹备中 · 查看复盘模板', link: '/templates/field-note' }
        ])
      },
      {
        text: '应用 · Showcase',
        collapsed: false,
        items: loadSectionItems('showcase', [
          { text: '冷启动筹备中 · 查看作品模板', link: '/templates/showcase-card' }
        ])
      },
      {
        text: '编写模板与运营文档',
        items: [
          { text: '模板总览', link: '/templates/' },
          { text: '边界实测模板 (eval-case)', link: '/templates/eval-case' },
          { text: '工程复盘模板 (field-note)', link: '/templates/field-note' },
          { text: '作品卡片模板 (showcase-card)', link: '/templates/showcase-card' },
          { text: '社群文档总览', link: '/docs/' },
          { text: '群公告一屏版', link: '/docs/announcement' },
          { text: '招募与组织简介', link: '/docs/recruitment' },
          { text: '品牌与组织资产', link: '/docs/brand' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/scaloptic/scaloptic' }
    ],

    editLink: {
      pattern: 'https://github.com/scaloptic/scaloptic/edit/main/:path',
      text: '在 GitHub 上编辑此页'
    },

    search: {
      provider: 'local'
    },

    outline: {
      label: '本页目录',
      level: [2, 3]
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    lastUpdated: {
      text: '最后更新'
    },

    footer: {
      message: '代码遵循 Apache-2.0 · 文章与实测遵循 CC BY-NC 4.0',
      copyright: 'Scaloptic Contributors'
    }
  }
});
