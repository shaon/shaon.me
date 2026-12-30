import Link from "next/link";
import type { PostSummary } from "@/lib/posts";

export function PostList({ posts }: { posts: PostSummary[] }) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          <p className="mt-1! text-stone-500">{post.description}</p>
        </li>
      ))}
    </ul>
  );
}
