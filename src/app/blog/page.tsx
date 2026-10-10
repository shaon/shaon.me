import type { Metadata } from "next";
import Link from "next/link";
import { About } from "@/components/about";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on reliable software, distributed systems, and running.",
};

export default async function Blog() {
  const posts = await getPosts();

  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-[2fr_1fr]">
      <div className="prose prose-stone grid content-start gap-12">
        <section>
          <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
          <h1 className="font-medium">Blog</h1>
          <p className="text-stone-500">Notes on reliable software, distributed systems, and running.</p>
          <ul>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                <p className="mt-1! text-stone-500">{post.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <About showIntro />
    </div>
  );
}
