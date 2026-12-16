import { marked } from 'marked';

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  updated?: string; // YYYY-MM-DD, set when a post is refreshed
  tags: string[];
};

// Posts are markdown files in src/content/blog/<slug>.md with a simple frontmatter block:
// ---
// title: ...
// description: ...
// date: 2026-10-24
// updated: 2026-11-10   (optional)
// tags: a, b
// ---
const files = import.meta.glob('/src/content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
}) as Record<string, string>;

function parse(path: string, raw: string) {
  const slug = path.split('/').pop()!.replace(/\.md$/, '');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const fm: Record<string, string> = {};
  for (const line of (match?.[1] ?? '').split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) fm[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
  const meta: PostMeta = {
    slug,
    title: fm.title ?? slug,
    description: fm.description ?? '',
    date: fm.date ?? '1970-01-01',
    updated: fm.updated || undefined,
    tags: (fm.tags ?? '').split(',').map((t) => t.trim()).filter(Boolean)
  };
  return { meta, body: match?.[2] ?? raw };
}

const posts = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  // Hide posts dated in the future so a post can be queued ahead of its publish date.
  .filter((p) => p.meta.date <= new Date().toISOString().slice(0, 10))
  .sort((a, b) => b.meta.date.localeCompare(a.meta.date));

export const listPosts = (): PostMeta[] => posts.map((p) => p.meta);

// Posts sharing the most tags; ties go to the newest.
function related({ slug, tags }: PostMeta): PostMeta[] {
  return posts
    .filter((p) => p.meta.slug !== slug)
    .map((p) => ({ meta: p.meta, score: p.meta.tags.filter((t) => tags.includes(t)).length }))
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((p) => p.meta);
}

export function getPost(slug: string) {
  const post = posts.find((p) => p.meta.slug === slug);
  if (!post) return null;
  return { meta: post.meta, related: related(post.meta), html: marked.parse(post.body, { async: false }) as string };
}
