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
    ],
    disable404Route: true,
    pagefind: false,
    pagination: false,
    customCss: ['./src/styles/project-docs.css'],
  })],
});
