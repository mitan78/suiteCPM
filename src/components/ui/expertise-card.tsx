'use client';

import React from "react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { ArrowRight } from 'lucide-react';

export interface ExpertiseCardProps {
  title: string;
  description: string;
  index: number;
  icon: React.ElementType;
  href?: string;
  isCta?: boolean;
}

export const ExpertiseCard = ({
  title,
  description,
  index,
  icon: Icon,
  href,
  isCta = false,
}: ExpertiseCardProps) => {
  const router = useRouter();

  const handleClick = () => {
    if (href) {
      router.push(href);
    }
  };

  const formattedIndex = index < 10 ? `0${index}` : index;

  if (isCta) {
    return (
      <motion.div
        onClick={handleClick}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
        className="relative w-full h-full min-h-[340px] rounded-2xl cursor-pointer group bg-white dark:bg-[#14121c] border border-gray-200 dark:border-white/5 overflow-hidden flex flex-col p-8 justify-between hover:border-[#301E5F]/30 dark:hover:border-[#FFE55B]/30 transition-colors duration-300"
      >
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        />
        
        <div className="z-10">
          <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center mb-6">
            <ArrowRight className="w-6 h-6 text-[#301E5F] dark:text-white/70" />
          </div>
          <h3 className="text-[22px] font-extrabold text-gray-900 dark:text-white mb-3">
            {title}
          </h3>
          <p className="text-[15px] text-gray-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        <div className="z-10 mt-8 w-full">
          <div className="w-full py-3 px-4 rounded-xl bg-[#301E5F] dark:bg-[#FFE55B] text-white dark:text-[#110A1F] font-bold text-center flex items-center justify-center gap-2 lg:group-hover:opacity-90 transition-opacity">
            Book a Call <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      onClick={handleClick}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="relative w-full h-full min-h-[340px] rounded-2xl cursor-pointer group bg-white dark:bg-[#14121c] border border-gray-200 dark:border-white/5 overflow-hidden flex flex-col p-8 hover:border-[#301E5F]/30 dark:hover:border-[#FFE55B]/30 transition-colors duration-300"
    >
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }}
      />

      {/* Top Area: Icon & Number */}
      <div className="z-10 flex items-start justify-between w-full">
        <div className="w-12 h-12 rounded-xl bg-[#301E5F]/10 dark:bg-[#FFE55B]/10 flex items-center justify-center border border-[#301E5F]/20 dark:border-[#FFE55B]/20">
          <Icon className="w-6 h-6 text-[#301E5F] dark:text-[#FFE55B]" strokeWidth={2} />
        </div>

        <div className="text-5xl md:text-6xl font-black text-black/5 dark:text-white/5 select-none tracking-tighter -mt-2">
          {formattedIndex}
        </div>
      </div>

      {/* Middle Area: Title & Description */}
      <div className="relative z-10 flex-1 flex flex-col mt-6">
        <h3 className="text-[20px] md:text-[22px] font-extrabold text-gray-900 dark:text-white mb-3">
          {title}
        </h3>
        <p className="text-[14px] md:text-[15px] text-gray-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>

      {/* Bottom Area: Learn More Link */}
      <div className="relative z-10 mt-8 flex items-center gap-2 text-sm font-semibold text-[#301E5F] dark:text-[#FFE55B]">
        Learn more 
        <ArrowRight className="w-4 h-4 lg:group-hover:translate-x-1 transition-transform duration-300" />
      </div>
    </motion.div>
  );
};
