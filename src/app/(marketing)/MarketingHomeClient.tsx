"use client";

import { useEffect } from "react";
import { config } from "@fortawesome/fontawesome-svg-core";
import PremiumHero3D from "../components/landing/PremiumHero3D";
import TrustStrip from "../components/landing/TrustStrip";
import EnhancedTrendingSection from "../components/landing/EnhancedTrendingSection";
import DemoVideoSection from "../components/landing/DemoVideoSection";
import WorkflowSection from "../components/landing/WorkflowSection";
import FeaturesSection from "../components/landing/FeaturesSection";
import ComparisonSection from "../components/landing/ComparisonSection";
import SubscribeSection from "../components/landing/SubscribeSection";
import PilotVoicesSection from "../components/landing/PilotVoicesSection";
import DisciplinesSection from "../components/landing/DisciplinesSection";
import FAQSection from "../components/landing/FAQSection";
import FinalCtaSection from "../components/landing/FinalCtaSection";

config.autoAddCss = false;

export default function MarketingHomeClient() {
  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (!id) return;
    // Legacy deep link: /#explore → product tour / workflow
    const target = id === "explore" ? "workflow" : id;
    const t = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <PremiumHero3D />
      <TrustStrip />
      <EnhancedTrendingSection />
      <WorkflowSection />
      <DemoVideoSection />
      <FeaturesSection />
      <ComparisonSection />
      <SubscribeSection />
      <PilotVoicesSection />
      <DisciplinesSection />
      <FAQSection />
      <FinalCtaSection />
    </>
  );
}
