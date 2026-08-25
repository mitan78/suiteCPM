import { cn } from "@/lib/utils";
import { ReactNode, forwardRef } from "react";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("relative max-w-7xl mx-auto px-6 md:px-12 z-10", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Container.displayName = "Container";
