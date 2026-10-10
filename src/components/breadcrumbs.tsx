import Link from "next/link";
import { Fragment } from "react";

type Crumb = { label: string; href?: string };

// "Home / Blog" above the page title. A crumb without an href is the current page.
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <p className="text-sm text-stone-500">
        {crumbs.map((crumb, i) => (
          <Fragment key={crumb.label}>
            {i > 0 && " / "}
            {crumb.href ? (
              <Link href={crumb.href}>{crumb.label}</Link>
            ) : (
              <span aria-current="page">{crumb.label}</span>
            )}
          </Fragment>
        ))}
      </p>
    </nav>
  );
}
