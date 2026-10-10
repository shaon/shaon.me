import type { ComponentType } from "react";
import { slugs } from "@/content/posts";

export type PostMetadata = {
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
};

type PostModule = {
  default: ComponentType;
  metadata: PostMetadata;
};

export async function getPost(slug: string): Promise<PostModule | null> {
  if (!slugs.includes(slug)) return null;
  return import(`@/content/posts/${slug}.mdx`);
}

// Newest first.
export async function getPosts(): Promise<(PostMetadata & { slug: string })[]> {
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const { metadata } = (await getPost(slug))!;
      return { slug, ...metadata };
    }),
  );
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}
