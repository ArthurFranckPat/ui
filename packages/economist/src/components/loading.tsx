"use client";

import { motion } from "motion/react";
import type React from "react";
import { cn } from "../lib/cn";

export function Skeleton({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      aria-hidden="true"
      className={cn("econ-skeleton", className)}
      data-slot="skeleton"
      {...props}
    />
  );
}

export type SpinnerProps = React.ComponentProps<"svg"> & {
  size?: "sm" | "md" | "lg";
  label?: string;
};

const SPINNER_SIZES = {
  lg: 24,
  md: 18,
  sm: 14,
} as const;

export function Spinner({
  className,
  size = "md",
  label = "Chargement",
  ...props
}: SpinnerProps): React.ReactElement {
  const px = SPINNER_SIZES[size];
  return (
    <motion.svg
      animate={{ rotate: 360 }}
      aria-label={label}
      className={cn("econ-spinner", className)}
      data-slot="spinner"
      fill="none"
      height={px}
      role="status"
      transition={{
        duration: 0.9,
        ease: "linear",
        repeat: Number.POSITIVE_INFINITY,
      }}
      viewBox="0 0 24 24"
      width={px}
      {...(props as React.ComponentProps<typeof motion.svg>)}
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="var(--econ-rule)"
        strokeWidth="2.5"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="var(--econ-brand)"
        strokeLinecap="square"
        strokeWidth="2.5"
      />
    </motion.svg>
  );
}
