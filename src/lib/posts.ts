import type { ComponentType } from "react";
import { slugs } from "@/content/posts";

type PostMetadata = {
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
};

type PostModule = {
  default: ComponentType;
  metadata: PostMetadata;
};

export type PostSummary = PostMetadata & { slug: string };

function loadPost(slug: string): Promise<PostModule> {
  return import(`@/content/posts/${slug}.mdx`);
}

export async function getPost(slug: string): Promise<PostModule | null> {
  return slugs.includes(slug) ? loadPost(slug) : null;
}

// Newest first.
export async function getPosts(): Promise<PostSummary[]> {
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const { metadata } = await loadPost(slug);
      return { slug, ...metadata };
    }),
  );
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}
