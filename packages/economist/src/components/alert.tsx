"use client";

import { motion } from "motion/react";
import type React from "react";
import { cn } from "../lib/cn";
import { econEase } from "../lib/motion";

export type AlertVariant = "default" | "info" | "success" | "warning" | "error";

export type AlertProps = React.ComponentProps<"div"> & {
  variant?: AlertVariant;
};

export function Alert({
  className,
  variant = "default",
  children,
  ...props
}: AlertProps): React.ReactElement {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={cn("econ-alert", className)}
      data-slot="alert"
      data-variant={variant}
      initial={{ opacity: 0, y: 4 }}
      role="alert"
      transition={{ duration: 0.2, ease: econEase }}
      {...(props as React.ComponentProps<typeof motion.div>)}
    >
      {children}
    </motion.div>
  );
}

export function AlertTitle({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-alert__title", className)}
      data-slot="alert-title"
      {...props}
    />
  );
}

export function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-alert__description", className)}
      data-slot="alert-description"
      {...props}
    />
  );
}

export function AlertAction({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-alert__action", className)}
      data-slot="alert-action"
      {...props}
    />
  );
}
