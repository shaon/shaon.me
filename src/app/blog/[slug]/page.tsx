import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageLayout } from "@/components/page-layout";
import { slugs } from "@/content/posts";
import { getPost } from "@/lib/posts";

// Every post is prerendered from `slugs`, and proxy.ts 404s anything else, so only the
// never-served fallback shell would block on `params`.
export const instant = false;

export async function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return { title: post.metadata.title, description: post.metadata.description };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const { default: Content, metadata } = post;

  return (
    <PageLayout showIntro>
      <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }]} />
      <h1 className="font-medium">{metadata.title}</h1>
      <p className="text-stone-500">{metadata.description}</p>
      <Content />
    </PageLayout>
  );
}
