"use client";

import { AuthForm } from "@/components/forms/AuthForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-50 via-white to-blue-100 px-6 py-16 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950">
      <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white p-8 text-slate-900 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-black/40 dark:text-white">
        <Link href="/" className="text-sm text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white">
          ← Back home
        </Link>
        <h1 className="mt-4 text-3xl font-semibold">Welcome back</h1>
        <p className="text-sm text-slate-600 dark:text-white/60">Sign in to access your dashboard.</p>
        <div className="mt-8">
          <AuthForm mode="login" />
        </div>
      </div>
    </div>
  );
}

