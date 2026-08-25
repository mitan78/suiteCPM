import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { Button } from "@/components/ui/button";

interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ className, asChild, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        asChild={asChild}
        className={cn(
          "cursor-pointer transform transition-all duration-300 hover:-translate-y-1 hover:scale-105",
          className
        )}
        {...props}
      />
    );
  }
);

AnimatedButton.displayName = "AnimatedButton";
