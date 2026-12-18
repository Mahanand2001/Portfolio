"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#04060b] px-6 text-center text-white">
      <span className="font-mono text-xs tracking-widest text-rose-400 uppercase">
        System Exception
      </span>
      <h1 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-bold">
        Something went wrong.
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        An unexpected error occurred while rendering this view.
      </p>
      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-cyan-400 px-6 py-2.5 text-xs font-semibold text-slate-950"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-white/15 px-6 py-2.5 text-xs text-slate-200"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
