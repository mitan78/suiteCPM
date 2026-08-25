import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { AnimatedButton } from "./AnimatedButton";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export const PrimaryButton = forwardRef<HTMLButtonElement, PrimaryButtonProps>(
  ({ className, asChild, ...props }, ref) => {
    return (
      <AnimatedButton
        ref={ref}
        asChild={asChild}
        className={cn(
          "rounded-lg bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 shadow-[0_0_15px_rgba(255,255,255,0.1)]",
          className
        )}
        {...props}
      />
    );
  }
);

PrimaryButton.displayName = "PrimaryButton";
