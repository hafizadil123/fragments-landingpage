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
      className="fixed bottom-6 left-6 z-[100] max-w-sm"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-desc"
    >
      <div className="bg-white border border-slate-200 rounded-lg shadow-lg p-4">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <p className="text-xs text-slate-700 leading-tight mb-3">
              We use cookies to enhance your experience.{" "}
              <Link
                href="/privacy/"
                className="font-semibold text-teal-600 hover:text-teal-700 underline"
              >
                Learn more
              </Link>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-teal-700 transition-all"
                onClick={() => save("all")}
                aria-label="Accept all cookies"
              >
                Accept
              </button>
              <button
                type="button"
                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors"
                onClick={() => save("essential")}
                aria-label="Accept only essential cookies"
              >
                Essential
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => save("essential")}
            className="text-slate-400 hover:text-slate-600"
            aria-label="Close"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
