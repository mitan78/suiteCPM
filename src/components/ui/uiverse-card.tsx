'use client';

import React, { useState, useRef, memo } from "react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from 'lucide-react';

function CheckIcon() {
  return (
    <Check className="w-[18px] h-[18px] text-[#301E5F] dark:text-[#FFE55B] lg:group-hover:drop-shadow-[0_0_15px_rgba(48,30,95,0.6)] dark:lg:group-hover:drop-shadow-[0_0_12px_rgba(255,229,91,0.6)] transition-all duration-500" strokeWidth={2.5} />
  );
}

export interface UiverseCardProps {
  title: string;
  description: string;
  features: string[];
  icon: React.ElementType;
  accentColor?: string;
  href?: string;
}

export const UiverseCard = memo(function UiverseCard({
  title,
  description,
  features,
  icon: Icon,
  accentColor = "#FFE55B",
  href,
}: UiverseCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleClick = () => {
    if (href) {
      router.push(href);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onClick={handleClick}
      className="relative w-full h-full min-h-[520px] rounded-[32px] cursor-pointer group bg-white dark:bg-[#110A1F] border border-gray-200 dark:border-white/5 overflow-hidden flex flex-col shadow-xl pb-4 lg:pb-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Background Grid Pattern (Subtle) */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none hidden dark:block"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none block dark:hidden"
        style={{
          backgroundImage: `linear-gradient(to right, #000000 1px, transparent 1px), linear-gradient(to bottom, #000000 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Dynamic Mouse Glow (Linear Style) */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none hidden dark:block"
        animate={{
          background: isHovered
            ? `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(167, 139, 250, 0.15), transparent 40%)`
            : `radial-gradient(0px circle at 0px 0px, transparent, transparent)`,
        }}
        transition={{ type: "tween", ease: "linear", duration: 0.1 }}
      />
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none block dark:hidden"
        animate={{
          background: isHovered
            ? `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(48, 30, 95, 0.18), transparent 40%)`
            : `radial-gradient(0px circle at 0px 0px, transparent, transparent)`,
        }}
        transition={{ type: "tween", ease: "linear", duration: 0.1 }}
      />

      {/* Top Area: Icon & Arrow */}
      <div className="p-8 pb-0 z-10 flex items-start justify-between">
        <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 backdrop-blur-md shadow-sm dark:shadow-lg lg:group-hover:scale-110 lg:group-hover:bg-[#301E5F]/10 dark:lg:group-hover:bg-[#FFE55B]/10 transition-all duration-500">
          <Icon className="w-8 h-8 text-[#301E5F] dark:text-[#FFE55B] lg:group-hover:drop-shadow-[0_0_15px_rgba(48,30,95,0.6)] dark:lg:group-hover:drop-shadow-[0_0_12px_rgba(255,229,91,0.6)] transition-all duration-500" />
        </div>

        <div className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center bg-gray-50 dark:bg-white/5 text-gray-400 dark:text-white/50 lg:group-hover:bg-[#301E5F] dark:lg:group-hover:bg-[#FFE55B] lg:group-hover:text-white dark:lg:group-hover:text-[#110A1F] lg:group-hover:border-[#301E5F] dark:lg:group-hover:border-[#FFE55B] transition-colors duration-500">
          <ArrowRight className="w-[18px] h-[18px] lg:group-hover:-rotate-45 transition-transform duration-500 stroke-[2.5px]" />
        </div>
      </div>

      {/* Bottom Area: Title, Description & Features */}
      <div className="relative p-8 z-10 flex-1 flex flex-col">
        <h3 className="text-[26px] md:text-[28px] font-extrabold text-gray-900 dark:text-white mb-3 tracking-tight lg:group-hover:translate-y-[-4px] transition-transform duration-500">
          {title}
        </h3>

        {/* Description */}
        <p className="text-[15px] text-gray-600 dark:text-zinc-400 leading-relaxed mb-6 line-clamp-2">
          {description}
        </p>

        {/* Features */}
        <div className="flex flex-col gap-3.5 z-10 mt-auto overflow-hidden relative">
          {features?.slice(0, 4).map((feature, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="mt-0.5 shrink-0"><CheckIcon /></div>
              <span className="text-[14px] font-medium text-gray-700 dark:text-zinc-200 leading-snug line-clamp-1">{feature}</span>
            </div>
          ))}
          {features?.length > 4 && (
            <div className="text-[13px] font-semibold text-gray-500 dark:text-zinc-500 mt-2 pl-8">
              + {features.length - 4} more...
            </div>
          )}
        </div>
      </div>

      {/* Hover Bottom Border Accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#301E5F] dark:via-[#FFE55B] to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-700 blur-[2px]" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#301E5F] dark:via-[#FFE55B] to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
});