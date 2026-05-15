import { getCollection } from "astro:content";

export async function getPublishedPosts() {
  const posts = await getCollection("posts", ({ data }) => !data.draft);

  return posts.sort(
    (a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf(),
  );
}

export async function getPublishedProjects() {
  const projects = await getCollection("projects", ({ data }) => !data.draft);

  return projects.sort((a, b) => {
    if (a.data.featured !== b.data.featured) {
      return a.data.featured ? -1 : 1;
    }

    return a.data.title.localeCompare(b.data.title, "ko-KR");
  });
}

export function getPostPath(slug: string) {
  return `/blog/${slug}/`;
}

export function getProjectPath(slug: string) {
  return `/projects/${slug}/`;
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function getReadingTime(body: string) {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 220));

  return `${minutes}분 읽기`;
}
