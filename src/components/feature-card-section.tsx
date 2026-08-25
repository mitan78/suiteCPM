'use client';

import { useRef } from "react";
import Link from "next/link";
import { BarChart3, TrendingUp, PieChart, Database, Users, Cloud, Settings, Shield, Check, ArrowRight, LineChart, GitMerge, ShieldCheck, Layers, Box, Briefcase, Code, Cpu, Globe, Lightbulb, Monitor, Smartphone, Terminal, Zap } from "lucide-react";
import { useState } from "react";
import { useSlideInReveal, useScaleReveal } from "@/hooks/useGSAPAnimations";
import { Section } from "./common/Section";
import { Container } from "./common/Container";
import { SectionHeading } from "./typography/SectionHeading";
import { GradientButton } from "./buttons/GradientButton";
import { OutlineButton } from "./buttons/OutlineButton";
import { GlowBackground } from "./ui/GlowBackground";

const iconMap: Record<string, React.ElementType> = {
  TrendingUp, BarChart3, PieChart, Database, Users, Cloud, Settings, Shield,
  LineChart, GitMerge, ShieldCheck, Layers, Box, Briefcase, Code, Cpu, Globe,
  Lightbulb, Monitor, Smartphone, Terminal, Zap
};

const particlePositions = [
  { left: "10%", top: "20%" },
  { left: "80%", top: "15%" },
  { left: "40%", top: "60%" },
  { left: "70%", top: "80%" },
  { left: "25%", top: "45%" },
  { left: "90%", top: "50%" },
  { left: "15%", top: "85%" },
  { left: "55%", top: "10%" },
  { left: "30%", top: "75%" },
  { left: "85%", top: "90%" },
  { left: "50%", top: "40%" },
  { left: "5%", top: "55%" },
  { left: "95%", top: "30%" },
  { left: "65%", top: "65%" },
  { left: "20%", top: "35%" },
];

