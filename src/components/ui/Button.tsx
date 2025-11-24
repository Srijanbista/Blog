"use client";

import clsx from "clsx";
import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  loading?: boolean;
};

export const Button = ({
  children,
  className,
  variant = "primary",
  icon,
  loading,
  disabled,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-offset-2",
        {
          "bg-blue-600 text-white hover:bg-blue-500 focus-visible:outline-blue-600":
            variant === "primary",
          "bg-white text-slate-900 ring-1 ring-black/10 hover:bg-slate-50 focus-visible:outline-blue-600 dark:bg-white/10 dark:text-white dark:ring-white/20 dark:hover:bg-white/20":
            variant === "secondary",
          "bg-transparent text-slate-700 hover:bg-slate-100 focus-visible:outline-slate-300 dark:text-white/80 dark:hover:bg-white/10 dark:focus-visible:outline-white/40":
            variant === "ghost",
        },
        (disabled || loading) && "cursor-not-allowed opacity-60",
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {icon && !loading && <span className="text-lg">{icon}</span>}
      {children}
    </button>
  );
};

