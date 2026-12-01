import { getCollection } from 'astro:content';

export async function GET() {
  const root = 'courses/hardware';
  const pages = await getCollection('docs', ({ id }) => id === root || id.startsWith(root + '/'));
  pages.sort((a, b) => {
    // Keep the elective projects after the numbered stages.
    const key = (id: string) => id.replace('/special-topics', '/zz-special-topics');
    return key(a.id).localeCompare(key(b.id), 'en');
  });
  const sections = pages.map(({ id, data, body }) => {
    const depth = id === root ? 1 : id.includes('/lesson-') ? 3 : 2;
    const text = (body ?? '').trim()
      .replace(/^(#{2,4}) /gm, (_, hashes: string) => '#'.repeat(hashes.length + depth - 1) + ' ')
      .replace(/\]\(\/(?!\/)/g, '](https://esp32-workbench.pages.dev/');
    return '#'.repeat(depth) + ' ' + data.title + '\n\n' + text;
  });
  return new Response(sections.join('\n\n') + '\n', {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': 'attachment; filename="hardware-engineering.md"',
    },
  });
}