export function FeatureCardSection({ data }: { data?: any }) {
  const [safeIndex, setSafeIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Header slides in from the left
  useSlideInReveal(sectionRef, headerRef, { direction: "left", distance: 60, duration: 0.9 }, [data]);
  // Card container scales up with a subtle rotation
  useScaleReveal(sectionRef, containerRef, { scale: 0.92, rotate: 1, duration: 1, delay: 0.15 }, [data]);

  const homeServices = data?.services || [];
  if (!homeServices.length) return null;

  const activeSolution = homeServices[safeIndex] || homeServices[0];
  
  const iconList = [TrendingUp, BarChart3, PieChart];
  const ActiveIcon = iconList[safeIndex % iconList.length] || TrendingUp;

  return (
    <Section ref={sectionRef} className="py-24 bg-white dark:bg-background">

      {/* 9. Floating Particles Background */}
      {particlePositions.map((pos, i) => (
        <div
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-[#FFE55B] z-0 opacity-40 animate-pulse"
          style={{ ...pos, animationDuration: `${4 + (i % 5)}s` }}
        />
      ))}

      <GlowBackground color="primary" intensity="medium" className="transform-gpu" />

      <Container>
        <SectionHeading
          ref={headerRef}
          subtitle={data?.badge || "What We Do"}
          title={data?.heading || "Our Core Services"}
          description={data?.description || "Comprehensive EPM solutions tailored to your organization's needs."}
        />

        <div ref={containerRef} className="flex flex-col lg:flex-row gap-0 bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-2xl relative z-10">

          {/* Left Sidebar - Tabs */}
          <div className="w-full lg:w-1/3 flex flex-col border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-white/10 bg-gradient-to-b from-[#301E5F]/5 to-transparent dark:from-[#301E5F]/10">
            {homeServices.map((solution: any, idx: number) => {
              const isActive = safeIndex === idx;
              const Icon = iconMap[solution.iconName] || TrendingUp;
              return (
                <button
                  key={idx}
                  onClick={() => setSafeIndex(idx)}
                  className={`cursor-pointer flex items-center gap-3 p-4 lg:p-5 text-left transition-all duration-300 border-b border-gray-200 dark:border-white/10 last:border-b-0 relative overflow-hidden group hover:shadow-[0_0_30px_rgba(48,30,95,0.05)] dark:hover:shadow-[0_0_40px_rgba(255,229,91,0.03)] ${isActive ? 'bg-[#301E5F]/5 dark:bg-white/[0.03]' : ''}`}
                  aria-label={`View details for ${solution.title}`}
                >
                  {/* Active Indicator Line */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#301E5F] dark:bg-[#FFE55B]" />
                  )}

                  <div className={`relative z-10 p-2.5 rounded-xl shrink-0 transition-colors duration-300 ${isActive ? "bg-[#301E5F]/10 dark:bg-[#FFE55B]/10" : "bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-white/10 group-hover:border-gray-300 dark:group-hover:border-white/20"}`}>
                    <Icon className={`w-5 h-5 ${isActive ? "text-[#301E5F] dark:text-[#FFE55B]" : "text-gray-500 dark:text-gray-400"}`} />
                  </div>

                  <span className={`relative z-10 font-semibold text-sm leading-snug transition-colors duration-300 ${isActive ? "text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-400"}`}>
                    {solution.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right Content */}
          <div className="relative w-full lg:w-2/3 p-6 lg:p-10 flex items-center bg-white dark:bg-[#111] overflow-hidden">
            <div className="absolute right-8 top-0 text-[180px] font-black text-[#301E5F]/5 dark:text-white/[0.03] pointer-events-none select-none transition-opacity duration-500">
              {String(safeIndex + 1).padStart(2, "0")}
            </div>

            <div className="w-full relative z-10 flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-500" key={safeIndex}>
              <div className="mb-5 flex justify-start">
                <div className="h-14 w-14 rounded-2xl bg-[#301E5F]/10 dark:bg-[#FFE55B]/10 flex items-center justify-center border border-[#301E5F]/20 dark:border-[#FFE55B]/20 shadow-md animate-[bounce_4s_infinite]">
                  <ActiveIcon className="h-7 w-7 text-[#301E5F] dark:text-[#FFE55B]" />
                </div>
              </div>

              <h3 className="text-xl lg:text-2xl font-extrabold text-gray-900 dark:text-white mb-3 leading-snug tracking-tight max-w-lg">
                {activeSolution.title}
              </h3>

              <div className="h-0.5 w-14 bg-gradient-to-r from-[#301E5F] to-blue-500 dark:from-[#FFE55B] dark:to-orange-400 rounded-full mb-5" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                {activeSolution.points?.map((feature: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3 group cursor-default animate-in fade-in slide-in-from-bottom-2" style={{ animationDelay: `${idx * 50}ms`, animationFillMode: "both" }}>
                    <div className="mt-0.5 shrink-0 h-6 w-6 rounded-full bg-[#301E5F]/10 dark:bg-[#FFE55B]/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:bg-[#301E5F]/20 dark:group-hover:bg-[#FFE55B]/20">
                      <Check className="w-3 h-3 text-[#301E5F] dark:text-[#FFE55B]" strokeWidth={3} />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 leading-snug">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200 dark:border-white/10 w-full">
                <GradientButton asChild className="w-full sm:w-auto text-xs md:text-sm py-2.5 px-4 md:px-5">
                  <Link href={activeSolution.primary_button_url ? (activeSolution.primary_button_url.startsWith('/services/') ? `/services/${activeSolution.primary_button_url.split('/').pop()}` : activeSolution.primary_button_url) : `/services/${activeSolution.slug}`}>
                    <span>{activeSolution.primary_button_label || "Learn More"}</span>
                    <ArrowRight className="w-3 h-3 md:w-4 md:h-4 ml-2" strokeWidth={2.5} />
                  </Link>
                </GradientButton>
                <OutlineButton asChild className="w-full sm:w-auto border-2 border-[#301E5F] text-[#301E5F] bg-transparent hover:bg-[#301E5F]/5 dark:border-white dark:text-white dark:hover:bg-white/5 rounded-full text-xs md:text-sm py-2 px-4 md:py-2.5 md:px-5">
                  <Link href={activeSolution.secondary_button_url || "/contact"}>
                    <span>{activeSolution.secondary_button_label || "Book Consultation"}</span>
                  </Link>
                </OutlineButton>
              </div>

            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
