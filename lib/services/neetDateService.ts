import { parseMonthDateYear, toIsoDateString } from '@/lib/utils/date';
import type { ExamDateResult } from '@/lib/domain/types';

const FALLBACK_DATE = process.env.NEET_FALLBACK_EXAM_DATE ?? '2027-05-02T14:00:00+05:30';
const REQUEST_TIMEOUT_MS = 8_000;
const REVALIDATE_SECONDS = 60 * 60 * 6;

type Source = {
  name: string;
  url: string;
};

const SOURCES: Source[] = [
  {
    name: 'National Testing Agency',
    url: 'https://neet.nta.nic.in/'
  },
  {
    name: 'Careers360',
    url: 'https://www.careers360.com/exams/neet'
  },
  {
    name: 'Shiksha',
    url: 'https://www.shiksha.com/medicine-health-sciences/neet-exam-dates'
  },
  {
    name: 'CollegeDekho',
    url: 'https://www.collegedekho.com/exam/neet/important-dates'
  }
];

const datePattern = /\b([A-Za-z]{3,9}\s+\d{1,2},\s*2027)\b/g;
const contextPattern = /\b(neet|nta|exam|ug)\b/i;

const extractLikelyDate = (html: string): Date | null => {
  const sanitized = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--([\s\S]*?)-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const matches = [...sanitized.matchAll(datePattern)];

  for (const match of matches) {
    const candidate = match[1];
    const index = match.index ?? -1;
    if (index < 0) {
      continue;
    }

    const windowStart = Math.max(0, index - 120);
    const windowEnd = Math.min(sanitized.length, index + candidate.length + 120);
    const context = sanitized.slice(windowStart, windowEnd);

    if (!contextPattern.test(context)) {
      continue;
    }

    const parsed = parseMonthDateYear(candidate);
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
