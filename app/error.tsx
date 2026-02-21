'use client';

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}): JSX.Element {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-4">
      <div className="w-full rounded-3xl border border-red-400/30 bg-red-500/10 p-8 text-red-100">
        <h2 className="text-2xl font-bold">Unable to load countdown</h2>
        <p className="mt-3 text-sm text-red-200">{error.message || 'Unexpected error occurred.'}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-400"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
