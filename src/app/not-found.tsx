import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#04060b] px-6 text-center text-white">
      <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
        404 // Route Not Found
      </span>
      <h1 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-bold sm:text-5xl">
        Lost in Cyberspace.
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        The page you requested does not exist on this portfolio.
      </p>
      <Link
        href="/"
        className="mt-7 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-2.5 text-xs font-semibold text-slate-950"
      >
        Return to Portfolio
      </Link>
    </div>
  );
}
