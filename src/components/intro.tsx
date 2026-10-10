import Link from "next/link";
import { site } from "@/lib/site";

export function Intro({ className }: { className?: string }) {
  const [first, second] = site.focusAreas;
  return (
    <p className={className}>
      I’m looking for my next role in{" "}
      <Link href={first.href}>
        <strong>{first.label}</strong>
      </Link>{" "}
      or{" "}
      <Link href={second.href}>
        <strong>{second.label}</strong>
      </Link>
      . If you’re hiring:
    </p>
  );
}
