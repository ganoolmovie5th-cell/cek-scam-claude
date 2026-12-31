import { BAD_TLDS } from "@/lib/constants";

// Risk classification for URL checks. Pure functions, no I/O.
export function classifyVT(stats: {
  malicious: number; suspicious: number; harmless: number; undetected: number;
}): "SAFE" | "WARNING" | "DANGER" {
  if (stats.malicious >= 3) return "DANGER";
  if (stats.malicious >= 1 || stats.suspicious >= 3) return "WARNING";
  return "SAFE";
}

// ── Heuristic constants (module scope — not re-created per request) ─
const BAD_KEYWORDS = ["phishing", "scam", "fraud", "cepat-kaya", "profit-harian", "investasi-bodong", "pinjol-cepat", "free-money"];
const WARN_WORDS   = ["gratis", "promo99", "flash-sale", "murah-banget", "bonus", "hadiah", "menang", "duit-cepat"];
const SPOOFED      = ["tok0pedia", "tokopedla", "shopppe", "sh0pee", "lazadaa", "gojekk", "grab-promo", "bcaa", "mandiri-bank", "bni-online", "bri-update", "ojk-resmi"];
const RE_MANY_DIGITS  = /\d{5,}/;
const RE_STRIP_PROTO  = /^https?:\/\//;
const RE_STRIP_WWW    = /^www\./;

/** Hostname of a URL-ish string: no scheme, userinfo, port, path, query, fragment or leading www. */
export function hostOf(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(RE_STRIP_PROTO, "")
    .split(/[/?#]/)[0]
    .replace(/^.*@/, "")
    .replace(/:\d*$/, "")
    .replace(RE_STRIP_WWW, "");
}
export function runHeuristic(raw: string): { risk: "SAFE" | "WARNING" | "DANGER"; reasons: string[] } {
  const clean = hostOf(raw);
  const hasUserInfo = raw.trim().replace(RE_STRIP_PROTO, "").split(/[/?#]/)[0].includes("@");
  const danger: string[] = [];
  const warn:   string[] = [];

  if (BAD_TLDS.some((t) => clean.endsWith(t)))
    danger.push(`TLD mencurigakan (.${clean.split(".").pop()}) — sering dipakai scammer`);
  if (BAD_KEYWORDS.some((k) => clean.includes(k)))
    danger.push("Kata kunci berbahaya terdeteksi dalam domain");
  if (SPOOFED.some((b) => clean.includes(b)))
    danger.push("Terindikasi typosquatting — meniru brand terkenal");
  if (WARN_WORDS.some((k) => clean.includes(k)))
    warn.push("Kata kunci promosi mencurigakan dalam URL");
  if (RE_MANY_DIGITS.test(clean))
    warn.push("Banyak angka berurutan dalam domain");
  if ((clean.match(/-/g) ?? []).length >= 4)
    warn.push("Terlalu banyak tanda hubung — pola umum domain scam");
  if (clean.split(".").length > 4)
    warn.push("Subdomain berlapis mencurigakan");

  if (hasUserInfo)
    warn.push("URL memakai '@' — domain asli disembunyikan di belakang tanda itu");
  if (danger.length > 0) return { risk: "DANGER", reasons: danger };
  if (warn.length > 0)   return { risk: "WARNING", reasons: warn };
  return { risk: "SAFE", reasons: [] };
}

export function worstRisk(
  a: "SAFE" | "WARNING" | "DANGER",
  b: "SAFE" | "WARNING" | "DANGER"
): "SAFE" | "WARNING" | "DANGER" {
  const rank = { SAFE: 0, WARNING: 1, DANGER: 2 };
  return rank[a] >= rank[b] ? a : b;
}

