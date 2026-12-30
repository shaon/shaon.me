import Link from "next/link";
import { HireButton } from "@/components/hire-button";
import { Intro } from "@/components/intro";
import { PageLayout } from "@/components/page-layout";
import { PostList } from "@/components/post-list";
import { SectionHeading } from "@/components/section-heading";
import { getPosts } from "@/lib/posts";

const work = [
  {
    company: "Red Hat",
    href: "https://www.redhat.com",
    role: "Software Engineer on Quay, the open-source container registry.",
  },
  {
    company: "Amazon",
    href: "https://aws.amazon.com/ecr/",
    role: "Software Development Engineer on Amazon Elastic Container Registry (ECR).",
  },
  {
    company: "Microsoft",
    href: "https://azure.microsoft.com/products/key-vault/",
    role: "Software Engineer on Azure Key Vault.",
  },
  {
    company: "Smartsheet",
    href: "https://www.smartsheet.com",
    role: "Software Development Engineer on search.",
  },
  {
    company: "Hewlett Packard Enterprise",
    href: "https://www.hpe.com",
    role: "Software Engineer on Eucalyptus, the open-source AWS-compatible private cloud.",
  },
];

export default async function Home() {
  const posts = (await getPosts()).slice(0, 5);

  return (
    <PageLayout>
      <h1 className="font-medium">Hey, I’m Shaon</h1>
      <p className="text-lg">
        I’ve spent over a decade building distributed systems. Search at Smartsheet, Azure Key Vault at Microsoft, and
        two of the big container registries: AWS ECR and now Red Hat Quay, where I build software with AI agents
        across the entire development cycle.
      </p>
      <Intro className="text-lg text-stone-500" />
      <HireButton />

      <SectionHeading id="work">Work</SectionHeading>
      <ul>
        {work.map((job) => (
          <li key={job.company}>
            <strong>
              <a href={job.href}>{job.company}</a>:
            </strong>{" "}
            {job.role}
          </li>
        ))}
      </ul>

      <SectionHeading id="writing">Writing</SectionHeading>
      <PostList posts={posts} />
      <p>
        <Link href="/blog">All posts →</Link>
      </p>
    </PageLayout>
  );
}
