import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageLayout } from "@/components/page-layout";
import { PostList } from "@/components/post-list";
import { getPosts } from "@/lib/posts";

const description = "Notes on reliable software, distributed systems, and running.";

export const metadata: Metadata = {
  title: "Blog",
  description,
};

export default async function Blog() {
  const posts = await getPosts();

  return (
    <PageLayout showIntro>
      <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <h1 className="font-medium">Blog</h1>
      <p className="text-stone-500">{description}</p>
      <PostList posts={posts} />
    </PageLayout>
  );
}
