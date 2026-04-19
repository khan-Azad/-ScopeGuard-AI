"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

const variants: Record<
  ButtonVariant,
  string
> = {
  primary:
    "bg-brand-accent text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] hover:brightness-110",
  secondary:
    "bg-white/10 text-brand-text border border-white/10 hover:bg-white/15",
  ghost: "bg-transparent text-brand-text hover:bg-white/5 border border-white/10",
  danger: "bg-red-500/90 text-white hover:bg-red-500",
};

export const Button = forwardRef<
  HTMLButtonElement,
  HTMLMotionProps<"button"> & {
    variant?: ButtonVariant;
    className?: string;
  }
>(function Button(
  { variant = "primary", className = "", children, ...props },
  ref
) {
  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`touch-target inline-flex items-center justify-center gap-2 rounded-button px-5 py-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
});
