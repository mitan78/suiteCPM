'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useStaggerReveal } from '@/hooks/useGSAPAnimations';
import { UiverseCard } from '@/components/ui/uiverse-card';
import { ExpertiseCard } from '@/components/ui/expertise-card';
import { Section } from '@/components/common/Section';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { PageContainer } from '@/components/layout/PageContainer';
import Link from 'next/link';

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
}

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchServices } from '@/redux/services/servicesThunks';
import { selectServices } from '@/redux/services/servicesSelectors';
import { fetchExpertises } from '@/redux/expertise/expertiseThunks';
import { fetchServicesPageAPI } from '@/redux/services/servicesPageApi';
import { TrendingUp, BarChart3, PieChart, Database, Users, Cloud, Settings, Shield, ArrowRight } from 'lucide-react';

const iconMap = {
    TrendingUp,
    BarChart3,
    PieChart,
    Database,
    Users,
    Cloud,
    Settings,
    Shield
};

export default function ServicesPage() {
    const dispatch = useDispatch();
    const rawServices = useSelector(selectServices);
    const rawExpertises = useSelector((state) => state.expertise.expertises) || [];

    const [pageData, setPageData] = React.useState(null);

    useEffect(() => {
        dispatch(fetchServices());
        dispatch(fetchExpertises());

        fetchServicesPageAPI().then(res => {
            if (res.success && res.data) {
                setPageData(res.data.sections);
            }
        }).catch(err => console.error("Error fetching services page data:", err));
    }, [dispatch]);

    const hero = {
        badge: pageData?.services_hero?.badge || 'Services',
        heading: pageData?.services_hero?.heading || 'Our areas',
        highlighted_heading: pageData?.services_hero?.highlighted_heading || 'of expertise',
        description: pageData?.services_hero?.description || 'Hover any card to explore the full scope of each service offering.'
    };

    const services = rawServices.map(service => {
        const slugIconMap = {
            'nspb': 'BarChart3',
            'nsar': 'PieChart',
            'nspcm': 'TrendingUp',
            'epm_optimization': 'Settings',
            'managed_services': 'Shield'
        };
        return {
            ...service,
            iconName: service.iconName || slugIconMap[service.slug] || 'TrendingUp',
            description: service.description || service.short_description
        };
    });

    const expertises = rawExpertises.map(exp => {
        const Icon = iconMap[exp.iconName] || TrendingUp;
        return {
            ...exp,
            icon: Icon,
            description: exp.description || exp.short_description
        };
    });

    const sectionRef = useRef(null);
    const leftRef = useRef(null);
    const progressBarRef = useRef(null);

    const leftTextRef = useRef(null);
    const cardsGridRef = useRef(null);

    useStaggerReveal(sectionRef, leftTextRef, { y: 30, opacity: 0, duration: 1, stagger: 0.15 });
    useStaggerReveal(cardsGridRef, cardsGridRef, { y: 100, scale: 0.95, opacity: 0, duration: 1.2, stagger: 0.15 });

    useGSAP(() => {
        let mm = gsap.matchMedia();

        // Only pin and show progress bar on desktop (lg breakpoint and up)
        mm.add("(min-width: 1024px)", () => {
            // Pin the left section while the right section scrolls natively
            ScrollTrigger.create({
                trigger: leftRef.current,
                endTrigger: sectionRef.current,
                start: "top 120px",
                end: () => `bottom ${120 + leftRef.current.offsetHeight + 80}px`,
                pin: leftRef.current,
                pinSpacing: false,
            });

            // Vertical scroll progress bar on the left with smooth scrub (1.5s lag)
            gsap.to(progressBarRef.current, {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: leftRef.current,
                    endTrigger: sectionRef.current,
                    start: "top 120px",
                    end: () => `bottom ${120 + leftRef.current.offsetHeight + 80}px`,
                    scrub: 1.5,
                }
            });
        });
    }, { scope: sectionRef });

    return (
        <PageContainer withPadding={false} className="bg-background text-foreground overflow-x-hidden">

            {/* ── Sticky heading + scrolling cards ── */}
            <Section
                ref={sectionRef}
                className="relative max-w-350 mx-auto px-6 md:px-12 py-20"
            >
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start relative">

                    {/* LEFT — GSAP Pinned heading */}
                    <div ref={leftRef} className="w-full lg:w-85 shrink-0 z-10 relative">
                        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#301E5F]/15 dark:bg-[#301E5F]/25 blur-[80px] pointer-events-none" />

                        <div ref={leftTextRef} className="relative">
                            <p className="text-xs font-semibold tracking-widest uppercase text-[#301E5F] dark:text-[#FFE55B] mb-3">
                                {hero.badge}
                            </p>

                            <h1 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
                                {hero.heading}{' '}
                                <span className="text-[#301E5F] dark:text-[#a78bfa]">
                                    {hero.highlighted_heading}
                                </span>
                            </h1>

                            <p className="mt-5 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                                {hero.description}
                            </p>

                            {/* Accent bars */}
                            <div className="mt-10 flex flex-col gap-3">
                                <div className="w-12 h-1 rounded-full bg-[#301E5F] dark:bg-[#a78bfa]" />
                                <div className="w-8 h-1 rounded-full bg-[#301E5F] dark:bg-[#FFE55B]" />
                                <div className="w-5 h-1 rounded-full bg-[#301E5F]/40 dark:bg-[#a78bfa]/40" />
                            </div>

                            {/* GSAP Scroll Progress Bar */}
                            <div className="mt-8 h-32 w-1 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden hidden lg:block">
                                <div
                                    ref={progressBarRef}
                                    className="w-full bg-[#301E5F] dark:bg-[#FFE55B] h-full"
                                    style={{ transformOrigin: "top", transform: "scaleY(0)" }}
                                />
                            </div>

                            <div className="lg:w-85 shrink-0 hidden lg:flex items-center gap-3 text-xs text-zinc-400 dark:text-zinc-500">
                                <span>Scroll to explore</span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT — Scrolling cards grid in normal document flow */}
                    <div ref={cardsGridRef} className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
                        {services.map((service, i) => {
                            const Icon = iconMap[service.iconName] || TrendingUp;
                            return (
                                <div key={service.title} className="service-card h-full">
                                    <UiverseCard
                                        title={service.title}
                                        description={service.description}
                                        features={service.features}
                                        icon={Icon}
                                        href={`services/${service.slug}`}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Section>

            <Section className="relative max-w-350 mx-auto px-6 md:px-12 pb-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                    {expertises.map((exp, i) => (
                        <div key={exp.title} className="h-full">
                            <ExpertiseCard
                                index={i + 1}
                                title={exp.title}
                                description={exp.description}
                                icon={exp.icon}
                                href={exp.slug === 'not-sure-where-to-start' || exp.iconName === 'ArrowRight' ? '/contact' : `services/${exp.slug}`}
                                isCta={exp.slug === 'not-sure-where-to-start' || exp.iconName === 'ArrowRight'}
                            />
                        </div>
                    ))}
                </div>
            </Section>

            {/* ── CTA strip ── */}
            <Section className="relative overflow-hidden bg-[#301E5F] dark:bg-[#1a0f3a]">
                <div className="absolute inset-0 pointer-events-none z-0">
                    <div className="absolute top-8 left-0 bottom-8 w-1 bg-linear-to-b from-transparent via-[#FFE55B] to-transparent rounded-full" />
                </div>
                <div className="relative z-10 max-w-350 mx-auto px-6 md:px-12 flex flex-col lg:flex-row justify-between items-end gap-10">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white leading-snug">
                            Ready to transform your<br />
                            financial planning?
                        </h2>
                        <p className="mt-3 text-zinc-300 text-sm max-w-md">
                            Let&apos;s discuss how SuiteCPM can help your organisation implement,
                            optimise, and get maximum value from NetSuite.
                        </p>
                    </div>

                    <PrimaryButton asChild className="px-8 py-4 shadow-lg shadow-[#FFE55B]/20 hover:shadow-[#FFE55B]/40 transition-shadow duration-300 shrink-0">
                        <Link href="/contact" className="flex items-center gap-2">
                            Get in Touch
                            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                        </Link>
                    </PrimaryButton>
                </div>
            </Section>

        </PageContainer>
    );
}