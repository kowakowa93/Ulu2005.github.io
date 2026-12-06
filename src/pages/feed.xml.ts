import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPostExcerpt, getPostUrl, getSortedPosts } from '../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getSortedPosts();
  return rss({
    title: 'Ke Blog',
    description: 'A blog for KE.',
    site: context.site ?? 'https://www.keblog.me',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: getPostExcerpt(post),
      link: getPostUrl(post),
    })),
  });
}
