'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { ArrowRight, Mail, Phone, Home, ChevronDown, Loader2, FileText } from 'lucide-react';
import { SeparatorPro } from '@/components/ui/seperatorpro';
import { toast } from 'sonner';
import dynamic from 'next/dynamic';
import { useScrubReveal } from '@/hooks/useGSAPAnimations';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}
import { useDispatch, useSelector } from 'react-redux';
import { fetchContact } from '@/redux/contact/contactThunks';
import { selectContactData, selectContactInfo } from '@/redux/contact/contactSelectors';
import { apiFetch } from '@/lib/api-client';

const GlobeWireframe = dynamic(() => import('@/components/ui/globe-wireframe'), {
    ssr: false,
});
import { Section } from './common/Section';

const COUNTRY_CODES = [
    { code: '+91', flag: '🇮🇳', name: 'India' },
    { code: '+1', flag: '🇺🇸', name: 'USA' },
    { code: '+44', flag: '🇬🇧', name: 'UK' },
    { code: '+61', flag: '🇦🇺', name: 'Australia' },
    { code: '+971', flag: '🇦🇪', name: 'UAE' },
    { code: '+65', flag: '🇸🇬', name: 'Singapore' },
    { code: '+49', flag: '🇩🇪', name: 'Germany' },
    { code: '+33', flag: '🇫🇷', name: 'France' },
    { code: '+81', flag: '🇯🇵', name: 'Japan' },
    { code: '+86', flag: '🇨🇳', name: 'China' },
    { code: '+55', flag: '🇧🇷', name: 'Brazil' },
    { code: '+27', flag: '🇿🇦', name: 'South Africa' },
    { code: '+7', flag: '🇷🇺', name: 'Russia' },
    { code: '+82', flag: '🇰🇷', name: 'South Korea' },
    { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
    { code: '+34', flag: '🇪🇸', name: 'Spain' },
    { code: '+39', flag: '🇮🇹', name: 'Italy' },
    { code: '+31', flag: '🇳🇱', name: 'Netherlands' },
    { code: '+60', flag: '🇲🇾', name: 'Malaysia' },
    { code: '+62', flag: '🇮🇩', name: 'Indonesia' },
];

const CONTACT_LINKS = [
    { icon: Mail, label: 'Info@suitecpm.com', href: 'mailto:Info@suitecpm.com' },
    { icon: Phone, label: '+91 9737277600', href: 'tel:+18003214321' },
    { icon: Home, label: '3025 TRP Mall, Bopal Ahmedabad, Gujarat 380058', href: '' },
];

interface ContactWithGlobeProps {
    title?: string;
    subtitle?: string;
    description?: string;
    className?: string;
}

export default function ContactWithGlobe({
    title = 'Contact us',
    subtitle = 'Contact',
    description = 'We are always looking for ways to improve our products and services. Contact us and let us know how we can help you.',
    className,
}: ContactWithGlobeProps) {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchContact() as any);
    }, [dispatch]);

    const contactData = useSelector(selectContactData);
    const contactInfo = useSelector(selectContactInfo);

    const dynamicTitle = contactData?.heading || title;
    const dynamicDescription = contactData?.sub_heading || description;
    const dynamicContactInfoTitle = contactInfo?.title || "Contact Information";
    const dynamicContactInfoDescription = contactInfo?.description || "Have questions about our services? Want to schedule a consultation? Reach out to us through the form or contact us directly using the information below.";
    
    // Support either legacy flat structure or new locations array
    const locations = contactInfo?.locations || [
        {
            title: "Office",
            email: contactInfo?.email || 'Info@suitecpm.com',
            phone: contactInfo?.phone || '+91 9737277600',
            address: contactInfo?.address || '3025 TRP Mall, Bopal Ahmedabad, Gujarat 380058',
            google_map_url: contactInfo?.google_map_url || '#',
            abn: contactInfo?.abn
        }
    ];

    const [countryCode, setCountryCode] = useState('+91');
    const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
    const [errors, setErrors] = useState({ name: '', phone: '', email: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const validateForm = () => {
        let isValid = true;
        const newErrors = { name: '', phone: '', email: '', message: '' };

        if (!form.name.trim()) {
            newErrors.name = 'Name is required';
            isValid = false;
        }

        if (!form.phone.trim()) {
            newErrors.phone = 'Phone number is required';
            isValid = false;
        } else if (!/^\d{10}$/.test(form.phone.replace(/[\s-]/g, ''))) {
            newErrors.phone = 'Please enter a valid 10-digit phone number';
            isValid = false;
        }

        if (!form.email.trim()) {
            newErrors.email = 'Email is required';
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = 'Please enter a valid email address';
            isValid = false;
        }

        if (!form.message.trim()) {
            newErrors.message = 'Message is required';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const containerRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const leftPanelRef = useRef<HTMLDivElement>(null);
    const rightPanelRef = useRef<HTMLDivElement>(null);

    // Elegant timeline animation that triggers when the section enters the viewport
    // On a dedicated /contact page, this plays instantly on load.
    useGSAP(
        () => {
            if (!containerRef.current || !headerRef.current || !leftPanelRef.current || !rightPanelRef.current) return;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                }
            });

            tl.fromTo(
                headerRef.current, 
                { y: 30, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
            )
            .fromTo(
                leftPanelRef.current, 
                { y: 40, opacity: 0, scale: 0.98 }, 
                { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" }, 
                "-=0.6"
            )
            .fromTo(
                rightPanelRef.current, 
                { y: 40, opacity: 0, scale: 0.98 }, 
                { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" }, 
                "-=0.6"
            );
        },
        { scope: containerRef }
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        let { name, value } = e.target;

        if (name === 'phone') {
            value = value.replace(/\D/g, '').slice(0, 10);
        }

        setForm(prev => ({ ...prev, [name]: value }));
        if (errors[name as keyof typeof errors]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            setStatus('submitting');
            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
                        name: form.name,
                        email: form.email,
                        phone: `${countryCode}${form.phone}`,
                        message: form.message
                    })
                });

                const data = await response.json();

                if (data.success) {
                    toast.success('Message sent successfully!');
                    setStatus('success');
                    setForm({ name: '', phone: '', email: '', message: '' });
                    setErrors({ name: '', phone: '', email: '', message: '' });
                    setTimeout(() => setStatus('idle'), 3000);
                } else {
                    toast.error(data.message || 'Something went wrong!');
                    setStatus('idle');
                }
            } catch (error) {
                console.error('Contact submission error:', error);
                toast.error('Failed to send message.');
                setStatus('idle');
            }
        }
    };

    return (
        <Section
            ref={containerRef}
            className={cn(
                'bg-background dark:bg-background overflow-x-hidden',
                className,
            )}
        >
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <motion.div
                    animate={{
                        x: [0, 60, 0],
                        y: [0, -40, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-10 left-0 w-125 h-125 rounded-full bg-[#301E5F]/20 blur-[150px]"
                />

                <motion.div
                    animate={{
                        x: [0, -80, 0],
                        y: [0, 50, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute bottom-0 right-0 w-100 h-100 rounded-full bg-[#FFE55B]/10 blur-[120px]"
                />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 z-10">
                <div ref={headerRef} className="flex flex-col items-center text-center gap-4 mb-16">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white">
                        {dynamicTitle}
                    </h2>
                    <div className="h-0.75 w-32 bg-[#FFE55B] rounded-full" />
                    <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-md">
                        {dynamicDescription}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto items-start">

                    <div ref={leftPanelRef} className="flex flex-col gap-6">
                        <div className="flex flex-col gap-1">
                            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                                {dynamicContactInfoTitle}
                            </h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xs">
                                {dynamicContactInfoDescription}
                            </p>
                        </div>

                        <div className="flex flex-col gap-6">
                            {locations.map((loc: any, idx: number) => {
                                const links: { icon: any; label: string; href: string }[] = [];
                                
                                if (loc.email) {
                                    links.push({ icon: Mail, label: loc.email, href: `mailto:${loc.email}` });
                                }
                                
                                if (loc.phone) {
                                    loc.phone.split(/[\/,]/).forEach((p: string) => {
                                        const trimmed = p.trim();
                                        if (trimmed) {
                                            links.push({ icon: Phone, label: trimmed, href: `tel:${trimmed.replace(/[^\d+]/g, '')}` });
                                        }
                                    });
                                }
                                
                                if (loc.address) {
                                    links.push({ icon: Home, label: loc.address, href: loc.google_map_url || '#' });
                                }
                                if (loc.abn) {
                                    links.push({ icon: FileText, label: `ABN: ${loc.abn}`, href: '#' });
                                }

                                return (
                                    <div key={idx} className="flex flex-col gap-3">
                                        {loc.title && (
                                            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                                                {loc.title}
                                            </h4>
                                        )}
                                        {links.map(({ icon: Icon, label, href }) => (
                                            <a
                                                key={label}
                                                href={href}
                                                target={href.startsWith('http') ? '_blank' : undefined}
                                                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                                className="group flex items-center gap-3 w-fit text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200"
                                            >
                                                <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 group-hover:border-[#301E5F]/30 dark:group-hover:border-[#FFE55B]/40 group-hover:bg-[#301E5F]/5 dark:group-hover:bg-[#FFE55B]/10 flex items-center justify-center shrink-0 transition-all duration-200">
                                                    <Icon className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 group-hover:text-[#301E5F] dark:group-hover:text-[#FFE55B] transition-colors duration-200" />
                                                </div>
                                                {label}
                                            </a>
                                        ))}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="relative overflow-hidden h-52 mt-4">
                            <GlobeWireframe
                                className="w-full aspect-square max-w-full absolute top-0 left-0"
                                variant="wireframesolid"
                                autoRotate={false}
                                strokeWidth={0.6}
                                graticuleOpacity={0.12}
                                rotateCities={["ahmedabad", "malaga"]}
                                rotationOffset={[-10, 35]}
                            />
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background to-transparent" />
                        </div>
                    </div>

                    <div ref={rightPanelRef} className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 dark:bg-white/3 backdrop-blur-xl p-6 sm:p-8 flex flex-col gap-5">
                        <div>
                            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-0.5">
                                Send a message
                            </h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                Fill out the form and we'll get back to you promptly.
                            </p>
                        </div>

                        <SeparatorPro variant="dots" />

                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-semibold tracking-widest uppercase text-zinc-400 dark:text-zinc-500">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Jane Doe"
                                        disabled={status === 'submitting'}
                                        className={cn(
                                            "w-full bg-zinc-50 dark:bg-zinc-800/60 border rounded-xl px-4 py-2.5 text-sm text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 outline-none focus:ring-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
                                            errors.name
                                                ? "border-red-500 focus:border-red-500 focus:ring-red-500/10 dark:border-red-500 dark:focus:border-red-500"
                                                : "border-zinc-200 dark:border-zinc-700 focus:border-[#301E5F]/50 dark:focus:border-[#FFE55B]/50 focus:ring-[#301E5F]/10 dark:focus:ring-[#FFE55B]/10"
                                        )}
                                    />
                                    {errors.name && <span className="text-xs text-red-500">{errors.name}</span>}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-semibold tracking-widest uppercase text-zinc-400 dark:text-zinc-500">
                                        Phone
                                    </label>
                                    <div className={cn(
                                        "flex rounded-xl border bg-zinc-50 dark:bg-zinc-800/60 overflow-hidden focus-within:ring-2 transition-all duration-200",
                                        errors.phone
                                            ? "border-red-500 focus-within:border-red-500 focus-within:ring-red-500/10 dark:border-red-500 dark:focus-within:border-red-500"
                                            : "border-zinc-200 dark:border-zinc-700 focus-within:border-[#301E5F]/50 dark:focus-within:border-[#FFE55B]/50 focus-within:ring-[#301E5F]/10 dark:focus-within:ring-[#FFE55B]/10"
                                    )}>
                                        <div className="relative flex items-center shrink-0">
                                            <select
                                                value={countryCode}
                                                onChange={e => setCountryCode(e.target.value)}
                                                disabled={status === 'submitting'}
                                                className="appearance-none h-full pl-3 pr-7 py-2.5 bg-transparent text-sm text-zinc-700 dark:text-zinc-200 outline-none cursor-pointer border-r border-zinc-200 dark:border-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {COUNTRY_CODES.map(c => (
                                                    <option key={c.code} value={c.code}>
                                                        {c.flag} {c.code}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown className="pointer-events-none absolute right-1.5 w-3 h-3 text-zinc-400 dark:text-zinc-500" />
                                        </div>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={form.phone}
                                            onChange={handleChange}
                                            placeholder="1234567890"
                                            maxLength={10}
                                            pattern="[0-9]{10}"
                                            disabled={status === 'submitting'}
                                            className="flex-1 min-w-0 bg-transparent px-3 py-2.5 text-sm text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                                        />
                                    </div>
                                    {errors.phone && <span className="text-xs text-red-500">{errors.phone}</span>}
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-semibold tracking-widest uppercase text-zinc-400 dark:text-zinc-500">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="info@suitecpm.com"
                                    disabled={status === 'submitting'}
                                    className={cn(
                                        "w-full bg-zinc-50 dark:bg-zinc-800/60 border rounded-xl px-4 py-2.5 text-sm text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 outline-none focus:ring-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
                                        errors.email
                                            ? "border-red-500 focus:border-red-500 focus:ring-red-500/10 dark:border-red-500 dark:focus:border-red-500"
                                            : "border-zinc-200 dark:border-zinc-700 focus:border-[#301E5F]/50 dark:focus:border-[#FFE55B]/50 focus:ring-[#301E5F]/10 dark:focus:ring-[#FFE55B]/10"
                                    )}
                                />
                                {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-semibold tracking-widest uppercase text-zinc-400 dark:text-zinc-500">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Type your message here"
                                    rows={4}
                                    disabled={status === 'submitting'}
                                    className={cn(
                                        "w-full bg-zinc-50 dark:bg-zinc-800/60 border rounded-xl px-4 py-3 text-sm text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 outline-none focus:ring-2 resize-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
                                        errors.message
                                            ? "border-red-500 focus:border-red-500 focus:ring-red-500/10 dark:border-red-500 dark:focus:border-red-500"
                                            : "border-zinc-200 dark:border-zinc-700 focus:border-[#301E5F]/50 dark:focus:border-[#FFE55B]/50 focus:ring-[#301E5F]/10 dark:focus:ring-[#FFE55B]/10"
                                    )}
                                />
                                {errors.message && <span className="text-xs text-red-500">{errors.message}</span>}
                            </div>

                            <motion.button
                                type="submit"
                                disabled={status === 'submitting'}
                                initial="idle"
                                whileHover="hover"
                                whileTap="tap"
                                variants={{
                                    idle: { scale: 1 },
                                    hover: { scale: status === 'submitting' ? 1 : 1.03 },
                                    tap: { scale: status === 'submitting' ? 1 : 0.97 },
                                }}
                                transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                                className={cn(
                                    "w-fit h-11 px-8 rounded-xl font-semibold text-sm flex items-center gap-2 overflow-hidden relative transition-colors duration-200",
                                    status === 'submitting'
                                        ? "bg-zinc-400 dark:bg-zinc-600 cursor-not-allowed text-zinc-100 dark:text-zinc-300"
                                        : "bg-[#301E5F] hover:bg-[#1a0f3d] dark:bg-[#FFE55B] dark:hover:bg-[#e6cc40] text-white dark:text-zinc-900"
                                )}
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {status === 'submitting' && <Loader2 className="w-4 h-4 animate-spin" />}
                                    {status === 'success' ? 'Sent!' : status === 'submitting' ? 'Sending...' : 'Submit'}
                                </span>
                                {status !== 'submitting' && (
                                    <motion.span
                                        className="relative z-10 flex items-center"
                                        variants={{
                                            idle: { x: 0 },
                                            hover: { x: 5 },
                                            tap: { x: 2 },
                                        }}
                                        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                                    >
                                        <ArrowRight className="w-4 h-4" />
                                    </motion.span>
                                )}
                            </motion.button>
                        </form>
                    </div>
                </div>
            </div>
        </Section>
    );
}