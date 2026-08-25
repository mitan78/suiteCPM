"use client";

import { HTMLMotionProps, motion } from "motion/react";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface PageTransitionProps extends HTMLMotionProps<"div"> {}

export const PageTransition = forwardRef<HTMLDivElement, PageTransitionProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn("w-full h-full flex flex-col flex-1", className)}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

PageTransition.displayName = "PageTransition";
