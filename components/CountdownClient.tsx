'use client';

import { useEffect, useMemo, useState } from 'react';

import { buildCountdownSnapshot } from '@/lib/utils/date';
import { CountdownCard } from '@/components/CountdownCard';

type CountdownClientProps = {
  examDateIso: string;
};

export function CountdownClient({ examDateIso }: CountdownClientProps): JSX.Element {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const snapshot = useMemo(() => buildCountdownSnapshot(examDateIso, now), [examDateIso, now]);

  if (snapshot.isExpired) {
    return (
      <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-6 py-4 text-center text-emerald-200">
        The NEET 2027 target date has passed. Please check official notifications for updated schedules.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-8">
      <CountdownCard label="Years" value={String(snapshot.years)} />
      <CountdownCard label="Months" value={String(snapshot.months)} />
      <CountdownCard label="Days" value={String(snapshot.days)} />
      <CountdownCard label="Hours" value={String(snapshot.hours)} />
      <CountdownCard label="Minutes" value={String(snapshot.minutes)} />
      <CountdownCard label="Seconds" value={String(snapshot.seconds)} />
      <CountdownCard label="Total Seconds" value={snapshot.totalSeconds.toLocaleString()} highlight />
      <CountdownCard label="Target" value={new Date(examDateIso).toLocaleDateString('en-IN')} />
    </div>
  );
}
