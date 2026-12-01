import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [starlight({
    title: '硬件工作台',
    defaultLocale: 'root',
    locales: { root: { label: '简体中文', lang: 'zh-CN' } },
    sidebar: [
      { label: '返回工作台', link: '/' },
      { label: '硬件工程师课程', slug: 'courses/hardware' },
      { label: '阶段一 · 电路基础', collapsed: true, items: [{ autogenerate: { directory: 'courses/hardware/stage-01' } }] },
      { label: '阶段二 · 测量与模拟', collapsed: true, items: [{ autogenerate: { directory: 'courses/hardware/stage-02' } }] },
      { label: '阶段三 · 数字接口', collapsed: true, items: [{ autogenerate: { directory: 'courses/hardware/stage-03' } }] },
      { label: '阶段四 · 电源设计', collapsed: true, items: [{ autogenerate: { directory: 'courses/hardware/stage-04' } }] },
      { label: '阶段五 · 原理图设计', collapsed: true, items: [{ autogenerate: { directory: 'courses/hardware/stage-05' } }] },
      { label: '阶段六 · PCB 与制造', collapsed: true, items: [{ autogenerate: { directory: 'courses/hardware/stage-06' } }] },
      { label: '阶段七 · 上电与排故', collapsed: true, items: [{ autogenerate: { directory: 'courses/hardware/stage-07' } }] },
      { label: '阶段八 · 测试与交付', collapsed: true, items: [{ autogenerate: { directory: 'courses/hardware/stage-08' } }] },
      { label: '专题深造', slug: 'courses/hardware/special-topics' },
      { label: '下载完整 Markdown', link: '/downloads/hardware-engineering.md', attrs: { download: 'hardware-engineering.md' } },
    ],
    disable404Route: true,
    pagefind: false,
    customCss: ['./src/styles/project-docs.css'],
  })],
});
