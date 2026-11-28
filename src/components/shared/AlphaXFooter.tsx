import Link from "next/link";
import { ALPHAX_CONTACT } from "@/config/brands";

export function AlphaXFooter({
  storeName,
  className = "bg-neutral-950 text-neutral-200",
}: {
  storeName: string;
  className?: string;
}) {
  return (
    <footer className={`border-t border-black/10 ${className}`}>
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs">
          <div className="space-y-1.5">
            <p className="font-semibold text-sm">
              {storeName} — Demonstration Storefront
            </p>
            <p className="opacity-75">
              Fictional products, pricing, certifications, and offers are for demonstration purposes only.
            </p>
          </div>

          <div className="space-y-1 md:text-right">
            <p className="font-semibold">
              Designed &amp; Developed by {ALPHAX_CONTACT.company}
            </p>
            <p className="opacity-80">
              Website:{" "}
              <a
                href={ALPHAX_CONTACT.website}
                target="_blank"
                rel="noreferrer"
                className="underline hover:opacity-100"
              >
                {ALPHAX_CONTACT.website}
              </a>
            </p>
            <p className="opacity-80">
              Email:{" "}
              <a
                href={`mailto:${ALPHAX_CONTACT.email}`}
                className="underline hover:opacity-100"
              >
                {ALPHAX_CONTACT.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-current/15 pt-5 text-[11px] opacity-75">
          <span>© 2026 {ALPHAX_CONTACT.company}</span>
          <Link href="/" className="underline hover:opacity-100">
            Back to AlphaX Showcase
          </Link>
        </div>
      </div>
    </footer>
  );
}
