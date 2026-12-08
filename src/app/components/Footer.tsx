import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faFacebook,
  faMedium,
  faProductHunt,
  faQuora,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { SITE_NAME } from "@/lib/seo-constants";

const linkClass =
  "text-sm text-slate-600 transition hover:text-slate-900";

export default function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden bg-slate-50 text-slate-700 border-t border-slate-200">
      <div className="relative frag-container py-14">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 font-bold text-slate-900">
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 ring-1 ring-teal-500/50">
                <Image
                  src="/logo-no-bg.png"
                  alt={`${SITE_NAME} Logo - AI-moderated classroom discussion platform for schools`}
                  width={36}
                  height={36}
                  sizes="36px"
                  className="object-contain p-1 brightness-0 invert opacity-90"
                />
              </span>
              {SITE_NAME}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
              Home of Fragments—the discussion platform for U.S. schools and
              serious learners: guided trails, transparent moderation, and
              credit for educators who show up with rigor.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Company
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/about/" className={linkClass}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/blog/" className={linkClass}>
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact/" className={linkClass}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Legal
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/privacy/" className={linkClass}>
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/terms/" className={linkClass}>
                  Terms of service
                </Link>
              </li>
              <li>
                <Link href="/cookies/" className={linkClass}>
                  Cookie policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer/" className={linkClass}>
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Follow us
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="https://x.com/fragmenttrail"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-2`}
                >
                  <FontAwesomeIcon icon={faTwitter} className="h-4 w-4 text-slate-400" />
                  X
                </Link>
              </li>
              <li>
                <Link
                  href="https://medium.com/@fragmentswebsite"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-2`}
                >
                  <FontAwesomeIcon icon={faMedium} className="h-4 w-4 text-slate-400" />
                  Medium
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.producthunt.com/@jas_sara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-2`}
                >
                  <FontAwesomeIcon icon={faProductHunt} className="h-4 w-4 text-slate-400" />
                  Product Hunt
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.quora.com/profile/Fragments-Trails"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-2`}
                >
                  <FontAwesomeIcon icon={faQuora} className="h-4 w-4 text-slate-400" />
                  Quora
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.facebook.com/profile.php?id=61590392447978"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-2`}
                >
                  <FontAwesomeIcon icon={faFacebook} className="h-4 w-4 text-slate-400" />
                  Facebook
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.instagram.com/fragmentswebsite/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-2`}
                >
                  <FontAwesomeIcon icon={faInstagram} className="h-4 w-4 text-slate-400" />
                  Instagram
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
