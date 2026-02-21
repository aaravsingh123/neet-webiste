import { parseMonthDateYear, toIsoDateString } from '@/lib/utils/date';
import type { ExamDateResult } from '@/lib/domain/types';

const FALLBACK_DATE = process.env.NEET_FALLBACK_EXAM_DATE ?? '2027-05-02T14:00:00+05:30';
const REQUEST_TIMEOUT_MS = 8_000;
const REVALIDATE_SECONDS = 60 * 60 * 24;

type Source = {
  name: string;
  url: string;
};

const SOURCES: Source[] = [
  { name: 'National Testing Agency', url: 'https://neet.nta.nic.in/' },
  { name: 'Careers360', url: 'https://www.careers360.com/exams/neet' },
  { name: 'Shiksha', url: 'https://www.shiksha.com/medicine-health-sciences/neet-exam-dates' },
  { name: 'CollegeDekho', url: 'https://www.collegedekho.com/exam/neet/important-dates' }
];

const longMonthPattern = /\b([A-Za-z]{3,9}\s+\d{1,2},\s*2027)\b/g;
const numericPattern = /\b(\d{1,2})[\/-](\d{1,2})[\/-](2027)\b/g;
const contextPattern = /\b(neet|nta|exam|ug|schedule|date|admit|test)\b/i;

const sanitizeHtml = (html: string): string =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--([\s\S]*?)-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const isExamDateContext = (text: string, index: number, matchLength: number): boolean => {
  const windowStart = Math.max(0, index - 160);
  const windowEnd = Math.min(text.length, index + matchLength + 160);
  const context = text.slice(windowStart, windowEnd);
  return contextPattern.test(context);
};

const parseNumericDate = (dayOrMonth: string, monthOrDay: string): Date | null => {
  const first = Number(dayOrMonth);
  const second = Number(monthOrDay);

  if (!Number.isInteger(first) || !Number.isInteger(second)) {
    return null;
  }

  const candidateOrder: Array<{ day: number; month: number }> = [
    { day: first, month: second },
    { day: second, month: first }
  ];

  for (const candidate of candidateOrder) {
    if (candidate.day < 1 || candidate.day > 31 || candidate.month < 1 || candidate.month > 12) {
      continue;
    }

    const date = new Date(Date.UTC(2027, candidate.month - 1, candidate.day, 8, 30, 0));
    if (!Number.isNaN(date.getTime())) {
      return date;
    }
  }

  return null;
};

const extractLikelyDate = (html: string): Date | null => {
  const text = sanitizeHtml(html);

  const longMonthMatches = [...text.matchAll(longMonthPattern)];
  for (const match of longMonthMatches) {
    const candidate = match[1];
    const index = match.index ?? -1;

    if (index < 0 || !isExamDateContext(text, index, candidate.length)) {
      continue;
    }

    const parsed = parseMonthDateYear(candidate);
    if (parsed) {
      return parsed;
    }
  }

  const numericMatches = [...text.matchAll(numericPattern)];
  for (const match of numericMatches) {
    const index = match.index ?? -1;
    const rawCandidate = match[0];

    if (index < 0 || !isExamDateContext(text, index, rawCandidate.length)) {
      continue;
    }

    const parsed = parseNumericDate(match[1], match[2]);
    if (parsed) {
      return parsed;
    }
  }

  return null;
};

const fetchHtml = async (url: string): Promise<string | null> => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; NEETCountdownBot/1.0; +https://vercel.com)',
        Accept: 'text/html,application/xhtml+xml'
      },
      signal: controller.signal,
      next: { revalidate: REVALIDATE_SECONDS }
    });

    if (!response.ok) {
      return null;
    }

    return await response.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
};

const fetchFromSource = async (source: Source): Promise<ExamDateResult | null> => {
  const html = await fetchHtml(source.url);
  if (!html) {
    return null;
  }

  const parsedDate = extractLikelyDate(html);
  if (!parsedDate) {
    return null;
  }

  return {
    examDate: toIsoDateString(parsedDate),
    sourceUrl: source.url,
    sourceName: source.name,
    usedFallback: false,
    fetchedAt: new Date().toISOString()
  };
};

const getFallback = (): ExamDateResult => {
  const fallbackDate = new Date(FALLBACK_DATE);

  return {
    examDate: Number.isNaN(fallbackDate.getTime()) ? '2027-05-02T08:30:00.000Z' : fallbackDate.toISOString(),
    sourceUrl: 'fallback-config',
    sourceName: 'Configured fallback',
    usedFallback: true,
    fetchedAt: new Date().toISOString()
  };
};

export const getNeetExamDate = async (): Promise<ExamDateResult> => {
  for (const source of SOURCES) {
    const result = await fetchFromSource(source);
    if (result) {
      return result;
    }
  }

  return getFallback();
};

export { REVALIDATE_SECONDS };
