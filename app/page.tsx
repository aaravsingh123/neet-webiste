import { CountdownClient } from '@/components/CountdownClient';
import { getNeetExamDate } from '@/lib/services/neetDateService';

export default async function HomePage(): Promise<JSX.Element> {
  const examData = await getNeetExamDate();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-400">NEET 2027</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
          Live Countdown to the Examination
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
          The exam date is resolved from reliable online sources automatically and refreshed daily.
        </p>

        <p className="mt-5 inline-flex rounded-full border border-brand-400/40 bg-brand-500/10 px-4 py-2 text-sm text-brand-200">
          Exam Date: {new Date(examData.examDate).toLocaleDateString('en-IN', { dateStyle: 'full' })}
        </p>

        <div className="mt-8">
          <CountdownClient examDateIso={examData.examDate} />
        </div>
      </section>
    </main>
  );
}
