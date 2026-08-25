"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef, useEffect, useRef } from "react";
import gsap from "gsap";

export interface AnimatedTextProps extends HTMLAttributes<HTMLDivElement> {
  text: string;
  animation?: "fade-up" | "fade-in" | "word-reveal";
  delay?: number;
  duration?: number;
  stagger?: number;
}

export const AnimatedText = forwardRef<HTMLDivElement, AnimatedTextProps>(
  ({ className, text, animation = "fade-up", delay = 0, duration = 0.8, stagger = 0.05, ...props }, forwardedRef) => {
    
    // We use a local ref for animation targeting, but we can also expose it if needed
    const localRef = useRef<HTMLDivElement>(null);
    const setRefs = (element: HTMLDivElement) => {
      localRef.current = element;
      if (typeof forwardedRef === 'function') {
        forwardedRef(element);
      } else if (forwardedRef) {
        forwardedRef.current = element;
      }
    };

    useEffect(() => {
      if (!localRef.current) return;
      
      let ctx = gsap.context(() => {
        const elements = localRef.current?.children;
        if (!elements) return;

        if (animation === "fade-up") {
          gsap.fromTo(elements, 
            { opacity: 0, y: 30 }, 
            { opacity: 1, y: 0, duration, stagger, delay, ease: "power3.out" }
          );
        } else if (animation === "word-reveal") {
          gsap.fromTo(elements,
            { y: 100, opacity: 0, rotateX: -45 },
            { y: 0, opacity: 1, rotateX: 0, duration, stagger, delay, ease: "power4.out" }
          );
        } else {
          // fade-in
          gsap.fromTo(elements,
            { opacity: 0 },
            { opacity: 1, duration, stagger, delay, ease: "none" }
          );
        }
      }, localRef);

      return () => ctx.revert();
    }, [animation, delay, duration, stagger, text]);

    // Split text logic
    const renderContent = () => {
      if (animation === "fade-in") {
        return <span className="opacity-0">{text}</span>;
      }
      
      const words = text.split(" ");
      return words.map((word, index) => (
        <span key={index} className="inline-block opacity-0 mr-[0.25em]" style={animation === 'word-reveal' ? { transformOrigin: 'bottom' } : {}}>
          {word}
        </span>
      ));
    };

    return (
      <div
        ref={setRefs}
        className={cn("inline-block", className)}
        {...props}
      >
        {renderContent()}
      </div>
    );
  }
);

AnimatedText.displayName = "AnimatedText";
