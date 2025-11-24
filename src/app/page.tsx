import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-blue-100 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 py-24 text-center text-slate-900 dark:text-white">
        <span className="rounded-full border border-black/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-slate-500 dark:border-white/10 dark:text-white/70">
          StoryForge · Blog Platform
        </span>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Shape ideas into beautiful stories with a focused writing flow.
        </h1>
        <p className="max-w-2xl text-base text-slate-600 sm:text-lg dark:text-white/70">
          Manage authentication, draft new posts, keep them organized, and publish when
          you are ready. Built with Next.js App Router, Zustand, and Formik to showcase a
          modern frontend architecture.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/auth/register"
            className="rounded-full bg-blue-600 px-8 py-3 font-medium text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-500"
          >
            Get Started
          </Link>
          <Link
            href="/auth/login"
            className="rounded-full border border-slate-300 px-8 py-3 font-medium text-slate-700 hover:bg-slate-100 dark:border-white/30 dark:text-white/80 dark:hover:bg-white/10"
          >
            I already have an account
          </Link>
        </div>
      </div>
    </div>
  );
}
