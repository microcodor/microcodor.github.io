import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [starlight({
    title: '硬件工作台',
    defaultLocale: 'root',
    locales: { root: { label: '简体中文', lang: 'zh-CN' } },
    disable404Route: true,
    pagefind: false,
    pagination: false,
    customCss: ['./src/styles/project-docs.css'],
  })],
});
