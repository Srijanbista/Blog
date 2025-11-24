"use client";

export const Loader = ({ label = "Loading..." }: { label?: string }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-10 text-sm text-slate-600 dark:text-white/70">
    <span className="h-10 w-10 animate-spin rounded-full border-2 border-slate-300 border-t-slate-500 dark:border-white/30 dark:border-t-white" />
    <span>{label}</span>
  </div>
);

