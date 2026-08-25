import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";

interface ArrowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  arrowClassName?: string;
}

export const ArrowButton = forwardRef<HTMLButtonElement, ArrowButtonProps>(
  ({ className, children, arrowClassName, asChild, ...props }, ref) => {
    return (
      <AnimatedButton
        ref={ref}
        asChild={asChild}
        className={cn(
          "group flex items-center gap-2 rounded-[32px] px-5 py-2.5 font-medium transition-all",
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <ArrowRight 
          className={cn(
            "w-4 h-4 transition-transform duration-300 group-hover:translate-x-1",
            arrowClassName
          )} 
        />
      </AnimatedButton>
    );
  }
);

ArrowButton.displayName = "ArrowButton";
