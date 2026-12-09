"use client";

import Link from "next/link";

interface CategoryCard {
  icon: string;
  title: string;
  description: string;
  href: string;
}

const categories: CategoryCard[] = [
  {
    icon: "💬",
    title: "Start a discussion",
    description: "Create structured fragment trails where every contribution gets AI moderation and quality review.",
    href: "https://app.fragmenttrails.com/discussions",
  },
  {
    icon: "📚",
    title: "Explore topics",
    description: "Browse trending educational topics with LLM-generated discussion questions.",
    href: "/trending",
  },
  {
    icon: "🎓",
    title: "For educators",
    description: "Get recognition tools, structured rubrics, and human review workflows for your classroom.",
    href: "/solutions",
  },
  {
    icon: "🔍",
    title: "Deep learning mode",
    description: "Fragment trails let students decompose complex questions step-by-step.",
    href: "/how-it-works",
  },
];

export default function StartHereSection() {
  return (
    <section className="bg-stone-50 py-16 sm:py-20">
      <div className="frag-container">
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-3">
          Start here
        </h2>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl">
          Four main ways you can use Fragments:
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, idx) => (
            <Link
              key={idx}
              href={category.href}
              className="group block p-6 bg-white border border-slate-200 rounded-lg hover:border-teal-500 hover:shadow-md transition-all"
            >
              <div className="text-4xl mb-4">{category.icon}</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">
                {category.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
