import { site } from "@/lib/site";

export function Intro({ className }: { className?: string }) {
  const [first, second] = site.focusAreas;
  return (
    <p className={className}>
      I’m always interested in talking about{" "}
      <mark className="highlighter highlighter-amber">
        <strong>{first}</strong>
      </mark>
      ,{" "}
      <mark className="highlighter highlighter-sky">
        <strong>{second}</strong>
      </mark>
      , and the cool things you’re building:
    </p>
  );
}
