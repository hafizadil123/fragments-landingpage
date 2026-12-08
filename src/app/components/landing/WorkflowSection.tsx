"use client";

import AnimateOnScroll from "./AnimateOnScroll";

const steps = [
  {
    title: "Create or join trails",
    body: "Educators open a sourced prompt; students join trails that match their coursework.",
  },
  {
    title: "Contribute with evidence",
    body: "Questions, counterpoints, and clarifications stack in order—one coherent thread.",
  },
  {
    title: "Screen before publish",
    body: "AI checks integrity and quality; humans review tone and academic fit.",
  },
  {
    title: "Recognize facilitation",
    body: "Credit educators who raise the room—depth and outcomes, not post counts.",
  },
];

export default function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="border-y border-slate-800/60 bg-slate-950 py-16 sm:py-20 lg:py-24"
    >
      <div className="frag-container">
        <AnimateOnScroll className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-400">Workflow</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">How it works</h2>
          <p className="mt-4 text-lg font-medium leading-relaxed text-slate-300">
            Four steps from opening fragment to recognized facilitation—with
            quality checks built in.
          </p>
        </AnimateOnScroll>

        <ol className="relative mx-auto mt-12 max-w-lg space-y-10 md:hidden">
          <span
            className="absolute left-[1.4375rem] top-6 bottom-6 w-px bg-slate-700"
            aria-hidden
          />
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pl-1">
              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 text-base font-bold text-white ring-4 ring-slate-950">
                {i + 1}
              </div>
              <div className="min-w-0 pt-1">
                <h3 className="text-base font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-300">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="relative mx-auto mt-14 hidden w-full max-w-6xl md:block">
          <div
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent"
            aria-hidden
          />
          <ol className="relative grid grid-cols-4 gap-4 lg:gap-6">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="flex flex-col items-center px-1 text-center"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 text-lg font-bold text-white ring-[5px] ring-slate-950 shadow-lg shadow-teal-500/30">
                  {i + 1}
                </div>
                <h3 className="mt-6 text-sm font-semibold leading-snug text-white sm:text-base">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-300">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
