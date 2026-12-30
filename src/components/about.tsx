import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { HireButton } from "@/components/hire-button";
import { Intro } from "@/components/intro";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";

// The "About me" column, identical on every page. Blog pages also show the intro and "Let's talk" here.
export function About({ showIntro = false }: { showIntro?: boolean }) {
  return (
    <div className="prose prose-stone [&_h2:first-child]:mt-0! [&_h2:first-child]:pt-0!">
      <section>
        <SectionHeading id="about-me">About me</SectionHeading>
        <Image
          src="/images/avatar.svg"
          alt="Shaon"
          width={400}
          height={400}
          className="float-left mt-0! mr-7 mb-2 w-[3lh] rounded-full"
        />
        <p>
          I’m from Bangladesh and have lived in Seattle long enough to call it home. I’ve run two half marathons and
          I’m training for a full one now. I write here about reliability, distributed systems, and running, which
          have more in common than you’d think.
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
