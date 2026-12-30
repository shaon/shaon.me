import type { ReactNode } from "react";
import { About } from "@/components/about";

// Main content on the left, "About me" on the right (stacked on mobile).
export function PageLayout({ children, showIntro = false }: { children: ReactNode; showIntro?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-[2fr_1fr]">
      <div className="prose prose-stone grid content-start gap-12">
        <section>{children}</section>
      </div>
      <About showIntro={showIntro} />
    </div>
  );
}
