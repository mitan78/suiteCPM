import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { AnimatedButton } from "./AnimatedButton";

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export const GradientButton = forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ className, asChild, ...props }, ref) => {
    return (
      <AnimatedButton
        ref={ref}
        asChild={asChild}
        className={cn(
          "bg-[#301E5F] hover:bg-[#201440] dark:bg-[#FFE55B] dark:hover:bg-yellow-300 text-white dark:text-[#301E5F] font-bold shadow-[0_8px_20px_rgba(48,30,95,0.2)] dark:shadow-[0_8px_20px_rgba(255,229,91,0.2)] rounded-full",
          className
        )}
        {...props}
      />
    );
  }
);

GradientButton.displayName = "GradientButton";
