import course from '../../content/docs/courses/hardware.md?raw';

export function GET() {
  return new Response(course, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': 'attachment; filename="hardware-engineering.md"',
    },
  });
}
