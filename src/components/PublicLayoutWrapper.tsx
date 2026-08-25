"use client";

import React from "react";
import { NavbarDemo } from "./Navbar";
import FooterWithFadedBrand from "./footer-with-faded-brand";
import { ScrollProgress } from "./ui/scroll-progress";
import { FloatingHomeButton } from "./ui/floating-home-button";

export function PublicLayoutWrapper({ children }: { children: React.ReactNode }) {
  // Render the public layout wrappers
  return (
    <>
      <ScrollProgress />
      <NavbarDemo />
      {children}
      <FooterWithFadedBrand />
      <FloatingHomeButton />
    </>
  );
}
