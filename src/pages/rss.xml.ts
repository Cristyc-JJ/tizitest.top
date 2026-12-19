import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const guides = await getCollection('guides');
  return rss({
    title: '梯子测站 TiziTest · 梯子推荐与资料核验更新',
    description: '梯子推荐排行榜、VPN 品牌核验、套餐对比、客户端教程与 AI 工具网络指南。',
    site: context.site ?? 'https://tizitest.top',
    items: guides.map((g) => ({
      title: g.data.title,
      pubDate: new Date(g.data.publishedAt),
      description: g.data.description,
      link: `/guides/${g.id}/`,
    })),
  });
}
