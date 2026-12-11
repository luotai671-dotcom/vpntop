import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  return rss({
    title: 'VpnTop Network Research',
    description: '独立网络传输研究、商业VPN架构对比与23家机场品牌档案。',
    site: context.site ?? 'https://2027vpntop.click',
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.publishedAt),
      description: post.data.description,
      link: `/articles/${post.id}/`,
    })),
  });
}
