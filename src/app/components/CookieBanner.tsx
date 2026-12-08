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
      className="fixed inset-x-0 bottom-0 z-[110]"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-desc"
    >
      <div className="bg-slate-900/95 backdrop-blur-xl border-t border-white/10 shadow-2xl shadow-black/50">
        <div className="frag-container">
          <div className="flex items-center gap-3 py-3">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-300 leading-tight">
                We use cookies to enhance your experience.{" "}
                <Link
                  href="/privacy/"
                  className="font-semibold text-teal-400 hover:text-teal-300 underline whitespace-nowrap"
                >
                  Learn more
                </Link>
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                className="rounded-lg bg-gradient-to-r from-teal-500 to-blue-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 transition-all whitespace-nowrap"
                onClick={() => save("all")}
                aria-label="Accept all cookies"
              >
                Accept
              </button>
              <button
                type="button"
                className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-200 border border-slate-700 hover:bg-white/5 transition-colors whitespace-nowrap"
                onClick={() => save("essential")}
                aria-label="Accept only essential cookies"
              >
                Essential
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
