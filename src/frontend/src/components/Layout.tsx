import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: ReactNode;
  showNav?: boolean;
  className?: string;
  "data-ocid"?: string;
}

export function Layout({
  children,
  showNav = true,
  className = "",
  "data-ocid": ocid,
}: LayoutProps) {
  return (
    <div
      className="min-h-screen bg-background flex flex-col max-w-lg mx-auto relative"
      data-ocid={ocid}
    >
      <main
        className={[
          "flex-1 flex flex-col",
          showNav ? "pb-[76px]" : "",
          className,
        ].join(" ")}
      >
        {children}
      </main>
      {showNav && <BottomNav />}
    </div>
  );
}
