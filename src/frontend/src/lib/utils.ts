import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// ─── Class Merging ────────────────────────────────────────────────────────────

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ─── Currency Formatting ─────────────────────────────────────────────────────

/**
 * Formats a number as a locale-aware currency string.
 * @param amount   Numeric amount (e.g. 75000)
 * @param locale   BCP-47 locale (defaults to browser locale)
 * @param currency ISO-4217 code (defaults to "USD")
 */
export function formatCurrency(
  amount: number,
  locale?: string,
  currency = "USD",
): string {
  try {
    return new Intl.NumberFormat(locale ?? navigator.language, {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency}\u00a0${amount.toLocaleString()}`;
  }
}

// ─── Date Formatting ─────────────────────────────────────────────────────────

/**
 * Formats a Unix ms timestamp or ISO string as a human-readable date with
 * short timezone abbreviation.
 */
export function formatDate(ts: number | string, locale?: string): string {
  try {
    const date = new Date(ts);
    if (Number.isNaN(date.getTime())) return "\u2014";
    return new Intl.DateTimeFormat(locale ?? navigator.language, {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZoneName: "short",
    }).format(date);
  } catch {
    return String(ts);
  }
}

/**
 * Short date without timezone (e.g. "Jan 15, 2025").
 */
export function formatDateShort(ts: number | string, locale?: string): string {
  try {
    const date = new Date(ts);
    if (Number.isNaN(date.getTime())) return "\u2014";
    return new Intl.DateTimeFormat(locale ?? navigator.language, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date);
  } catch {
    return String(ts);
  }
}

// ─── Relative Time ───────────────────────────────────────────────────────────

const THRESHOLDS: Array<{ unit: Intl.RelativeTimeFormatUnit; ms: number }> = [
  { unit: "second", ms: 60_000 },
  { unit: "minute", ms: 60 * 60_000 },
  { unit: "hour", ms: 24 * 60 * 60_000 },
  { unit: "day", ms: 7 * 24 * 60 * 60_000 },
  { unit: "week", ms: 30 * 24 * 60 * 60_000 },
  { unit: "month", ms: 365 * 24 * 60 * 60_000 },
  { unit: "year", ms: Number.POSITIVE_INFINITY },
];

/**
 * Returns a human-readable relative time string (e.g. "2 hours ago").
 * @param ts  Unix ms timestamp
 */
export function formatRelativeTime(ts: number, locale?: string): string {
  try {
    const rtf = new Intl.RelativeTimeFormat(locale ?? navigator.language, {
      numeric: "auto",
    });
    const diff = ts - Date.now();
    const absDiff = Math.abs(diff);
    let prevMs = 1000;
    for (const { unit, ms } of THRESHOLDS) {
      if (absDiff < ms) {
        return rtf.format(Math.round(diff / prevMs), unit);
      }
      prevMs = ms;
    }
    return rtf.format(Math.round(diff / (365 * 24 * 60 * 60_000)), "year");
  } catch {
    return new Date(ts).toLocaleDateString();
  }
}

// ─── Misc Helpers ─────────────────────────────────────────────────────────────

/** Truncates a string to maxLen chars with an ellipsis. */
export function truncate(str: string, maxLen: number): string {
  return str.length <= maxLen ? str : `${str.slice(0, maxLen - 1)}\u2026`;
}

/** Returns up to 2 uppercase initials from a full name. */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}
