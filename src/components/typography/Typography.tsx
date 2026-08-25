import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

// ── Headings ──

export const Heading1 = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <h1
        ref={ref}
        className={cn(
          "text-5xl md:text-7xl lg:text-[6rem] font-extrabold tracking-tight leading-tight md:leading-none text-slate-900 dark:text-white",
          className
        )}
        {...props}
      >
        {children}
      </h1>
    );
  }
);
Heading1.displayName = "Heading1";

export const Heading2 = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <h2
        ref={ref}
        className={cn(
          "text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white",
          className
        )}
        {...props}
      >
        {children}
      </h2>
    );
  }
);
Heading2.displayName = "Heading2";

export const Heading3 = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={cn(
          "text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white",
          className
        )}
        {...props}
      >
        {children}
      </h3>
    );
  }
);
Heading3.displayName = "Heading3";

// ── Text Elements ──

export const Paragraph = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn(
          "text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed",
          className
        )}
        {...props}
      >
        {children}
      </p>
    );
  }
);
Paragraph.displayName = "Paragraph";

export const Label = forwardRef<HTMLSpanElement, HTMLAttributes<HTMLSpanElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-900 dark:text-slate-100",
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);
Label.displayName = "Label";

export const Caption = forwardRef<HTMLSpanElement, HTMLAttributes<HTMLSpanElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "text-xs md:text-sm font-medium tracking-wide uppercase text-slate-500 dark:text-slate-400",
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);
Caption.displayName = "Caption";
