"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  icon?: ReactNode;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  icon,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60",
        size === "md" ? "h-11 px-4" : "h-9 px-3 text-xs",
        variant === "primary" &&
          "border-cyan-300/40 bg-cyan-300 text-slate-950 shadow-[0_0_40px_rgba(103,232,249,0.18)] hover:bg-cyan-200",
        variant === "secondary" &&
          "border-white/12 bg-white/6 text-white hover:bg-white/10",
        variant === "ghost" &&
          "border-transparent bg-transparent text-slate-300 hover:bg-white/8 hover:text-white",
        variant === "danger" &&
          "border-rose-400/30 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
