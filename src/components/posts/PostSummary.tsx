"use client";

type SummaryCardProps = {
  label: string;
  value: string | number;
  subtext?: string;
};

const SummaryCard = ({ label, value, subtext }: SummaryCardProps) => (
  <div className="rounded-2xl border border-black/10 bg-white p-5 text-slate-900 shadow ">
    <p className="text-sm uppercase tracking-wide text-slate-500 ">
      {label}
    </p>
    <p className="mt-2 text-3xl font-semibold">{value}</p>
    {subtext && <p className="text-xs text-slate-500 ">{subtext}</p>}
  </div>
);

export const PostSummary = ({
  total,
  drafts = 0,
  published = 0,
}: {
  total: number;
  drafts?: number;
  published?: number;
}) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <SummaryCard label="Posts" value={total} subtext="Total entries" />
    <SummaryCard label="Published" value={published} subtext="Visible to readers" />
    <SummaryCard label="Drafts" value={drafts} subtext="Work in progress" />
  </div>
);

