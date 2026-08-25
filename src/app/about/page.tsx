"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import * as LucideIcons from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { useStaggerReveal } from "@/hooks/useGSAPAnimations";
import { useDispatch, useSelector } from "react-redux";
import { fetchAbout } from "@/redux/about/aboutThunks";
import { selectAboutSections } from "@/redux/about/aboutSelectors";
import Link from "next/link";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// ── Dynamic Icon getter ──
const getIcon = (iconName: string, fallback: React.ElementType) => {
    if (!iconName) return fallback;
    const pascalCaseName = iconName
        .split(/[-_]+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join('');
    return (LucideIcons as any)[pascalCaseName] || fallback;
};

// ── Animated Counter Component ──
const AnimatedCounter = ({ value, duration = 2 }: { value: number, duration?: number }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (inView) {
            let start = 0;
            const end = value;
            if (start === end) return;
            const totalFrames = Math.round((duration * 1000) / 16);
            const increment = end / totalFrames;
            
            let timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);
            return () => clearInterval(timer);
        }
    }, [value, duration, inView]);

    return <span ref={ref}>{count.toLocaleString()}</span>;
};


export default function AboutPage() {
    const dispatch = useDispatch();
    const aboutSections: any = useSelector(selectAboutSections);

    React.useEffect(() => {
        dispatch(fetchAbout() as any);
    }, [dispatch]);

    // ── REFS ──
    const containerRef = useRef<any>(null);
    const heroRef = useRef<any>(null);
    const bentoRef = useRef<any>(null);
    const statsRef = useRef<any>(null);
    const featuresRef = useRef<any>(null);
    const processRef = useRef<any>(null);
    const timelineRef = useRef<any>(null);
    const leadershipRef = useRef<any>(null);

    useStaggerReveal(bentoRef, bentoRef, { y: 50, opacity: 0, duration: 0.8, stagger: 0.1 });
    useStaggerReveal(featuresRef, featuresRef, { y: 50, opacity: 0, duration: 0.8, stagger: 0.1 });
    useStaggerReveal(processRef, processRef, { x: -50, opacity: 0, duration: 0.8, stagger: 0.1 });
    useStaggerReveal(leadershipRef, leadershipRef, { scale: 0.9, opacity: 0, duration: 0.8, stagger: 0.1 });

    useGSAP(() => {
        if (!containerRef.current) return;

        // Hero Exit Parallax
        gsap.to(".hero-title-exit", {
            y: -150, opacity: 0, scale: 0.95,
            scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1 }
        });

        // Timeline Line Fill
        gsap.fromTo(".timeline-line-fill", 
            { height: "0%" },
            { height: "100%", scrollTrigger: { trigger: ".timeline-container", start: "top center", end: "bottom center", scrub: 1 }}
        );

        // Timeline Items Reveal
        const tlItems = gsap.utils.toArray(".timeline-item") as Element[];
        tlItems.forEach((item) => {
            gsap.from(item, {
                opacity: 0, y: 30, duration: 1,
                scrollTrigger: { trigger: item, start: "top 85%" }
            });
        });

    }, { scope: containerRef });

    // ── CMS MAPPING & FALLBACKS ──
    
    const hero = {
        badge: aboutSections?.about_hero?.badge || 'Enterprise Grade EPM',
        heading1: aboutSections?.about_hero?.heading || 'Redefining',
        heading2: aboutSections?.about_hero?.highlighted_heading || 'Performance.',
        subheading: aboutSections?.about_hero?.sub_heading || 'We are architects of financial intelligence, driving predictable growth through advanced NetSuite EPM solutions.',
        scrollCta: aboutSections?.about_hero?.scroll_text || 'Scroll to explore',
    };

    const missionData = aboutSections?.about_mission_vision || {};
    const fallbackCards = [
        { key: 'mission', icon: 'Target', title: 'Our Mission', colorClass: 'blue', description: 'To empower organizations with the clarity, agility, and foresight needed to navigate complex financial landscapes.' },
        { key: 'vision', icon: 'Lightbulb', title: 'Our Vision', colorClass: 'purple', description: 'To be the premier partner for NetSuite EPM transformations globally.' },
        { key: 'story', icon: 'BookOpen', title: 'Our Story', colorClass: 'emerald', description: 'Founded on the belief that disconnected data leads to disconnected decisions, we bridge the gap between operations and finance.' },
    ];
    
    // Extract only the card objects (ignore heading, description, etc.)
    const rawCards = Object.entries(missionData)
        .filter(([k, v]: [string, any]) => typeof v === 'object' && v !== null && v.title && v.description);
        
    const missionCards = rawCards.length > 0
        ? rawCards.map(([k, v]: [string, any], i) => ({ 
            key: k, 
            icon: v.icon || fallbackCards[i % fallbackCards.length].icon, 
            title: v.title, 
            colorClass: fallbackCards[i % fallbackCards.length].colorClass, 
            description: v.description 
        }))
        : fallbackCards;

    const mission = {
        heading: missionData.heading || 'The gap we',
        highlighted: missionData.highlighted_heading || 'bridge.',
        stickyBody: missionData.description || 'Founded on the belief that disconnected data leads to disconnected decisions.',
        cards: missionCards,
    };

    // Bento Grid (Core Values)
    const fallbackValues = [
        { icon: 'shield', title: 'Integrity & Trust', description: 'We build long-lasting partnerships through honest, transparent communication. No black boxes, just clear methodologies.' },
        { icon: 'lightning', title: 'Relentless Innovation', description: 'Pushing the boundaries of what NetSuite EPM can achieve for your business.' },
        { icon: 'target', title: 'Precision', description: 'Flawless execution in every model, script, and allocation.' },
        { icon: 'users', title: 'Collaborative Synergy', description: 'We embed ourselves in your finance team to deeply understand your operations.' },
    ];
    const defaultColors = ['from-blue-500/20 to-purple-500/20', 'from-yellow-500/20 to-orange-500/20', 'from-emerald-500/20 to-teal-500/20', 'from-rose-500/20 to-pink-500/20'];
    
    const values = {
        heading: aboutSections?.about_core_values?.heading || 'The SuiteCPM DNA',
        subheading: aboutSections?.about_core_values?.description || 'The immutable core values that govern our methodology.',
        values: (aboutSections?.about_core_values?.values || fallbackValues).map((val: any, idx: number) => ({
            icon: val.icon,
            title: val.title,
            color: defaultColors[idx % defaultColors.length],
            desc: val.description
        })),
    };

    // NEW SECTIONS FALLBACKS (Will integrate with CMS if keys are ever added)

    let timelineRaw = aboutSections?.about_timeline || [
        { year: "2018", title: "Company Founded", desc: "SuiteCPM was born out of a passion for financial transformation." },
        { year: "2020", title: "First Enterprise Client", desc: "Secured our first Fortune 500 client for full EPM rollout." },
        { year: "2022", title: "Expanded Services", desc: "Added NetSuite Account Reconciliation and PCM to our portfolio." },
        { year: "2024", title: "Cloud EPM Specialists", desc: "Recognized as top-tier Cloud EPM implementation partners." },
        { year: "2026", title: "Global Consulting", desc: "Operating across 25+ countries with a growing expert team." }
    ];
    const timeline = Array.isArray(timelineRaw) ? timelineRaw : Object.values(timelineRaw);

    let featuresRaw = aboutSections?.about_features || [
        { icon: "ShieldCheck", title: "Unmatched Expertise", desc: "Our team consists of highly certified NetSuite EPM specialists." },
        { icon: "TrendingUp", title: "Predictable Growth", desc: "We align operational data with financial goals." },
        { icon: "Layers", title: "Seamless Integration", desc: "Perfect harmony between your ERP and EPM environments." },
        { icon: "Clock", title: "Rapid Deployment", desc: "Accelerated timelines using proven SuiteSuccess methodologies." },
        { icon: "Users", title: "Dedicated Support", desc: "24/7 managed services and continuous optimization." },
        { icon: "BarChart3", title: "Advanced Analytics", desc: "Deep insights powered by complex data modeling." }
    ];
    const features = Array.isArray(featuresRaw) ? featuresRaw : Object.values(featuresRaw);

    let processStepsRaw = aboutSections?.about_process || [
        { step: "01", title: "Discovery", desc: "Deep dive into your current financial processes and data architectures." },
        { step: "02", title: "Planning", desc: "Strategic blueprinting and phased roadmap design." },
        { step: "03", title: "Implementation", desc: "Agile build, configuration, and integration." },
        { step: "04", title: "Testing", desc: "Rigorous UAT and data validation." },
        { step: "05", title: "Support", desc: "Go-live assistance and continuous managed services." }
    ];
    const processSteps = Array.isArray(processStepsRaw) ? processStepsRaw : Object.values(processStepsRaw);



    return (
        <PageContainer ref={containerRef} withPadding={false} className="bg-background text-foreground overflow-x-clip">

            {/* ── 1. HERO SECTION ── */}
            <section ref={heroRef} className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-32 pb-24">
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />
                    
                    {/* Abstract Giant Typographic Watermark */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12vw] font-black text-slate-100/30 dark:text-white/[0.015] tracking-widest select-none z-0 whitespace-nowrap">
                        SUITECPM
                    </div>

                    <div className="hero-bg-blob absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-[#301E5F]/20 to-[#FFE55B]/15 blur-[120px] mix-blend-multiply dark:mix-blend-screen animate-[pulse_10s_ease-in-out_infinite]" />
                    <div className="hero-bg-blob absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-blue-500/15 to-[#301E5F]/20 blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-[pulse_12s_ease-in-out_infinite_reverse]" />
                </div>

                <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center gap-8 hero-title-exit flex-1 justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-gray-200/80 dark:border-white/10 bg-white/80 dark:bg-[#110A1F]/80 backdrop-blur-xl shadow-sm"
                    >
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                        <span className="text-xs font-bold tracking-[0.2em] uppercase text-slate-800 dark:text-slate-200">
                            {hero.badge}
                        </span>
                    </motion.div>

                    <h1 className="text-5xl md:text-6xl lg:text-[5rem] xl:text-[5.5rem] font-black tracking-tight leading-tight text-slate-900 dark:text-white drop-shadow-sm uppercase flex flex-col items-center gap-2">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1 }} className="overflow-visible w-full text-center">
                            {hero.heading1}
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }} className="overflow-visible w-full text-center">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#301E5F] via-blue-700 to-blue-500 dark:from-[#FFE55B] dark:via-orange-300 dark:to-orange-500 drop-shadow-md pb-2 inline-block">
                                {hero.heading2}
                            </span>
                        </motion.div>
                    </h1>
                    
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                        className="text-lg md:text-xl text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-2xl mt-4"
                    >
                        {hero.subheading}
                    </motion.p>
                    
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="flex flex-wrap justify-center gap-4 mt-8"
                    >
                        <Link href="/services" className="px-8 py-4 rounded-full bg-[#301E5F] dark:bg-[#FFE55B] text-white dark:text-slate-900 font-bold hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            View Services
                        </Link>
                        <Link href="/contact" className="px-8 py-4 rounded-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white font-bold hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-300">
                            Book Consultation
                        </Link>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="relative mt-20 flex flex-col items-center gap-4 hero-title-exit"
                >
                    <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold">{hero.scrollCta}</span>
                    <motion.div 
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className="w-[1px] h-12 bg-gradient-to-b from-slate-400 dark:from-slate-500 to-transparent" 
                    />
                </motion.div>
            </section>

            {/* ── 3. WHO WE ARE (Stacking Cards) ── */}
            <section className="relative w-full max-w-7xl mx-auto px-6 py-32 h-auto">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative">
                    {/* Left Sticky Column */}
                    <div className="w-full lg:w-1/3 shrink-0 z-20">
                        <div className="sticky top-40">
                            <h2 className="text-5xl md:text-6xl font-extrabold mb-8 leading-tight tracking-tight">
                                {mission.heading}{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#301E5F] to-blue-500 dark:from-[#FFE55B] dark:to-orange-400">
                                    {mission.highlighted}
                                </span>
                            </h2>
                            <div className="h-1.5 w-24 bg-gradient-to-r from-[#301E5F] to-transparent dark:from-[#FFE55B] rounded-full mb-8 shadow-sm" />
                            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                                {mission.stickyBody}
                            </p>
                        </div>
                    </div>

                    {/* Right Stacking Cards */}
                    <div className="w-full lg:w-2/3 flex flex-col gap-6 pb-20">
                        {mission.cards.map((card: any, idx: number) => {
                            const CardIcon = getIcon(card.icon, LucideIcons.Target);
                            const iconColors: Record<string, string> = {
                                blue: 'text-[#301E5F] dark:text-[#FFE55B]',
                                purple: 'text-purple-600 dark:text-purple-400',
                                emerald: 'text-emerald-600 dark:text-emerald-400',
                                rose: 'text-rose-600 dark:text-rose-400',
                            };
                            const iconColor = iconColors[card.colorClass] || iconColors.blue;
                            
                            return (
                                <div 
                                    key={card.key} 
                                    className="intro-card sticky top-32 lg:top-40 bg-white/90 dark:bg-[#110A1F]/90 backdrop-blur-2xl border border-gray-200/80 dark:border-white/10 rounded-[2.5rem] p-10 md:p-14 shadow-[0_20px_40px_rgb(0,0,0,0.06)] dark:shadow-[0_20px_40px_rgb(255,255,255,0.02)] overflow-hidden group transition-all duration-500 origin-top"
                                    style={{ zIndex: 10 + idx }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#301E5F]/5 to-transparent dark:from-[#FFE55B]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    
                                    <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                                        <div className={`p-5 rounded-3xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 shadow-md shrink-0`}>
                                            <CardIcon className={`w-12 h-12 ${iconColor}`} />
                                        </div>
                                        <div>
                                            <h3 className="text-3xl font-bold mb-4 tracking-tight">{card.title}</h3>
                                            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                                                {card.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── 4. WHY CHOOSE US (Feature Grid) ── */}
            <section className="py-32 px-6 max-w-7xl mx-auto border-t border-gray-200/50 dark:border-white/5">
                <div className="mb-20 text-center">
                    <span className="text-[#301E5F] dark:text-[#FFE55B] font-bold tracking-widest uppercase text-sm mb-4 block">The SuiteCPM Advantage</span>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
                        Why Partner With Us
                    </h2>
                </div>
                
                <div ref={featuresRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature: any, idx: number) => {
                        const Icon = getIcon(feature.icon, LucideIcons.CheckCircle);
                        return (
                            <div key={idx} className="bento-item group p-8 rounded-3xl bg-white dark:bg-[#110A1F] border border-gray-200/80 dark:border-white/10 hover:border-[#301E5F]/30 dark:hover:border-[#FFE55B]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                                <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-white/5 flex items-center justify-center mb-6 group-hover:bg-[#301E5F] dark:group-hover:bg-[#FFE55B] transition-colors duration-300">
                                    <Icon className="w-7 h-7 text-[#301E5F] dark:text-[#FFE55B] group-hover:text-white dark:group-hover:text-slate-900 transition-colors" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
                                    {feature.desc}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* ── 5. TIMELINE (Interactive Journey) ── */}
            <section className="py-32 px-6 bg-gray-50 dark:bg-[#110A1F]/30 border-y border-gray-200/50 dark:border-white/5 overflow-hidden">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-24">
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Our Journey</h2>
                        <p className="text-slate-600 dark:text-slate-400">The evolution of our expertise.</p>
                    </div>

                    <div className="timeline-container relative pl-12 md:pl-0">
                        {/* Center Line */}
                        <div className="absolute left-[24px] md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 dark:bg-white/10 -translate-x-1/2 rounded-full" />
                        <div className="timeline-line-fill absolute left-[24px] md:left-1/2 top-0 w-1 bg-gradient-to-b from-[#301E5F] to-blue-500 dark:from-[#FFE55B] dark:to-orange-500 -translate-x-1/2 rounded-full z-0 origin-top" />

                        {timeline.map((item: any, idx: number) => {
                            const isEven = idx % 2 === 0;
                            return (
                                <div key={idx} className={`timeline-item relative mb-16 md:mb-24 flex ${isEven ? 'md:justify-start' : 'md:justify-end'} justify-start w-full`}>
                                    
                                    {/* Dot */}
                                    <div className="absolute left-[-24px] md:left-1/2 w-6 h-6 rounded-full bg-white dark:bg-[#110A1F] border-4 border-[#301E5F] dark:border-[#FFE55B] -translate-x-1/2 top-1 z-10 shadow-[0_0_15px_rgba(48,30,95,0.4)] dark:shadow-[0_0_15px_rgba(255,229,91,0.4)]" />

                                    {/* Content Box */}
                                    <div className={`w-full md:w-[45%] ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                                        <div className="bg-white dark:bg-white/5 border border-gray-200/80 dark:border-white/10 p-8 rounded-3xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                            <span className="text-2xl font-black text-[#301E5F] dark:text-[#FFE55B] mb-2 block">{item.year}</span>
                                            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── 6. PROCESS STEPPER ── */}
            <section className="py-32 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <span className="text-[#301E5F] dark:text-[#FFE55B] font-bold tracking-widest uppercase text-sm mb-4 block">Methodology</span>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
                        How We Deliver Success
                    </h2>
                </div>

                <div ref={processRef} className="flex flex-col space-y-6">
                    {processSteps.map((step: any, idx: number) => (
                        <div key={idx} className="bento-item flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 p-8 rounded-3xl bg-white dark:bg-[#110A1F] border border-gray-200/50 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/[0.03] transition-colors group">
                            <div className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-gray-200 to-gray-400 dark:from-white/10 dark:to-white/20 group-hover:from-[#301E5F]/50 group-hover:to-blue-500/50 dark:group-hover:from-[#FFE55B]/50 dark:group-hover:to-orange-500/50 transition-all duration-500 font-mono">
                                {step.step}
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── 7. VALUES ASYMMETRICAL BENTO GRID ── */}
            <section ref={bentoRef} className="py-32 px-6 max-w-7xl mx-auto [perspective:1000px] border-t border-gray-200/50 dark:border-white/5">
                <div className="mb-24 text-center">
                    <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 pb-2">
                        {values.heading}
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
                        {values.subheading}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {values.values.map((val: any, idx: number) => {
                        const ValIcon = getIcon(val.icon, LucideIcons.Shield);
                        return (
                            <div key={idx} className="bento-item relative rounded-[2.5rem] p-10 flex flex-col justify-start overflow-hidden bg-white/80 dark:bg-[#110A1F]/60 backdrop-blur-xl border border-gray-200/50 dark:border-white/10 shadow-lg hover:shadow-2xl hover:shadow-[#301E5F]/10 dark:hover:shadow-[#FFE55B]/5 group hover:-translate-y-2 transition-all duration-500">
                                <div className={`absolute inset-0 bg-gradient-to-br ${val.color} opacity-20 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
                                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-white/30 to-transparent dark:from-white/5 rounded-bl-full pointer-events-none" />
                                
                                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 flex items-center justify-center relative z-10 shadow-sm group-hover:scale-110 transition-transform duration-500 group-hover:bg-[#301E5F] dark:group-hover:bg-[#FFE55B] mb-8">
                                    <ValIcon className="w-8 h-8 text-[#301E5F] dark:text-[#FFE55B] group-hover:text-white dark:group-hover:text-slate-900 transition-colors duration-500" />
                                </div>
                                <div className="relative z-10">
                                    <h3 className="text-3xl font-bold mb-4 tracking-tight">{val.title}</h3>
                                    <p className="text-lg text-gray-600 dark:text-gray-400 font-medium leading-relaxed">{val.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* ── 10. FINAL CTA ── */}
            <section className="relative py-20 px-6 overflow-hidden bg-[#301E5F] dark:bg-[#110A1F] border-t border-white/10">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-500/30 to-transparent dark:from-[#FFE55B]/20 rounded-bl-full blur-[100px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-purple-500/30 to-transparent dark:from-orange-500/20 rounded-tr-full blur-[100px] pointer-events-none" />
                
                <div className="relative z-10 max-w-3xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Ready to Transform?</h2>
                    <p className="text-lg md:text-xl text-blue-100 dark:text-gray-300 mb-8 font-medium leading-relaxed max-w-2xl mx-auto">
                        Partner with the experts in NetSuite EPM and bring unprecedented clarity to your financial planning.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link href="/contact" className="px-8 py-3.5 rounded-full bg-white dark:bg-[#FFE55B] text-[#301E5F] dark:text-slate-900 font-bold text-base hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                            Book Your Consultation
                        </Link>
                        <Link href="/services" className="px-8 py-3.5 rounded-full bg-transparent border-2 border-white/30 text-white font-bold text-base hover:bg-white/10 transition-colors duration-300">
                            Explore Services
                        </Link>
                    </div>
                </div>
            </section>

        </PageContainer>
    );
}