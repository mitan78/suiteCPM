'use client';

import { useRef } from "react";
import Link from "next/link";
import { Database, LineChart, GitMerge, ShieldCheck, Layers, ArrowRight, BarChart3, TrendingUp, PieChart, Users, Cloud, Settings, Shield, Box, Briefcase, Code, Cpu, Globe, Lightbulb, Monitor, Smartphone, Terminal, Zap } from "lucide-react";
import { useParallax, useSlideInReveal, useStaggerSlideIn } from "@/hooks/useGSAPAnimations";
import { Section } from "./common/Section";
import { Container } from "./common/Container";
import { GradientButton } from "./buttons/GradientButton";

const EXPERTISE_ICONS: Record<string, any> = {
  database: Database,
  chart: LineChart,
  connection: GitMerge,
  shield: ShieldCheck,
  layers: Layers,
  arrow_right: ArrowRight,
  // Add direct map for popular icons
  TrendingUp, BarChart3, PieChart, Database, Users, Cloud, Settings, Shield,
  LineChart, GitMerge, ShieldCheck, Layers, Box, Briefcase, Code, Cpu, Globe,
  Lightbulb, Monitor, Smartphone, Terminal, Zap
};

export function ExpertiseSection({ data }: { data?: any }) {
  const cards = data?.expertise_cards || [];
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // Background parallax
  useParallax(sectionRef, bgRef, { y: 100, opacity: 1, scale: 1 }, [data]);

  // Header slides in from the right
  useSlideInReveal(sectionRef, headerRef, { direction: "right", distance: 70, duration: 1 }, [data]);

  // Cards stagger in from the left
  useStaggerSlideIn(sectionRef, cardsRef, { direction: "left", distance: 60, duration: 0.7, stagger: 0.1 }, [data]);

  return (
    <Section ref={sectionRef} className="py-24 bg-gray-50 dark:bg-[#0B0F19]">

      {/* Background accents */}
      <div ref={bgRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#301E5F]/10 dark:bg-[#301E5F]/25 blur-[150px] animate-pulse"
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#FFE55B]/10 dark:bg-[#FFE55B]/8 blur-[120px] animate-pulse"
        />
        {/* Subtle grid overlay — more visible in dark, barely visible in light */}
        <div
          className="absolute inset-0 opacity-[0.050] dark:opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(48,30,95,1) 1px, transparent 1px), linear-gradient(90deg, rgba(48,30,95,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <Container>
        {/* ── Header ── */}
        <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-[2px] w-12 bg-[#301E5F] dark:bg-[#FFE55B] rounded-full" />
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#301E5F] dark:text-[#FFE55B]">
                {data?.badge || "Our Expertise"}
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight max-w-xl">
              {data?.heading || "Built on Deep Domain Knowledge"}
            </h2>
          </div>

          <p className="text-sm text-gray-500 dark:text-zinc-400 max-w-md leading-relaxed lg:text-right">
            {data?.description || "Beyond our core services, we bring deep functional and technical expertise across every layer of the EPM stack — from strategy to data to training."}
          </p>
        </div>

        {/* ── Card Grid ── */}
        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14 relative z-10">
          {cards.map((item: any, idx: number) => {
            const Icon = EXPERTISE_ICONS[item.iconName] || EXPERTISE_ICONS[item.icon] || Database;
            
            if (item.icon === "arrow_right") {
              return (
                <div key={idx} className="flex flex-col justify-between p-6 rounded-2xl border border-[#301E5F]/30 dark:border-[#FFE55B]/20 bg-gradient-to-br from-[#301E5F]/8 to-[#301E5F]/5 dark:from-[#FFE55B]/10 dark:to-[#301E5F]/10">
                  <div>
                    <div className="h-12 w-12 rounded-xl bg-[#301E5F]/15 dark:bg-[#FFE55B]/20 border border-[#301E5F]/25 dark:border-[#FFE55B]/30 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-[#301E5F] dark:text-[#FFE55B]" />
                    </div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <GradientButton asChild className="mt-6 w-auto text-sm py-2.5 px-5">
                    <Link href="/contact">
                      Book a Call
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </GradientButton>
                </div>
              );
            }

            const linkHref = item.slug ? `/services/${item.slug}` : (item.link_url ? (item.link_url.startsWith('/expertise/') ? `/services/${item.link_url.split('/').pop()}` : item.link_url) : "#");

            return (
              <div key={idx}>
                <Link
                  href={linkHref}
                  className="group flex flex-col h-full p-6 rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] hover:bg-[#301E5F]/5 dark:hover:bg-white/[0.07] hover:border-[#301E5F]/30 dark:hover:border-[#FFE55B]/30 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-none transition-all duration-300 backdrop-blur-sm"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="h-12 w-12 rounded-xl bg-[#301E5F]/10 dark:bg-[#FFE55B]/10 border border-[#301E5F]/20 dark:border-[#FFE55B]/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#301E5F]/20 dark:group-hover:bg-[#FFE55B]/20 transition-all duration-300">
                      <Icon className="w-5 h-5 text-[#301E5F] dark:text-[#FFE55B]" />
                    </div>
                    <span className="text-5xl font-black text-gray-900/[0.04] dark:text-white/[0.04] select-none leading-none">
                      {(idx + 1).toString().padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2 group-hover:text-[#301E5F] dark:group-hover:text-[#FFE55B] transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed flex-1">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-gray-400 dark:text-zinc-500 group-hover:text-[#301E5F] dark:group-hover:text-[#FFE55B] transition-colors duration-300">
                    <span>{item.link_text || "Learn more"}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

      </Container>
    </Section>
  );
}
