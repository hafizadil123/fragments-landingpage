"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import AnimateOnScroll from "./AnimateOnScroll";
import {
  faCogs,
  faProjectDiagram,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

const features = [
  {
    icon: faProjectDiagram,
    title: "Structured fragment trails",
    body:
      "Sourced prompts become a visible chain of reasoning—each reply builds on evidence, not a free-for-all thread.",
    iconBg: "bg-primary text-highlight-dark ring-1 ring-border-light",
  },
  {
    icon: faUsers,
    title: "Collaborative peer learning",
    body:
      "Counterarguments and supporting evidence from classmates—structured so peer talk stays academic, not social.",
    iconBg: "bg-primary text-secondary ring-1 ring-border-light",
  },
  {
    icon: faCogs,
    title: "Two-stage quality moderation",
    body:
      "Automated integrity screening, then human review for tone and standards—quality before a post goes wide.",
    iconBg: "bg-accent/15 text-accent-darker ring-1 ring-accent/25",
  },
] as const;

export default function FeaturesSection() {
  return (
    <section
      id="platform"
      className="relative scroll-mt-24 border-y border-slate-800/60 bg-slate-900 py-16 sm:scroll-mt-28 sm:py-20 lg:py-24"
    >
      <div className="frag-container">
        <AnimateOnScroll className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-400">Platform</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Tools built for structured academic discourse
          </h2>
          <p className="mt-4 text-lg font-medium leading-relaxed text-slate-300">
            Trails, peer response, and moderation that turn open discussion into
            evidence-based learning.
          </p>
        </AnimateOnScroll>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {features.map((f, i) => (
            <AnimateOnScroll key={f.title} delayMs={i * 80}>
              <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6 backdrop-blur-sm transition-all hover:border-teal-500/30 hover:shadow-lg hover:shadow-teal-500/10 hover:-translate-y-1">
                <div
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/20 to-cyan-600/20 text-teal-400 ring-1 ring-teal-500/30"
                >
                  <FontAwesomeIcon icon={f.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-300 sm:text-[0.9375rem]">
                  {f.body}
                </p>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
