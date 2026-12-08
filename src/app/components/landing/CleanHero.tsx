"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface PopularTopic {
  title: string;
  url: string;
}

interface CleanHeroProps {
  popularTopics?: PopularTopic[];
}

export default function CleanHero({ popularTopics = [] }: CleanHeroProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <section className="relative bg-white">
      <div className="frag-container py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-[1fr_320px] gap-12 lg:gap-16">
          {/* Main hero content */}
          <div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-slate-900 mb-6 leading-tight">
              Classroom discussion that stays rigorous
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl">
              AI-moderated fragment trails—structured threads for deep thinking and quality review without social-feed chaos.
            </p>

            {/* Search bar */}
            <form onSubmit={handleSearch} className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="What topic are you exploring?"
                  className="flex-1 px-4 py-3 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Trending callout */}
            <div className="text-sm text-slate-500">
              <span className="font-semibold">Trending right now</span>
              {popularTopics.length > 0 && (
                <>
                  {" → "}
                  <Link
                    href={popularTopics[0].url}
                    className="text-blue-600 hover:underline"
                  >
                    {popularTopics[0].title}
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Sidebar: Popular right now */}
          {popularTopics.length > 0 && (
            <aside className="lg:border-l lg:border-slate-200 lg:pl-8">
              <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wide">
                Popular right now
              </h3>
              <ol className="space-y-3">
                {popularTopics.slice(0, 6).map((topic, idx) => (
                  <li key={idx}>
                    <Link
                      href={topic.url}
                      className="group flex gap-3 items-start hover:text-blue-600 transition-colors"
                    >
                      <span className="text-slate-400 font-mono text-sm mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-slate-700 group-hover:text-blue-600 leading-snug">
                        {topic.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
