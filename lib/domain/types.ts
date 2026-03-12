export type ExamDateResult = {
  examDate: string;
  sourceUrl: string;
  sourceName: string;
  usedFallback: boolean;
  fetchedAt: string;
};

export type CountdownSnapshot = {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  isExpired: boolean;
};
