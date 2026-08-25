import { cn } from "@/lib/utils";
import { ReactNode, forwardRef } from "react";

interface SectionHeadingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  subtitle?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

export const SectionHeading = forwardRef<HTMLDivElement, SectionHeadingProps>(
  (
    { subtitle, title, description, align = "left", className, titleClassName, ...props },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "mb-10 flex flex-col relative z-10",
          align === "center" ? "items-center text-center mx-auto" : "items-start text-left max-w-4xl",
          className
        )}
        {...props}
      >
        {subtitle && (
          <div className={cn("flex items-center gap-3 mb-5", align === "center" && "justify-center")}>
            <div className="h-[2px] w-12 bg-[#301E5F] dark:bg-[#FFE55B] rounded-full" />
            <span className="font-bold text-[#301E5F] dark:text-[#FFE55B] uppercase tracking-[0.2em] text-sm">
              {subtitle}
            </span>
            {align === "center" && (
              <div className="h-[2px] w-12 bg-[#301E5F] dark:bg-[#FFE55B] rounded-full" />
            )}
          </div>
        )}

        <h2
          className={cn(
            "text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight transition-colors duration-300 leading-[1.15]",
            description ? "mb-8" : "mb-0",
            titleClassName
          )}
        >
          {title}
        </h2>

        {description && (
          <div
            className={cn(
              "border-[#301E5F] dark:border-[#FFE55B] py-2",
              align === "center" ? "px-6 border-l-2 border-r-2" : "pl-6 border-l-4"
            )}
          >
            <div className="text-sm md:text-base text-gray-600 dark:text-gray-300 font-medium leading-relaxed max-w-2xl">
              {description}
            </div>
          </div>
        )}
      </div>
    );
  }
);

SectionHeading.displayName = "SectionHeading";
