"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  readCookieConsent,
  writeCookieConsent,
  type CookieConsentChoice,
} from "@/lib/cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readCookieConsent() === null);
  }, []);

  // No padding needed for bottom-left card
  useEffect(() => {
    if (!visible) {
      document.body.style.paddingBottom = "";
      return;
    }
    return () => {
      document.body.style.paddingBottom = "";
    };
  }, [visible]);

  const save = (choice: CookieConsentChoice) => {
    writeCookieConsent(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <>
      <style jsx>{`
        body.cookie-banner-visible {
          padding-bottom: 0;
        }
      `}</style>
      <div
        className="fixed inset-x-0 bottom-0 z-[110] max-h-[25vh] lg:left-6 lg:right-auto lg:bottom-6 lg:max-w-md lg:max-h-none"
        role="dialog"
        aria-modal="false"
        aria-labelledby="cookie-banner-title"
        aria-describedby="cookie-banner-desc"
      >
        <div className="bg-slate-900/95 backdrop-blur-xl border-t lg:border lg:rounded-2xl border-white/10 p-4 lg:p-5 shadow-2xl shadow-black/50">
          <div className="flex flex-col gap-3">
            <div>
              <h2
                id="cookie-banner-title"
                className="text-sm lg:text-base font-bold text-white mb-1 lg:mb-2"
              >
                Cookie Settings
              </h2>
              <p
                id="cookie-banner-desc"
                className="text-xs lg:text-sm text-slate-300 leading-relaxed"
              >
                We use cookies to enhance your experience.{" "}
                <Link
                  href="/privacy/"
                  className="font-semibold text-teal-400 hover:text-teal-300 underline"
                >
                  Learn more
                </Link>
              </p>
            </div>
            <div className="flex gap-2 lg:flex-col lg:gap-2">
              <button
                type="button"
                className="flex-1 rounded-lg lg:rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 px-4 lg:px-5 py-2 lg:py-3 text-xs lg:text-sm font-bold text-white shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 transition-all"
                onClick={() => save("all")}
                aria-label="Accept all cookies"
              >
                Accept all
              </button>
              <button
                type="button"
                className="flex-1 rounded-lg lg:rounded-xl px-4 lg:px-5 py-2 lg:py-3 text-xs lg:text-sm font-semibold text-slate-200 border border-slate-700 hover:bg-white/5 transition-colors"
                onClick={() => save("essential")}
                aria-label="Accept only essential cookies"
              >
                Essential
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
