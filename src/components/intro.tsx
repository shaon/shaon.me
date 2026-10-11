import { site } from "@/lib/site";

export function Intro({ className }: { className?: string }) {
  const [first, second] = site.focusAreas;
  return (
    <p className={className}>
      I’m always happy to talk about{" "}
      <mark className="highlighter highlighter-amber">
        <strong>{first}</strong>
      </mark>
      ,{" "}
      <mark className="highlighter highlighter-sky">
        <strong>{second}</strong>
      </mark>
      , and the <mark className="highlighter highlighter-pink">cool things</mark> you’re building:
    </p>
  );
}
