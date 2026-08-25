import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { AnimatedButton } from "./AnimatedButton";

interface GhostButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export const GhostButton = forwardRef<HTMLButtonElement, GhostButtonProps>(
  ({ className, asChild, ...props }, ref) => {
    return (
      <AnimatedButton
        ref={ref}
        asChild={asChild}
        className={cn(
          "rounded-[32px] bg-transparent text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100",
          className
        )}
        {...props}
      />
    );
  }
);

GhostButton.displayName = "GhostButton";
