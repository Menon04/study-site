import type { ReactNode } from "react";
import { Spine, MobileSpine } from "./Spine";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Spine />
      <MobileSpine />
      <main key={typeof window !== "undefined" ? window.location.pathname : ""}
        className="page-enter md:pl-16">
        {children}
      </main>
    </div>
  );
}
