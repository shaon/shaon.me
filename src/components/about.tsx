import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { HireButton } from "@/components/hire-button";
import { Intro } from "@/components/intro";
import { site } from "@/lib/site";

// The "About me" column, identical on every page. Blog pages also show the intro and "Let's talk" here.
export function About({ showIntro = false }: { showIntro?: boolean }) {
  return (
    <div className="prose prose-stone [&_h2:first-child]:mt-0! [&_h2:first-child]:pt-0!">
      <section>
        <h2 id="about-me">
          <a href="#about-me">About me</a>
        </h2>
        <Image
          src="/images/avatar.svg"
          alt="Shaon"
          width={400}
          height={400}
          className="float-left mt-0! mr-7 mb-2 w-[3lh] rounded-full"
        />
        <p>
          I currently work on Quay, the open-source container registry, at Red Hat, where I also build agentic SDLC
          workflows with frontier AI models. Before that, AWS ECR and Azure Key Vault. When I’m not working, I’m
          running — one patient mile at a time.
        </p>
        {showIntro && (
          <>
            <Intro />
            <HireButton />
          </>
        )}
        <hr />
        <p>
          <Link href="/blog">Blog</Link>
          {site.socials.map((social) => (
            <Fragment key={social.label}>
              {" · "}
              <a href={social.href}>{social.label}</a>
            </Fragment>
          ))}
        </p>
      </section>
    </div>
  );
}
