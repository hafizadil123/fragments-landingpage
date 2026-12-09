"use client";

import { useEffect, useState } from "react";
import { config } from "@fortawesome/fontawesome-svg-core";
import CleanHero from "../components/landing/CleanHero";
import StartHereSection from "../components/landing/StartHereSection";
import TrendingGridSection from "../components/landing/TrendingGridSection";
import BrowseTopicsSection from "../components/landing/BrowseTopicsSection";
import SubscribeSection from "../components/landing/SubscribeSection";
import DisciplinesSection from "../components/landing/DisciplinesSection";
import FAQSection from "../components/landing/FAQSection";
import FinalCtaSection from "../components/landing/FinalCtaSection";

config.autoAddCss = false;

interface PopularTopic {
  title: string;
  url: string;
}

export default function MarketingHomeClient() {
  const [popularTopics, setPopularTopics] = useState<PopularTopic[]>([]);

  useEffect(() => {
    // Fetch trending topics for hero sidebar
    fetch("/api/trending")
      .then((res) => res.json())
      .then((data) => {
        const topics = (data.topics || []).slice(0, 6).map((t: { title: string; slug?: string }) => ({
          title: t.title,
          url: t.slug ? `/topic/${t.slug}` : '#',
        }));
        setPopularTopics(topics.filter((topic: PopularTopic) => topic.url !== '#'));
      })
      .catch(() => {
        // Fallback to empty
      });
  }, []);

  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (!id) return;
    const target = id === "explore" ? "trending" : id;
    const t = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <CleanHero popularTopics={popularTopics} />
      <StartHereSection />
      <TrendingGridSection />
      <BrowseTopicsSection />
      <SubscribeSection />
      <DisciplinesSection />
      <FAQSection />
      <FinalCtaSection />
    </>
  );
}
