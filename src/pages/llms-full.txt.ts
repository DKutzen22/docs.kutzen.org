import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://docs.kutzen.org';

function getRoute(id: string): string {
  const clean = id.replace(/\/index$/i, '').replace(/^index$/i, '');
  return clean ? `/${clean}/` : '/';
}

export const GET: APIRoute = async () => {
  const docs = await getCollection('docs');
  const sorted = [...docs].sort((a, b) => a.id.localeCompare(b.id));

  const sections = sorted.map((entry) => {
    const route = getRoute(entry.id);
    const header = [
      `# ${entry.data.title}`,
      `URL: ${SITE}${route}`,
      entry.data.description ? `Description: ${entry.data.description}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `${header}\n\n${(entry.body ?? '').trim()}`;
  });

  return new Response(sections.join('\n\n---\n\n') + '\n', {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
