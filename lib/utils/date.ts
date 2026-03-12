import { intervalToDuration } from 'date-fns';

import type { CountdownSnapshot } from '@/lib/domain/types';

export const toIsoDateString = (date: Date): string => date.toISOString();

export const buildCountdownSnapshot = (targetIsoDate: string, now: Date = new Date()): CountdownSnapshot => {
  const target = new Date(targetIsoDate);

  if (Number.isNaN(target.getTime()) || target.getTime() <= now.getTime()) {
    return {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalSeconds: 0,
      isExpired: true
    };
  }

  const duration = intervalToDuration({ start: now, end: target });
  const totalSeconds = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));

  return {
    years: duration.years ?? 0,
    months: duration.months ?? 0,
    days: duration.days ?? 0,
    hours: duration.hours ?? 0,
    minutes: duration.minutes ?? 0,
    seconds: duration.seconds ?? 0,
    totalSeconds,
    isExpired: false
  };
};

const monthLookup: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11
};

export const parseMonthDateYear = (value: string): Date | null => {
  const match = value.trim().match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (!match) {
    return null;
  }

  const month = monthLookup[match[1].toLowerCase()];
  if (month === undefined) {
    return null;
  }

  const day = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(Date.UTC(year, month, day, 8, 30, 0));

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date;
};
