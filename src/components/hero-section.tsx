"use client";

import { useRef } from "react";
import HeroBackground from "./HeroBackground";
import Link from "next/link";
import { useParallax } from "@/hooks/useGSAPAnimations";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { OutlineButton } from "@/components/buttons/OutlineButton";
import { Heading1, Paragraph } from "@/components/typography/Typography";
import { AnimatedText } from "@/components/typography/AnimatedText";

export default function HeroSectionOne({ data }: { data?: any }) {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Reusable scroll parallax effect
  useParallax(containerRef, contentRef, { y: 200, opacity: 0, scale: 0.9 }, [data]);

  return (
    <section
      ref={containerRef}
      className="relative w-full flex min-h-[90vh] flex-col items-center justify-center overflow-hidden py-10 md:py-20"
    >
      <HeroBackground />
      {/* Hero content */}
      <div ref={contentRef} className="relative z-10 px-4 w-full max-w-7xl mx-auto transform-gpu">
        <Heading1 className="mx-auto max-w-4xl text-center text-2xl md:text-4xl lg:text-7xl font-bold text-slate-700 dark:text-slate-300 drop-shadow-lg leading-tight md:leading-tight">
          <AnimatedText text={data?.heading || "Transform Financial Planning with NetSuite EPM Excellence"} animation="fade-up" duration={1.2} stagger={0.04} />
        </Heading1>

        <Paragraph className="mx-auto max-w-xl py-4 text-center text-neutral-600 dark:text-neutral-400 animate-initial-fade">
          {data?.sub_heading || "Specialized EPM consulting firm helping mid-market organizations implement, optimize, and manage NetSuite Planning & Budgeting, PBCS, and Cloud EPM solutions with technical precision and business insight."}
        </Paragraph>

        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-4 animate-initial-fade"
          style={{ animationDelay: "0.3s" }}
        >
          <PrimaryButton asChild className="w-60 px-6 py-2">
            <Link href={data?.primary_button_url || "/services"}>{data?.primary_button_label || "View Services"}</Link>
          </PrimaryButton>
          <OutlineButton asChild className="w-60 px-6 py-2">
            <Link href={data?.secondary_button_url || "/contact"}>{data?.secondary_button_label || "Contact Us"}</Link>
          </OutlineButton>
        </div>
      </div>
    </section>
  );
}
