/**
 * Formatting helpers.
 *
 * Money is an integer number of dinar everywhere in the database. These
 * functions format, they never do arithmetic — all money math happens in
 * Postgres, so no float ever touches a price. Prices in this shop are TND.
 *
 * Prices always render in Western digits, including Arabic storefronts. The unit
 * suffix is localized as DT, د.ت or TND.
 */

import type { Locale } from "./i18n";

const UNIT: Record<Locale, string> = {
  ar: "د.ت",
  fr: "DT",
  en: "TND",
};

/** "2 500 د.ت" in Arabic, "2 500 DT" in French and "2 500 TND" in English. */
export function formatTnd(amount: number, locale: Locale = "ar"): string {
  const digits = new Intl.NumberFormat("en-US").format(Math.round(amount));
  return `${digits} ${UNIT[locale]}`;
}

const DATE_LOCALE: Record<Locale, string> = {
  ar: "ar-TN",
  fr: "fr-TN",
  en: "en-GB",
};

function formatDate(iso: string, locale: Locale = "ar"): string {
  return new Intl.DateTimeFormat(DATE_LOCALE[locale], {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export function formatDateTime(iso: string, locale: Locale = "ar"): string {
  return new Intl.DateTimeFormat(DATE_LOCALE[locale], {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

/** Short "3 days ago" style label, used on reviews and the order queue. */
export function formatRelative(iso: string, locale: Locale = "ar"): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diffMs / 86_400_000);
  if (days < 1) return locale === "ar" ? "اليوم" : locale === "fr" ? "aujourd'hui" : "today";
  if (days === 1) return locale === "ar" ? "أمس" : locale === "fr" ? "hier" : "yesterday";
  if (days < 30) {
    const n = days;
    return locale === "ar" ? `قبل ${n} يوم` : locale === "fr" ? `il y a ${n} j` : `${n} days ago`;
  }
  return formatDate(iso, locale);
}

/** Initials for an avatar fallback when a reviewer has no photo. */
export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("");
}

/** Turn a product name into a URL-safe slug. Arabic letters are preserved. */
export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[^\p{L}\p{N}-]/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

/** Backwards-compatible alias for existing UI imports. */
export const formatDzd = formatTnd;
