import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface GlowBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: "low" | "medium" | "high";
  color?: "primary" | "secondary" | "accent";
}

export const GlowBackground = forwardRef<HTMLDivElement, GlowBackgroundProps>(
  ({ className, intensity = "medium", color = "primary", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "absolute inset-0 overflow-hidden pointer-events-none z-0",
          className
        )}
        {...props}
      >
        <div 
          className={cn(
            "absolute top-0 left-0 rounded-full blur-[140px] transform-gpu animate-[pulse_12s_ease-in-out_infinite]",
            {
              "w-[300px] h-[300px]": intensity === "low",
              "w-[500px] h-[500px]": intensity === "medium",
              "w-[800px] h-[800px]": intensity === "high",
              "bg-[#301E5F]/15": color === "primary",
              "bg-[#FFE55B]/10": color === "secondary",
              "bg-indigo-500/10": color === "accent",
            }
          )} 
        />
        <div 
          className={cn(
            "absolute bottom-0 right-0 rounded-full blur-[120px] transform-gpu animate-[pulse_15s_ease-in-out_infinite]",
            {
              "w-[200px] h-[200px]": intensity === "low",
              "w-[400px] h-[400px]": intensity === "medium",
              "w-[600px] h-[600px]": intensity === "high",
              "bg-[#FFE55B]/10": color === "primary",
              "bg-[#301E5F]/15": color === "secondary",
              "bg-purple-500/10": color === "accent",
            }
          )} 
        />
        {children}
      </div>
    );
  }
);

GlowBackground.displayName = "GlowBackground";
