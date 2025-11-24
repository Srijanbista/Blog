"use client";

import clsx from "clsx";
import { TextareaHTMLAttributes } from "react";

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

export const TextArea = ({
  label,
  error,
  className,
  rows = 6,
  ...props
}: TextAreaProps) => {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium text-slate-700 dark:text-gray-200">
      {label && <span>{label}</span>}
      <textarea
        rows={rows}
        className={clsx(
          "rounded-md border border-slate-200 bg-white px-3 py-2 text-base text-slate-900 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300/40 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/50",
          error &&
            "border-red-400 focus:border-red-400 focus:ring-red-300/40 dark:border-red-400",
          className,
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-500 dark:text-red-300">{error}</span>}
    </label>
  );
};

