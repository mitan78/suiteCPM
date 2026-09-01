'use client';

import Image from 'next/image';
import { GlowBackground } from './ui/GlowBackground';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFooter } from '@/redux/footer/footerThunks';
import { selectFooterSettings, selectFooterContact, selectFooterMenus } from '@/redux/footer/footerSelectors';

import { ASSETS } from '@/constants/assets';
import { ArrowUpRight } from 'lucide-react';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

import { FooterColumn, FOOTER_COLUMNS } from '@/constants/navigation';



interface FooterBrandProps {
  brandName?: string;
  tagline?: string;
  columns?: FooterColumn[];
  copyright?: string;
  className?: string;
}

export default function FooterWithFadedBrand({
  brandName = 'SuiteCPM',
  tagline = 'Enterprise Performance Management specialists helping organizations implement, optimize, and manage NetSuite Planning & Budgeting solutions.',
  columns = FOOTER_COLUMNS,
  copyright = '© 2025 SuiteCPM. All rights reserved.',
  className,
}: FooterBrandProps) {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const bgBlobsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaImageRef = useRef<HTMLDivElement>(null);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchFooter() as any);
  }, [dispatch]);

  const settings = useSelector(selectFooterSettings);
  const contact = useSelector(selectFooterContact);
  const menus = useSelector(selectFooterMenus);

  const dynamicTagline = settings?.description || tagline;
  const dynamicCopyright = settings?.copyright_text || copyright;

  const contactLinks = Array.isArray(contact) && contact.length > 0 
    ? contact.flatMap((loc: any, idx: number) => {
        const links = [];
        if (contact.length > 1 && loc.title) {
            links.push({ text: loc.title, url: "#", isHeading: true });
        }
        if (loc.address) links.push({ text: loc.address, url: loc.google_map_url || "#" });
        if (loc.phone) {
            loc.phone.split(/[\/,]/).forEach((p: string) => {
                const trimmed = p.trim();
                if (trimmed) {
                    links.push({ text: trimmed, url: `tel:${trimmed.replace(/[^\d+]/g, '')}` });
                }
            });
        }
        if (loc.email) links.push({ text: loc.email, url: `mailto:${loc.email}` });
        return links;
      })
    : columns[1]?.links || [];

  const dynamicColumns = [
    {
      heading: menus?.[0]?.name || "Quick Links",
      links: (menus?.[0]?.items?.length > 0) ? menus[0].items.map((item: any) => ({ text: item.label, url: item.url })) : columns[0]?.links || []
    },
    {
      heading: "Contact Info",
      links: contactLinks
    }
  ];

  useGSAP(() => {
    if (!footerRef.current) return;

    // Background parallax
    if (bgBlobsRef.current) {
      gsap.to(bgBlobsRef.current.children, {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
        },
      });
    }

    // Content stagger fade up
    gsap.fromTo(
      contentRef.current?.children || [],
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse"
        },
      }
    );

    // Watermark scale up and fade
    gsap.fromTo(
      watermarkRef.current,
      { opacity: 0, scale: 0.85, y: 40 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: watermarkRef.current,
          start: "top 95%",
          toggleActions: "play none none reverse"
        },
      }
    );

    // CTA Reveal
    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          },
        }
      );
    }
  }, { scope: footerRef });

  const handleMouseEnter = () => {
    if (ctaImageRef.current) {
      gsap.to(ctaImageRef.current, { scale: 1.05, duration: 0.7, ease: "power2.out", force3D: true, overwrite: "auto" });
    }
  };

  const handleMouseLeave = () => {
    if (ctaImageRef.current) {
      gsap.to(ctaImageRef.current, { scale: 1, duration: 0.7, ease: "power2.out", force3D: true, overwrite: "auto" });
    }
  };

  return (
    <footer
      ref={footerRef}
      className={cn(
        'w-full relative overflow-hidden bg-background/70 backdrop-blur-xl dark:bg-background/70 dark:backdrop-blur-xl select-none',
        className
      )}
    >

      {/* ── Background glow blobs ── */}
      <GlowBackground ref={bgBlobsRef} color="primary" intensity="medium" />

      {/* ── CTA Above Footer ── */}
      <div className="relative z-10 w-full max-w-350 mx-auto px-6 md:px-12 pt-14">
        <Link href={'/contact'}>
          <div
            ref={ctaRef}
            className="group block relative mb-20 h-70 md:h-90 rounded-[32px] overflow-hidden text-white"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* Background Image animated by GSAP */}
            <div
              ref={ctaImageRef}
              className="absolute inset-0 bg-cover bg-center will-change-transform origin-center"
              style={{ backgroundImage: `url('${ASSETS.images.footerBackground}')` }}
            />
            {/* Dark Overlay gradient for text readability */}
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/40 transition-opacity duration-700 group-hover:opacity-85 pointer-events-none" />

            {/* Content */}
            <div className="relative h-full flex flex-col justify-between p-8 md:p-12">
              <div className="flex justify-between items-start">
                <p className="text-xl md:text-2xl font-light tracking-tight text-white/90">
                  Let's discuss how SuiteCPM can help your organization.
                </p>
                <div className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  <ArrowUpRight className="w-11 h-11 opacity-90 stroke-1" />
                </div>
              </div>

              <h2 className="text-5xl md:text-7xl font-medium tracking-tight">
                Contact
              </h2>
            </div>
          </div>
        </Link>
      </div>

      <div
        ref={contentRef}
        className='relative z-10 w-full max-w-350 mx-auto px-6 md:px-12 pb-10 grid grid-cols-1 md:grid-cols-3 gap-10'
      >
        {/* ── Col 1: Brand ── */}
        <div className='flex flex-col gap-4'>
          <div className='flex items-center gap-2 w-fit transition-transform hover:scale-105'>
            {/* Light mode logo */}
            <Image
              src={ASSETS.images.logoLight}
              alt='SuiteCPM'
              width={150}
              height={150}
              className='block dark:hidden'
              style={{ height: 'auto', width: 'auto' }}
              loading="lazy"
            />
            {/* Dark mode logo */}
            <Image
              src={ASSETS.images.logoDark}
              alt='SuiteCPM'
              width={150}
              height={150}
              className='hidden dark:block'
              style={{ height: 'auto', width: 'auto' }}
              loading="lazy"
            />
          </div>

          <p className='text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed'>
            {dynamicTagline}
          </p>
        </div>

        {/* ── Col 2 & 3: Link columns ── */}
        {dynamicColumns.map((col: { heading: string, links: { text: string, url: string }[] }, ci: number) => (
          <div key={ci} className='flex flex-col gap-4'>
            <p className='text-sm font-semibold text-zinc-900 dark:text-white'>
              {col.heading}
            </p>
            <ul className='flex flex-col gap-2'>
              {col.links.map((link: { text: string, url: string }, li: number) => (
                <li key={li} className='overflow-hidden'>
                  <div className='relative group'>
                    <Link href={link.url}>
                      <span className='inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 transition-all group-hover:translate-x-1 group-hover:text-zinc-900 dark:group-hover:text-white group-hover:opacity-100 opacity-70'>
                        {/* Arrow indicator */}
                        <span className="absolute bottom-0 left-0 h-px bg-[#FFE55B] w-0 transition-all duration-300 group-hover:w-full">
                        </span>
                        {link.text}
                      </span>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ── Animated gradient divider ── */}
      <div className="relative overflow-hidden h-px w-full">
        <div className="absolute inset-0 w-[200%] h-full bg-[linear-gradient(90deg,#301E5F,#FFE55B,#301E5F)] animate-[pulse_6s_ease-in-out_infinite]" />
      </div>

      {/* ── Bottom copyright bar ── */}
      <div>
        <p className='text-center text-xs text-zinc-400 dark:text-zinc-500 py-5 px-6'>
          © {new Date().getFullYear()} {brandName}. All rights reserved
        </p>
      </div>

      {/* ── Faded brand watermark ── */}
      <div ref={watermarkRef} className="pb-6 lg:pb-10 overflow-visible">
        <p
          className='inset-x-0 mt-4 py-8 leading-normal bg-linear-to-b from-[#301E5F]/40 via-[#301E5F]/15 to-[#301E5F]/5 dark:from-[#FFE55B]/40 dark:via-white/20 dark:to-white/5 bg-clip-text text-center font-bold text-transparent animate-pulse'
          style={{ fontSize: 'clamp(1.5rem, 7.5vw, 6.5rem)' }}
        >
          {brandName}
        </p>
      </div>

    </footer>
  );
}

export { FooterWithFadedBrand };