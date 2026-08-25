"use client";

import React, { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Logo from "./Logo";

gsap.registerPlugin(useGSAP);

export function PreloaderWrapper({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    document.body.style.overflow = "hidden";
    
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        setIsLoading(false);
      }
    });

    const paths = container.current?.querySelectorAll<SVGPathElement>(".logo-container path");
    
    if (paths && paths.length > 0) {
      // Cinematic slow zoom out while drawing
      gsap.set(".logo-container", { scale: 0.95, opacity: 1 });
      tl.to(".logo-container", {
        scale: 1,
        duration: 3.5,
        ease: "sine.out"
      }, 0);

      paths.forEach((path) => {
        const length = path.getTotalLength();
        // Dynamically get the exact fill color of each path (accounts for dark mode & inline styles)
        const computedFill = getComputedStyle(path).fill;
        
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
          fillOpacity: 0,
          stroke: computedFill, // Use the path's own fill color as the brush stroke!
          strokeWidth: 2,
          // Add a stunning glowing effect to the brush stroke
          filter: `drop-shadow(0px 0px 8px ${computedFill})`
        });
      });

      // 1. Brush Sketch Effect: Draw the outlines with glowing strokes
      tl.to(paths, {
        strokeDashoffset: 0,
        duration: 2,
        stagger: 0.25, // Slightly longer stagger for more anticipation
        ease: "power3.inOut"
      }, 0)
      
      // 2. Painting Effect: Fill in the colors smoothly and calm the glow
      .to(paths, {
        fillOpacity: 1,
        strokeOpacity: 0,
        filter: "drop-shadow(0px 0px 0px rgba(0,0,0,0))", // Remove glow once filled
        duration: 1.2,
        stagger: 0.15,
        ease: "power2.out"
      }, "-=1") // Overlap the fill with the end of the drawing
      
      // 3. Hold briefly so the user can admire the completed logo
      .to({}, { duration: 0.5 })
      
      // 4. Smooth Cinematic Exit
      .to(".logo-container", {
        scale: 1.1,
        opacity: 0,
        duration: 0.6,
        ease: "power3.in"
      })
      .to(container.current, {
        opacity: 0,
        duration: 0.6,
        ease: "power2.inOut"
      }, "-=0.4");
    }

  }, { scope: container });

  return (
    <>
      <div
        ref={container}
        style={{ display: isLoading ? "flex" : "none" }}
        className="fixed inset-0 z-9999 flex-col items-center justify-center bg-[#FAFAFA] dark:bg-[#0B0F19]"
      >
        {/* Subtle Background Pattern */}
        <svg
          className="absolute inset-0 h-full w-full opacity-40 dark:opacity-30 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="preloader-cross" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 30 25 L 30 35 M 25 30 L 35 30" stroke="currentColor" className="text-gray-300 dark:text-gray-700" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#preloader-cross)" />
        </svg>

        <div className="relative z-10 w-64 md:w-96 logo-container opacity-0">
          <Logo animatePaths={false} />
        </div>
      </div>

      <div
        className={`relative w-full ${isLoading ? "opacity-0 overflow-hidden h-screen" : "opacity-100 transition-opacity duration-1000 ease-out"}`}
      >
        {children}
      </div>
    </>
  );
}
