import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface GridBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  pattern?: "dots" | "grid";
}

export const GridBackground = forwardRef<HTMLDivElement, GridBackgroundProps>(
  ({ className, pattern = "grid", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "absolute inset-0 z-0 pointer-events-none opacity-20 dark:opacity-10",
          {
            "bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#ffffff_1px,transparent_1px)]": pattern === "dots",
            "bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] dark:bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)]": pattern === "grid",
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GridBackground.displayName = "GridBackground";
