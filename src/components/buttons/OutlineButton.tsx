import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { AnimatedButton } from "./AnimatedButton";

interface OutlineButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export const OutlineButton = forwardRef<HTMLButtonElement, OutlineButtonProps>(
  ({ className, asChild, ...props }, ref) => {
    return (
      <AnimatedButton
        ref={ref}
        asChild={asChild}
        className={cn(
          "rounded-lg border border-gray-300 bg-white text-black hover:bg-gray-100 dark:border-white/20 dark:bg-[#0B0F19]/50 dark:text-white dark:hover:bg-white/10 backdrop-blur-sm",
          className
        )}
        {...props}
      />
    );
  }
);

OutlineButton.displayName = "OutlineButton";
