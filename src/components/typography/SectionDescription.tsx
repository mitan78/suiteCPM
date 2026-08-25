import { cn } from "@/lib/utils";
import { ReactNode, forwardRef } from "react";

interface SectionDescriptionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  align?: "left" | "center";
}

export const SectionDescription = forwardRef<HTMLDivElement, SectionDescriptionProps>(
  ({ children, className, align = "left", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "border-[#301E5F] dark:border-[#FFE55B] py-2",
          align === "center" ? "px-6 border-l-2 border-r-2" : "pl-6 border-l-4",
          className
        )}
        {...props}
      >
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 font-medium leading-relaxed max-w-2xl">
          {children}
        </p>
      </div>
    );
  }
);

SectionDescription.displayName = "SectionDescription";
