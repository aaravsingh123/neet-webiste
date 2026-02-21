export default function Loading(): JSX.Element {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center px-4">
      <div className="w-full rounded-3xl border border-white/10 bg-slate-900/70 p-8">
        <div className="h-4 w-36 animate-pulse rounded bg-slate-700" />
        <div className="mt-4 h-10 w-72 animate-pulse rounded bg-slate-700" />
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-24 animate-pulse rounded-2xl bg-slate-700/60" />
          ))}
        </div>
      </div>
    </main>
  );
}
