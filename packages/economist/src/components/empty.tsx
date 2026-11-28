"use client";

import { motion } from "motion/react";
import type React from "react";
import { cn } from "../lib/cn";
import { econEase } from "../lib/motion";

export function Empty({
  className,
  children,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={cn("econ-empty", className)}
      data-slot="empty"
      initial={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.24, ease: econEase }}
      {...(props as React.ComponentProps<typeof motion.div>)}
    >
      {children}
    </motion.div>
  );
}

export function EmptyMedia({
  className,
  variant = "icon",
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "default" | "icon";
}): React.ReactElement {
  return (
    <div
      className={cn("econ-empty__media", className)}
      data-slot="empty-media"
      data-variant={variant}
      {...props}
    />
  );
}

export function EmptyHeader({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-empty__header", className)}
      data-slot="empty-header"
      {...props}
    />
  );
}

export function EmptyTitle({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-empty__title", className)}
      data-slot="empty-title"
      {...props}
    />
  );
}

export function EmptyDescription({
  className,
  ...props
}: React.ComponentProps<"p">): React.ReactElement {
  return (
    <p
      className={cn("econ-empty__description", className)}
      data-slot="empty-description"
      {...props}
    />
  );
}

export function EmptyContent({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-empty__content", className)}
      data-slot="empty-content"
      {...props}
    />
  );
}
