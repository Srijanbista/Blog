"use client";

import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
};

export const EmptyState = ({
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) => (
  <div className="rounded-xl border border-black/10 bg-white/90 p-8 text-center text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-white/80">
    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
    {description && <p className="mt-2 text-sm">{description}</p>}
    {actionHref && actionLabel && (
      <Link
        href={actionHref}
        className="mt-4 inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
      >
        {actionLabel}
      </Link>
    )}
  </div>
);

