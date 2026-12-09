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
      className="fixed inset-x-0 top-16 z-[100]"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-desc"
      style={{ transform: "translateZ(0)" }}
    >
      <div className="bg-amber-50 border-b border-amber-200 shadow-sm">
        <div className="frag-container">
          <div className="flex items-center gap-3 py-2.5">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-700 leading-tight">
                We use cookies to enhance your experience.{" "}
                <Link
                  href="/privacy/"
                  className="font-semibold text-teal-700 hover:text-teal-800 underline whitespace-nowrap"
                >
                  Learn more
                </Link>
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                className="rounded-lg bg-teal-600 px-4 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-teal-700 transition-all whitespace-nowrap"
                onClick={() => save("all")}
                aria-label="Accept all cookies"
              >
                Accept
              </button>
              <button
                type="button"
                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-300 bg-white hover:bg-slate-50 transition-colors whitespace-nowrap"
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
