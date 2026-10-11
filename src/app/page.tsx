import { About } from "@/components/about";
import { HireButton } from "@/components/hire-button";
import { Intro } from "@/components/intro";

export default function Home() {
  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-[2fr_1fr]">
      <div className="prose prose-stone grid content-start gap-12">
        <section>
          <h1 className="font-medium">Hey, I’m Shaon</h1>
          <p className="text-lg">
            I’ve spent over a decade building distributed systems. Search at Smartsheet, Azure Key Vault at
            Microsoft, and two of the big container registries: AWS ECR and now Red Hat Quay, where I build software
            with AI agents across the entire development cycle.
          </p>
          <Intro className="text-lg text-stone-500" />
          <HireButton />

          <h2 id="work">
            <a href="#work">Work</a>
          </h2>
          <ul>
            <li>
              <strong>
                <a href="https://www.redhat.com">Red Hat</a>:
              </strong>{" "}
              Software Engineer on Quay, the open-source container registry.
            </li>
            <li>
              <strong>
                <a href="https://aws.amazon.com/ecr/">Amazon</a>:
              </strong>{" "}
              Software Development Engineer on Amazon Elastic Container Registry (ECR).
            </li>
            <li>
              <strong>
                <a href="https://azure.microsoft.com/products/key-vault/">Microsoft</a>:
              </strong>{" "}
              Software Engineer on Azure Key Vault.
            </li>
            <li>
              <strong>
                <a href="https://www.smartsheet.com">Smartsheet</a>:
              </strong>{" "}
              Software Development Engineer on search.
            </li>
            <li>
              <strong>
                <a href="https://www.hpe.com">Hewlett Packard Enterprise</a>:
              </strong>{" "}
              Software Engineer on Eucalyptus, the open-source AWS-compatible private cloud.
            </li>
          </ul>

          <h2 id="personal">
            <a href="#personal">Personal</a>
          </h2>
          {/* TODO: [placeholder] Replace with side projects, or delete this section. */}
          <ul>
            <li>
              <strong>
                <a href="https://example.com">[Side Project]</a>:
              </strong>{" "}
              [Placeholder] Short description of a personal project.
            </li>
          </ul>
        </section>
      </div>
      <About />
    </div>
  );
}
