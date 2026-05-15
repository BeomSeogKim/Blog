import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPublishedPosts, getPostPath } from "../lib/content";
import { SITE } from "../site.config";

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedDate,
      link: getPostPath(post.data.slug),
      categories: post.data.tags,
    })),
  });
}
