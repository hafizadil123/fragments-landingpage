"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";
import AnimateOnScroll from "./AnimateOnScroll";

const ours = [
  "Structured trails keep context and argument structure intact",
  "AI + human moderation for integrity and academic tone",
  "Educator recognition tied to discussion quality, not volume",
  "Transparent records for evaluation and admin review",
  "Evidence required on every contribution",
  "Cohort-based rooms that stay on academic norms",
];

const theirs = [
  "Feeds bury thoughtful posts under rapid-fire noise",
  "Manual moderation that does not scale consistently",
  "Teaching judged by activity counts, not learning impact",
  "Hard to show rigor to admins, accreditors, or families",
  "No evidence bar—superficial takes pass as discourse",
  "Open access → overload and context collapse",
];

export default function ComparisonSection() {
  return (
    <section className="border-y border-slate-800/60 bg-slate-950 py-16 sm:py-20 lg:py-24">
      <div className="frag-container">
        <AnimateOnScroll className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-400">Why switch</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Built for academic discourse—not generic social feed
          </h2>
          <p className="mt-4 text-lg font-medium leading-relaxed text-slate-300">
            Structure, quality control, and evaluation that forums and social
            platforms were never designed to deliver.
          </p>
        </AnimateOnScroll>

        <div className="mx-auto mt-12 grid w-full max-w-5xl gap-8 lg:grid-cols-2 lg:gap-12">
          <AnimateOnScroll>
            <div className="rounded-2xl border border-teal-500/30 bg-slate-900/50 p-8 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-teal-400">
                With Fragments
              </p>
              <ul className="mt-5 space-y-3.5">
                {ours.map((line) => (
                  <li key={line} className="flex gap-3 text-white">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-500 text-white">
                      <FontAwesomeIcon icon={faCheck} className="h-3 w-3" />
                    </span>
                    <span className="text-sm font-medium leading-snug">
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delayMs={100}>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                Status quo forums
              </p>
              <ul className="mt-5 space-y-3.5">
                {theirs.map((line) => (
                  <li key={line} className="flex gap-3 text-slate-400">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-700 text-slate-400">
                      <FontAwesomeIcon icon={faXmark} className="h-3 w-3" />
                    </span>
                    <span className="text-sm leading-snug">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
