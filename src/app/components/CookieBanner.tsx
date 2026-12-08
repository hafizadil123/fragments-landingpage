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
    <div
      className="fixed bottom-6 left-6 z-[100] max-w-md"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-desc"
    >
      <div className="rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-white/10 p-5 shadow-2xl shadow-black/50">
        <div className="flex flex-col gap-4">
          <div>
            <h2
              id="cookie-banner-title"
              className="text-base font-bold text-white mb-2"
            >
              Cookie Settings
            </h2>
            <p
              id="cookie-banner-desc"
              className="text-sm text-slate-300 leading-relaxed"
            >
              We use cookies to enhance your experience. By continuing, you agree to our use of cookies.{" "}
              <Link
                href="/privacy/"
                className="font-semibold text-teal-400 hover:text-teal-300 underline"
              >
                Learn more
              </Link>
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              className="w-full rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 transition-all"
              onClick={() => save("all")}
              aria-label="Accept all cookies"
            >
              Accept all
            </button>
            <button
              type="button"
              className="w-full rounded-xl px-5 py-3 text-sm font-semibold text-slate-200 border border-slate-700 hover:bg-white/5 transition-colors"
              onClick={() => save("essential")}
              aria-label="Accept only essential cookies"
            >
              Essential only
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
