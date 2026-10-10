import { About } from "@/components/about";
import { HireButton } from "@/components/hire-button";
import { Intro } from "@/components/intro";

export default function Home() {
  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-[2fr_1fr]">
      <div className="prose prose-stone grid content-start gap-12">
        <section>
          <h1 className="font-medium">Portfolio</h1>
          <Intro className="text-lg text-stone-500" />
          <HireButton />

          <h2 id="work">
            <a href="#work">Work</a>
          </h2>
          {/* TODO: [placeholder] Replace with real projects. Keep the "Name: description." format. */}
          <ul>
            <li>
              <strong>
                <a href="https://example.com">[Project One]</a>:
              </strong>{" "}
              [Placeholder] One-line description of what you built and the impact it had.
            </li>
            <li>
              <strong>
                <a href="https://example.com">[Project Two]</a>:
              </strong>{" "}
              [Placeholder] Designed and operated a distributed service handling [N] requests per second.
            </li>
            <li>
              <strong>
                [Project Three] <span className="text-stone-400">(Internal)</span>:
              </strong>{" "}
              [Placeholder] A project without a public link — leave the name unlinked.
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
