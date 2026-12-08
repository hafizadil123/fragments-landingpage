"use client";

import Link from "next/link";

interface TopicCategory {
  name: string;
  count: string;
  description: string;
  href: string;
}

const categories: TopicCategory[] = [
  {
    name: "Science",
    count: "48+ topics",
    description: "Physics, chemistry, biology, and the fundamental principles that govern our world.",
    href: "/category/science",
  },
  {
    name: "Technology",
    count: "36+ topics",
    description: "Computing, AI, robotics, and innovations shaping the future.",
    href: "/category/technology",
  },
  {
    name: "Mathematics",
    count: "52+ topics",
    description: "Algebra, geometry, calculus, and mathematical reasoning.",
    href: "/category/mathematics",
  },
  {
    name: "History",
    count: "41+ topics",
    description: "World events, historical figures, and lessons from the past.",
    href: "/category/history",
  },
  {
    name: "Literature",
    count: "29+ topics",
    description: "Classic works, literary analysis, and the art of storytelling.",
    href: "/category/literature",
  },
  {
    name: "Philosophy",
    count: "33+ topics",
    description: "Ethics, logic, epistemology, and fundamental questions of existence.",
    href: "/category/philosophy",
  },
];

export default function BrowseTopicsSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="frag-container">
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-3">
          Browse by topic
        </h2>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl">
          Explore discussions organized by academic disciplines:
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, idx) => (
            <div key={idx}>
              <Link
                href={category.href}
                className="group block mb-2 hover:text-blue-600 transition-colors"
              >
                <div className="flex items-baseline gap-2 mb-1">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600">
                    {category.name}
                  </h3>
                  <span className="text-sm text-slate-400">{category.count}</span>
                </div>
              </Link>
              <p className="text-sm text-slate-600 leading-relaxed">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
