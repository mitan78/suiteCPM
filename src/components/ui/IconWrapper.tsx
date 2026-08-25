import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface IconWrapperProps extends HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "glass" | "primary" | "outline";
}

export const IconWrapper = forwardRef<HTMLDivElement, IconWrapperProps>(
  ({ className, size = "md", variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-xl transition-all",
          {
            "w-8 h-8": size === "sm",
            "w-12 h-12": size === "md",
            "w-16 h-16": size === "lg",
          },
          {
            "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100": variant === "default",
            "bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-lg": variant === "glass",
            "bg-primary text-primary-foreground": variant === "primary",
            "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400": variant === "outline",
          },
          className
        )}
        {...props}
      />
    );
  }
);

IconWrapper.displayName = "IconWrapper";
