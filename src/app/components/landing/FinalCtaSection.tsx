"use client";

import Link from "next/link";
import { frontendAppBaseUrl } from "../../utils/frontendAppBaseUrl";
import AnimateOnScroll from "./AnimateOnScroll";

export default function FinalCtaSection() {
  return (
    <section
      id="journey"
      className="relative overflow-hidden border-y border-slate-800/60 bg-slate-950 py-16 sm:py-24"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_25%_25%,rgba(13,148,136,0.3),transparent_50%),radial-gradient(circle_at_85%_55%,rgba(6,182,212,0.2),transparent_50%)]"
        aria-hidden
      />
      <AnimateOnScroll className="relative frag-container">
        <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Bring Fragments to your learners this term
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg font-medium leading-relaxed text-slate-300">
          Free account in minutes. Invite your cohort, launch a trail—no sales
          call required.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={`${frontendAppBaseUrl}/auth/register`}
            className="inline-flex min-w-[12rem] items-center justify-center rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-teal-500/30 transition hover:shadow-xl hover:shadow-teal-500/40 hover:scale-105"
          >
            Get started
          </Link>
          <Link
            href={`${frontendAppBaseUrl}/auth/login`}
            className="inline-flex min-w-[12rem] items-center justify-center rounded-lg border-2 border-slate-700 bg-slate-900/50 px-8 py-4 text-base font-bold text-white backdrop-blur transition hover:border-teal-500/50 hover:bg-slate-800/50"
          >
            Sign in
          </Link>
        </div>
        <p className="mt-6 text-sm font-medium text-slate-400">
          Need a district-wide rollout or custom terms?{" "}
          <Link href="/contact/" className="text-teal-400 underline-offset-2 hover:underline">
            Talk to our team
          </Link>
          .
        </p>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
