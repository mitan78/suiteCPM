import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface GradientTextProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "accent";
}

export const GradientText = forwardRef<HTMLSpanElement, GradientTextProps>(
  ({ className, variant = "primary", children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "text-transparent bg-clip-text",
          {
            "bg-gradient-to-r from-[#301E5F] to-blue-600 dark:from-[#FFE55B] dark:to-orange-400": variant === "primary",
            "bg-gradient-to-r from-emerald-500 to-teal-500": variant === "secondary",
            "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500": variant === "accent",
          },
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

GradientText.displayName = "GradientText";
