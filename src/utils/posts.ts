import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export function getPostSlug(post: BlogPost): string {
  if (post.data.permalink) {
    return post.data.permalink.replace(/^\/+|\/+$/g, '');
  }
  const d = post.data.date;
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const baseSlug = post.id.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '');
  return `${year}/${month}/${baseSlug}`;
}

export function getPostUrl(post: BlogPost): string {
  return `/${getPostSlug(post)}/`;
}

export async function getSortedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatIsoDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatLongDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function getPostExcerpt(post: BlogPost): string {
  const body = post.body ?? '';
  const beforeMore = body.includes('<!--more-->')
    ? body.split('<!--more-->')[0]
    : body.split(/\n\s*\n/).slice(0, 2).join('\n\n');

  // Strip markdown/HTML syntax for a clean plain-text preview
  return beforeMore
    .replace(/```[\s\S]*?```/g, '[code]')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[#*_>`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
