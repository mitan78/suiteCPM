"use client";

import { use, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { notFound } from "next/navigation";
import { fetchServices } from "@/redux/services/servicesThunks";
import { fetchHomeData } from "@/redux/home/homeThunks";
import {
  TrendingUp,
  BarChart3,
  PieChart,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { BackButton } from "@/components/ui/back-button";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  nspcm: TrendingUp,
  nspb: BarChart3,
  nsar: PieChart,
};

export default function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const dispatch = useDispatch<any>();
  const { services, status: servicesStatus } = useSelector((state: any) => state.services);
  const expertisesState = useSelector((state: any) => state.expertise);
  const expertises = expertisesState?.expertises || [];
  const expertisesStatus = expertisesState?.status || 'idle';
  const { data: homeData, status: homeStatus } = useSelector((state: any) => state.home);

  useEffect(() => {
    dispatch(fetchServices());
    import('@/redux/expertise/expertiseThunks').then(m => dispatch(m.fetchExpertises()));
    dispatch(fetchHomeData());
  }, [dispatch]);

  if (servicesStatus === 'loading' || servicesStatus === 'idle' || homeStatus === 'loading' || homeStatus === 'idle' || expertisesStatus === 'loading' || expertisesStatus === 'idle') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#301E5F] dark:border-[#FFE55B]"></div>
      </div>
    );
  }

  let service = services.find((s: any) => s.slug === slug);
  let expertise = expertises?.find((e: any) => e.slug === slug);
  let isExpertise = !!expertise;

  // Use expertise data if found
  if (isExpertise) {
    service = {
      ...expertise,
      content_type: "EXPERTISE",
      details: expertise.detail_page
    };
  } else if (!service && homeData?.home_expertise?.expertise_cards) {
    // Fallback for mock cards if not in DB
    const expertiseCard = homeData.home_expertise.expertise_cards.find((c: any) =>
      c.link_url && c.link_url.split('/').pop() === slug
    );
    if (expertiseCard) {
      isExpertise = true;
      service = {
        title: expertiseCard.title,
        slug: slug,
        content_type: "EXPERTISE",
        short_description: expertiseCard.description,
        features: [],
        detail_page: {
          main_heading: expertiseCard.main_heading,
          description_one: expertiseCard.description_one,
          description_two: expertiseCard.description_two,
        }
      };
    }
  }

  if (!service) {
    notFound();
  }

  const detailSource = service.detail_page || service.details;
  const isFromApi = !!service.id;

  const offering = {
    title: service.title,
    acronym: service.acronym,
    slug: service.slug,
    content_type: service.content_type || (isFromApi ? "SERVICE" : "EXPERTISE"),
    short_description: service.short_description || service.description,
    bullet_points: (service.features || []).map((feature: string, idx: number) => ({
      id: idx + 1,
      bullet_text: feature,
      display_order: idx + 1
    })),
    details: detailSource ? {
      main_heading: detailSource.main_heading,
      description_one: detailSource.description_one,
      description_two: detailSource.description_two,
      content_image: null,
      banner_image: null,
    } : null,
  };

  const Icon = ICON_MAP[offering.slug] ?? TrendingUp;
  const sortedBullets = offering.bullet_points;
  const details = offering.details;

  return (
    <main className="min-h-screen bg-white dark:bg-background text-gray-900 dark:text-white">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-24 px-6 md:px-12">
        {/* Background Glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-150 h-150 rounded-full bg-[#301E5F]/10 blur-[160px]" />
          <div className="absolute bottom-0 right-0 w-100 h-100 rounded-full bg-[#FFE55B]/10 blur-[120px]" />
        </div>

        {/* Watermark — offering acronym from DB */}
        {offering.acronym && (
          <div className="absolute right-0 top-16 text-[20vw] font-black text-[#301E5F]/4 dark:text-white/3 select-none pointer-events-none leading-none pr-6">
            {offering.acronym}
          </div>
        )}

        <div className="relative max-w-7xl mx-auto">
          {/* Back navigation */}
          <BackButton />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Text column */}
            <div>
              {/* Tag: content_type from DB */}
              <div className="flex items-center gap-3 mb-5">
                <div className="h-0.5 w-12 bg-[#301E5F] dark:bg-[#FFE55B] rounded-full" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#301E5F] dark:text-[#FFE55B]">
                  {offering.content_type === "SERVICE" ? "EPM Service" : "Expertise"}
                </span>
              </div>

              {/* Title from offerings.title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight mb-4">
                {offering.title}
              </h1>

              <div className="h-1 w-16 bg-linear-to-r from-[#301E5F] to-blue-500 dark:from-[#FFE55B] dark:to-orange-400 rounded-full mb-6" />

              {/* short_description from offerings.short_description */}
              {offering.short_description && (
                <p className="text-base text-gray-600 dark:text-zinc-300 leading-relaxed mb-8 max-w-lg">
                  {offering.short_description}
                </p>
              )}

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#301E5F] hover:bg-[#201440] text-white font-bold py-3 px-7 rounded-full transition-all hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(48,30,95,0.25)]"
                >
                  Book a Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 border-2 border-gray-200 dark:border-white/20 text-gray-700 dark:text-white font-bold py-3 px-7 rounded-full transition-all hover:border-[#301E5F] dark:hover:border-[#FFE55B] hover:-translate-y-0.5"
                >
                  View All Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BULLET POINTS — offering_bullet_points table ─────────────────── */}
      {sortedBullets.length > 0 && (
        <section className="py-20 px-6 md:px-12 bg-gray-50 dark:bg-[#0D0D0D] border-y border-gray-100 dark:border-white/4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-0.5 w-10 bg-[#301E5F] dark:bg-[#FFE55B] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#301E5F] dark:text-[#FFE55B]">
                Capabilities
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-10 tracking-tight">
              What&apos;s Included
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sortedBullets.map((bp: any) => (
                <div
                  key={bp.id}
                  className="flex items-start gap-4 p-5 rounded-2xl border border-gray-200 dark:border-white/6 bg-white dark:bg-[#111] hover:border-[#301E5F]/40 dark:hover:border-[#FFE55B]/30 transition-all duration-300 group"
                >
                  <div className="mt-0.5 shrink-0 h-7 w-7 rounded-full bg-[#301E5F]/10 dark:bg-[#FFE55B]/10 flex items-center justify-center group-hover:bg-[#301E5F]/20 dark:group-hover:bg-[#FFE55B]/20 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-[#301E5F] dark:text-[#FFE55B]" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-zinc-300 leading-snug">
                    {bp.bullet_text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── OFFERING DETAILS — offering_details table ─────────────────────── */}
      {details && (
        <section className="py-20 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-0.5 w-10 bg-[#301E5F] dark:bg-[#FFE55B] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#301E5F] dark:text-[#FFE55B]">
                Deep Dive
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold mb-10 tracking-tight max-w-2xl">
              {details.main_heading}
            </h2>

            <div className="max-w-full">
              {details.description_one && (
                <div className="prose prose-gray dark:prose-invert max-w-none">
                  {details.description_one.split("\n\n").map((para: string, i: number) => (
                    <p
                      key={i}
                      className="text-base text-gray-600 dark:text-zinc-300 leading-relaxed mb-5 last:mb-0"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              )}

            </div>

            {(details.description_two) && (
              <div className="mt-16 space-y-10">
                {details.description_two && (
                  <div className="max-w-3xl">
                    {details.description_two.split("\n\n").map((para: string, i: number) => (
                      <p
                        key={i}
                        className="text-base text-gray-600 dark:text-zinc-300 leading-relaxed mb-5 last:mb-0"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                )}

              </div>
            )}
          </div>
        </section>
      )}

      {/* ── CTA BANNER ───────────────────────────────────────────────────── */}
      <section className="py-16 px-6 md:px-12 bg-[#301E5F] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-[80px]" />
          <div className="absolute -bottom-16 -left-16 w-80 h-80 rounded-full bg-[#FFE55B]/10 blur-[80px]" />
        </div>
        <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
              Ready to implement {offering.acronym ?? offering.title}?
            </h2>
            <p className="text-white/70 max-w-lg text-sm leading-relaxed">
              Let our certified experts guide you through the entire implementation process — from planning to go-live and beyond.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center gap-2 bg-[#FFE55B] hover:bg-yellow-300 text-[#301E5F] font-bold py-3.5 px-8 rounded-full transition-all hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(255,229,91,0.3)]"
          >
            Book Consultation Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}