import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { RefObject } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export const useParallax = (
  triggerRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  options = { y: 200, opacity: 0, scale: 0.9 },
  dependencies: any[] = []
) => {
  useGSAP(
    () => {
      if (!triggerRef.current || !targetRef.current) return;

      gsap.to(targetRef.current, {
        ...options,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: triggerRef, dependencies }
  );
};

export const useStaggerReveal = (
  triggerRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  options: any = { y: 30, opacity: 0, duration: 0.8, stagger: 0.15, scale: 1, ease: "power3.out", rotateX: 0 },
  dependencies: any[] = []
) => {
  useGSAP(
    () => {
      if (!triggerRef.current || !targetRef.current || targetRef.current.children.length === 0) return;

      gsap.fromTo(
        targetRef.current.children,
        { opacity: options.opacity, y: options.y, scale: options.scale || 1, rotateX: options.rotateX || 0 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: options.duration,
          stagger: options.stagger,
          ease: options.ease || "power3.out",
          scrollTrigger: {
            trigger: triggerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: triggerRef, dependencies }
  );
};

export const useReveal = (
  triggerRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  options: any = { y: 50, opacity: 0, duration: 1, ease: "power3.out", rotateX: 0, scale: 1 },
  dependencies: any[] = []
) => {
  useGSAP(
    () => {
      if (!triggerRef.current || !targetRef.current) return;

      gsap.fromTo(
        targetRef.current,
        { opacity: options.opacity, y: options.y, rotateX: options.rotateX || 0, scale: options.scale || 1 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: options.duration,
          ease: options.ease || "power3.out",
          scrollTrigger: {
            trigger: triggerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: triggerRef, dependencies }
  );
};

export const useScrubReveal = (
  triggerRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  options = { y: 50, x: 0, opacity: 0.2, scrub: 1, start: "top 95%", end: "bottom 70%" }
) => {
  useGSAP(
    () => {
      if (!triggerRef.current || !targetRef.current) return;

      gsap.fromTo(
        targetRef.current,
        { opacity: options.opacity, y: options.y || 0, x: options.x || 0 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          ease: "none",
          scrollTrigger: {
            trigger: triggerRef.current,
            start: options.start,
            end: options.end,
            scrub: options.scrub,
          },
        }
      );
    },
    { scope: triggerRef }
  );
};

/**
 * Slide-in reveal with directional support (left, right, bottom).
 * Great for section-level entrances.
 */
export const useSlideInReveal = (
  triggerRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  options: {
    direction?: "left" | "right" | "bottom";
    distance?: number;
    opacity?: number;
    duration?: number;
    ease?: string;
    start?: string;
    delay?: number;
  } = {},
  dependencies: any[] = []
) => {
  useGSAP(
    () => {
      if (!triggerRef.current || !targetRef.current) return;

      const {
        direction = "bottom",
        distance = 80,
        opacity = 0,
        duration = 1,
        ease = "power3.out",
        start = "top 85%",
        delay = 0,
      } = options;

      const fromVars: any = { opacity };
      if (direction === "left") fromVars.x = -distance;
      else if (direction === "right") fromVars.x = distance;
      else fromVars.y = distance;

      gsap.fromTo(targetRef.current, fromVars, {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        ease,
        delay,
        scrollTrigger: {
          trigger: triggerRef.current,
          start,
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: triggerRef, dependencies }
  );
};

/**
 * Scale + subtle rotate entrance — ideal for hero elements or card containers.
 */
export const useScaleReveal = (
  triggerRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  options: {
    scale?: number;
    rotate?: number;
    opacity?: number;
    duration?: number;
    ease?: string;
    start?: string;
    delay?: number;
  } = {},
  dependencies: any[] = []
) => {
  useGSAP(
    () => {
      if (!triggerRef.current || !targetRef.current) return;

      const {
        scale = 0.85,
        rotate = 2,
        opacity = 0,
        duration = 1.2,
        ease = "power3.out",
        start = "top 85%",
        delay = 0,
      } = options;

      gsap.fromTo(
        targetRef.current,
        { opacity, scale, rotate },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration,
          ease,
          delay,
          scrollTrigger: {
            trigger: triggerRef.current,
            start,
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: triggerRef, dependencies }
  );
};

/**
 * Stagger children with directional slide-in.
 * Each child slides in from the specified direction with a stagger delay.
 */
export const useStaggerSlideIn = (
  triggerRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  options: {
    direction?: "left" | "right" | "bottom";
    distance?: number;
    opacity?: number;
    duration?: number;
    stagger?: number;
    ease?: string;
    start?: string;
  } = {},
  dependencies: any[] = []
) => {
  useGSAP(
    () => {
      if (!triggerRef.current || !targetRef.current || targetRef.current.children.length === 0) return;

      const {
        direction = "bottom",
        distance = 60,
        opacity = 0,
        duration = 0.8,
        stagger = 0.12,
        ease = "power3.out",
        start = "top 85%",
      } = options;

      const fromVars: any = { opacity };
      if (direction === "left") fromVars.x = -distance;
      else if (direction === "right") fromVars.x = distance;
      else fromVars.y = distance;

      gsap.fromTo(targetRef.current.children, fromVars, {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        stagger,
        ease,
        scrollTrigger: {
          trigger: triggerRef.current,
          start,
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: triggerRef, dependencies }
  );
};

