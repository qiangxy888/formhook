/**
 * Simple spam detection without external services
 * Checks honeypot, timing, and content patterns
 */

const SPAM_PATTERNS = [
  /\b(viagra|casino|lottery|pharma|buy now|click here|free money)\b/i,
  /\[url=/i,
  /\<a\s+href=/i,
  /(http[s]?:\/\/.*){3,}/i, // 3+ URLs
];

export function isSpam(data: Record<string, unknown>): boolean {
  // 1. Honeypot: if _honey field has any value, it's a bot
  if (data._honey || data._honeypot || data._hp) return true;

  // 2. Check content against spam patterns
  const text = Object.values(data).join(' ');
  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(text)) return true;
  }

  // 3. All fields same value (bot filling)
  const values = Object.values(data).filter(v => typeof v === 'string' && v.length > 0);
  if (values.length >= 3 && new Set(values).size === 1) return true;

  return false;
}

// Rate limiting
const submissions = new Map<string, number[]>();
const RATE_LIMIT = 10; // per minute per IP
const WINDOW = 60_000;

export function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const times = submissions.get(ip)?.filter(t => now - t < WINDOW) || [];
  if (times.length >= RATE_LIMIT) return false;
  times.push(now);
  submissions.set(ip, times);
  return true;
}
