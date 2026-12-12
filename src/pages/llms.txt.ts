import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://docs.kutzen.org';

const SECTION_LABELS: Record<string, string> = {
  phantom: 'PHANTOM',
  pharos: 'Pharos',
  synapse: 'Synapse',
};

function getRoute(id: string): string {
  const clean = id.replace(/\/index$/i, '').replace(/^index$/i, '');
  return clean ? `/${clean}/` : '/';
}

function getSection(id: string): string {
  const top = id.split('/')[0];
  return SECTION_LABELS[top] ?? 'General';
}

export const GET: APIRoute = async () => {
  const docs = await getCollection('docs');
  const sorted = [...docs].sort((a, b) => a.id.localeCompare(b.id));

  const grouped = new Map<string, typeof sorted>();
  for (const doc of sorted) {
    const section = getSection(doc.id);
    const list = grouped.get(section) ?? [];
    list.push(doc);
    grouped.set(section, list);
  }

  const lines: string[] = [
    '# docs.kutzen.org',
    '',
    '> Unified technical documentation for PHANTOM, Pharos, and Synapse.',
    '',
    `- Full Markdown corpus: ${SITE}/llms-full.txt`,
    '',
  ];

  for (const [section, entries] of grouped.entries()) {
    lines.push(`## ${section}`, '');
    for (const entry of entries) {
      const route = getRoute(entry.id);
      const desc = entry.data.description ? `: ${entry.data.description}` : '';
      lines.push(`- [${entry.data.title}](${SITE}${route})${desc}`);
    }
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
