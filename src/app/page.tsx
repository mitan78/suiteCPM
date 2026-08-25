"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import HeroSectionOne from "@/components/hero-section";
import { FeatureCardSection } from "@/components/feature-card-section";
import { ExpertiseSection } from "@/components/expertise-section";
import { fetchHomeData } from "@/redux/home/homeThunks";
import { selectHomeData, selectHomeStatus } from "@/redux/home/homeSelectors";
import staticDb from "@/data/staticDb.json";

export default function Home() {
  const dispatch = useDispatch<any>();
  const data = useSelector(selectHomeData);
  const status = useSelector(selectHomeStatus);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchHomeData());
    }
  }, [status, dispatch]);

  const homeServices = {
    badge: "WHAT WE DO",
    heading: "Our Core Services",
    description: "Comprehensive EPM solutions tailored to your organization's needs",
    services: staticDb.servicesList?.map((s: any) => ({
      ...s,
      points: s.features,
    }))
  };

  const homeExpertise = {
    badge: "OUR EXPERTISE",
    heading: "Built on Deep Domain Knowledge",
    description: "Beyond our core services, we bring deep functional and technical expertise across every layer of the EPM stack — from strategy to data to training.",
    expertise_cards: staticDb.expertiseList ? [
      ...staticDb.expertiseList.map((e: any) => ({
        ...e,
        description: e.short_description || e.description,
      })),
      {
        icon: "arrow_right",
        title: "Not sure where to start?",
        number: "",
        iconName: "Arrow",
        link_url: "/expertise/not-sure-where-to-start",
        link_text: "Learn more",
        description: "Talk to one of our EPM specialists. We'll assess your current environment and recommend the right path forward."
      }
    ] : []
  };

  return (
    <main>
      <HeroSectionOne data={data?.home_hero} />
      <FeatureCardSection data={homeServices} />
      <ExpertiseSection data={homeExpertise} />
    </main>
  );
}
