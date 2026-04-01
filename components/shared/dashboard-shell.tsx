import type { ReactNode } from "react";
import { NoiseBackdrop } from "@/components/shared/shell";

export function DashboardShell({
  header,
  sidebar,
  children,
}: {
  header: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}) {
  return (
    <NoiseBackdrop>
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col px-5 pb-8 pt-5 sm:px-6 xl:px-8">
        {header}
        <div className="mt-6 grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
          {sidebar}
          <div className="space-y-6">{children}</div>
        </div>
      </div>
    </NoiseBackdrop>
  );
}
