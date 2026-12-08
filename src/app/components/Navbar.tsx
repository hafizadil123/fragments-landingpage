"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faChevronDown,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { scrollToSection } from "../utils/navigation";
import { frontendAppBaseUrl } from "../utils/frontendAppBaseUrl";

const appBase = frontendAppBaseUrl || "https://app.fragmenttrails.com";

const navLinkClass =
  "rounded-lg px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/5 hover:text-teal-400 sm:text-sm";

const moreItemClass =
  "block w-full rounded-lg px-3 py-2.5 text-left text-xs font-medium text-slate-200 hover:bg-white/5 hover:text-teal-400 sm:text-sm";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreWrapRef = useRef<HTMLLIElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const goProductTour = () => {
    setOpen(false);
    if (pathname === "/") {
      scrollToSection("workflow", router);
    } else {
      router.push("/#workflow");
    }
  };

  useEffect(() => {
    if (!moreOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (
        moreWrapRef.current &&
        !moreWrapRef.current.contains(e.target as Node)
      ) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [moreOpen]);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "border-b border-white/10 bg-slate-950/80 backdrop-blur-xl shadow-lg shadow-black/20" 
        : "border-b border-white/5 bg-slate-950/60 backdrop-blur-md"
    }`}>
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-16">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 font-bold tracking-tight group"
          onClick={() => setOpen(false)}
        >
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-teal-500/20 to-blue-500/20 ring-1 ring-teal-500/30 group-hover:ring-teal-400/50 transition-all">
            <Image
              src="/logo-no-bg.png"
              alt="FragmentTrails Logo - AI-moderated classroom discussion platform"
              width={36}
              height={36}
              sizes="36px"
              fetchPriority="low"
              className="object-contain p-1 brightness-0 invert opacity-90"
            />
          </span>
          <span className="text-base font-bold tracking-tight sm:text-lg bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-400 group-hover:from-teal-300 group-hover:to-blue-300 transition-all">Fragments</span>
        </Link>

        <div className="hidden flex-1 items-center justify-end lg:flex">
          <ul className="flex items-center gap-0.5 pr-2 xl:gap-1 xl:pr-3">
            <li>
              <Link href="/" className={navLinkClass}>
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/explore/"
                className={`${navLinkClass}${
                  pathname.startsWith("/explore") ||
                  pathname.startsWith("/trending") ||
                  pathname.startsWith("/discussions") ||
                  pathname.startsWith("/questions") ||
                  pathname.startsWith("/communities") ||
                  pathname.startsWith("/discover") ||
                  pathname.startsWith("/following") ||
                  pathname.startsWith("/saved") ||
                  pathname.startsWith("/profiles")
                    ? " bg-white/10 font-semibold text-teal-400"
                    : ""
                }`}
              >
                Preview
              </Link>
            </li>
            <li>
              <button type="button" onClick={goProductTour} className={navLinkClass}>
                Product tour
              </button>
            </li>
            <li>
              <Link href="/about/" className={navLinkClass}>
                About
              </Link>
            </li>
            <li>
              <Link href="/how-it-works/" className={navLinkClass}>
                How it works
              </Link>
            </li>
            <li>
              <Link href="/pricing/" className={navLinkClass}>
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/blog/" className={navLinkClass}>
                Blog
              </Link>
            </li>
            <li className="relative" ref={moreWrapRef}>
              <button
                type="button"
                className={`${navLinkClass} inline-flex items-center gap-1`}
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
              >
                More
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`h-3 w-3 transition-transform ${moreOpen ? "rotate-180" : ""}`}
                />
              </button>
              {moreOpen ? (
                <ul
                  className="absolute right-0 top-full z-50 mt-1 min-w-[10.5rem] rounded-xl border border-white/10 bg-slate-900/95 backdrop-blur-xl py-1 shadow-lg shadow-black/50"
                  role="menu"
                >
                  <li role="none">
                    <Link
                      href="/contact/"
                      className={moreItemClass}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                    >
                      Contact
                    </Link>
                  </li>
                  <li role="none">
                    <Link
                      href="/privacy/"
                      className={moreItemClass}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                    >
                      Privacy
                    </Link>
                  </li>
                  <li role="none">
                    <Link
                      href="/terms/"
                      className={moreItemClass}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                    >
                      Terms
                    </Link>
                  </li>
                </ul>
              ) : null}
            </li>
          </ul>

          <div className="flex items-center gap-2 border-l border-white/10 pl-4 xl:gap-3 xl:pl-5">
            <a
              href={`${appBase}/auth/login`}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-200 ring-1 ring-slate-700 transition hover:bg-white/5 hover:ring-slate-600 xl:px-4"
            >
              Sign in
            </a>
            <a
              href={`${appBase}/auth/register`}
              className="rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 px-3 py-2 text-sm font-bold text-white shadow-lg shadow-teal-500/30 transition hover:shadow-teal-500/50 hover:scale-105 xl:px-4"
            >
              Get started
            </a>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-200 ring-1 ring-slate-700 hover:bg-white/5 transition-colors lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <FontAwesomeIcon icon={open ? faXmark : faBars} className="h-5 w-5" />
        </button>
      </nav>

      {open ? (
        <div className="border-t border-white/10 bg-slate-950/95 backdrop-blur-xl px-4 sm:px-6 py-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            <li>
              <Link
                href="/"
                className="block rounded-xl px-3 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-teal-400 transition-colors"
                onClick={() => setOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/explore/"
                className="block rounded-xl px-3 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-teal-400 transition-colors"
                onClick={() => setOpen(false)}
              >
                Preview discussions
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="block w-full rounded-xl px-3 py-3 text-left text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-teal-400 transition-colors"
                onClick={goProductTour}
                aria-label="View product tour"
              >
                Product tour
              </button>
            </li>
            <li>
              <Link
                href="/about/"
                className="block rounded-xl px-3 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-teal-400 transition-colors"
                onClick={() => setOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/how-it-works/"
                className="block rounded-xl px-3 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-teal-400 transition-colors"
                onClick={() => setOpen(false)}
              >
                How it works
              </Link>
            </li>
            <li>
              <Link
                href="/pricing/"
                className="block rounded-xl px-3 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-teal-400 transition-colors"
                onClick={() => setOpen(false)}
              >
                Pricing
              </Link>
            </li>
            <li>
              <Link
                href="/blog/"
                className="block rounded-xl px-3 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-teal-400 transition-colors"
                onClick={() => setOpen(false)}
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                href="/contact/"
                className="block rounded-xl px-3 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-teal-400 transition-colors"
                onClick={() => setOpen(false)}
              >
                Contact
              </Link>
            </li>
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
            <a
              href={`${appBase}/auth/login`}
              className="block rounded-xl py-3 text-center text-sm font-semibold text-slate-200 ring-1 ring-slate-700 hover:bg-white/5 transition-colors"
            >
              Sign in
            </a>
            <a
              href={`${appBase}/auth/register`}
              className="block rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 py-3 text-center text-sm font-bold text-white shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 transition-all"
            >
              Get started
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}