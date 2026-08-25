import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface PageContainerProps extends HTMLAttributes<HTMLDivElement> {
  withPadding?: boolean;
}

export const PageContainer = forwardRef<HTMLDivElement, PageContainerProps>(
  ({ children, className, withPadding = true, ...props }, ref) => {
    return (
      <main
        ref={ref}
        className={cn(
          "w-full flex flex-col flex-1",
          withPadding && "pt-24 md:pt-32 pb-16 md:pb-24", // Accounting for fixed navbar
          className
        )}
        {...props}
      >
        {children}
      </main>
    );
  }
);

PageContainer.displayName = "PageContainer";
