import type { ReactNode } from "react";

// An h2 that links to itself, matching the headings rehype-autolink-headings produces in posts.
export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id}>
      <a href={`#${id}`}>{children}</a>
    </h2>
  );
}
