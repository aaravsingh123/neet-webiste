import { CountdownClient } from '@/components/CountdownClient';
import { getNeetExamDate } from '@/lib/services/neetDateService';

export default async function HomePage(): Promise<JSX.Element> {
  const examData = await getNeetExamDate();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-400">NEET 2027</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
          Countdown to NEET UG 2027
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
          Stay focused and track every moment left until exam day. The target date is fetched server-side from
          trusted education portals with automatic revalidation and a safe fallback.
        </p>

        <div className="mt-8">
          <CountdownClient examDateIso={examData.examDate} />
        </div>

        <div className="mt-8 grid gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-xs text-slate-300 sm:grid-cols-2">
          <p>
            <span className="text-slate-400">Resolved date:</span> {new Date(examData.examDate).toUTCString()}
          </p>
          <p>
            <span className="text-slate-400">Data source:</span> {examData.sourceName}
          </p>
          <p className="sm:col-span-2 break-all">
            <span className="text-slate-400">Source URL:</span> {examData.sourceUrl}
          </p>
          <p>
            <span className="text-slate-400">Fetched at:</span> {new Date(examData.fetchedAt).toUTCString()}
          </p>
          <p>
            <span className="text-slate-400">Fallback active:</span> {examData.usedFallback ? 'Yes' : 'No'}
          </p>
        </div>
      </section>
    </main>
  );
}
