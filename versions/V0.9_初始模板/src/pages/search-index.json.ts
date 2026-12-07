import type { APIRoute } from 'astro';
import { getPublishedPosts, formatDate, stripMarkdown } from '../utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const data = posts.map((post) => ({
    id: post.id,
    url: `/blog/${post.id}/`,
    title: post.data.title,
    description: post.data.description,
    category: post.data.category,
    tags: post.data.tags,
    date: formatDate(post.data.pubDate),
    content: stripMarkdown(post.body),
  }));

  return new Response(JSON.stringify(data), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
