import { site } from "@/lib/site";

export function Intro({ className }: { className?: string }) {
  const [first, second] = site.focusAreas;
  return (
    <p className={className}>
      I’m looking for my next role in{" "}
      <mark className="highlighter highlighter-amber">
        <strong>{first}</strong>
      </mark>{" "}
      or{" "}
      <mark className="highlighter highlighter-sky">
        <strong>{second}</strong>
      </mark>
      . If you’re hiring:
    </p>
  );
}
