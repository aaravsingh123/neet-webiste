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
  totalSeconds: number;
  isExpired: boolean;
};
