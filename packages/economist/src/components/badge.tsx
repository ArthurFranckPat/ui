"use client";

import { motion } from "motion/react";
import type React from "react";
import { cn } from "../lib/cn";
import { econEase } from "../lib/motion";

export type BadgeTone =
  | "neutral"
  | "brand"
  | "ink"
  | "blue"
  | "cyan"
  | "green"
  | "yellow"
  | "red"
  | "outline";

export function Badge({
  tone = "neutral",
  className,
  ...props
}: React.ComponentProps<"span"> & {
  tone?: BadgeTone;
}): React.ReactElement {
  return (
    <span className={cn("econ-badge", className)} data-tone={tone} {...props} />
  );
}

/** Rubrique éditoriale en capitales rouges, avec filet rouge optionnel. */
export function Kicker({
  rule = false,
  className,
  ...props
}: React.ComponentProps<"span"> & { rule?: boolean }): React.ReactElement {
  return (
    <span
      className={cn("econ-kicker", className)}
      data-rule={rule ? "" : undefined}
      {...props}
    />
  );
}

/**
 * « Number block » du guide visuel 2017 : carré numéroté liant le texte au
 * graphique ou à une annotation.
 */
export function NumberBlock({
  tone = "neutral",
  className,
  ...props
}: React.ComponentProps<"span"> & {
  tone?: "neutral" | "ink" | "brand" | "blue";
}): React.ReactElement {
  return (
    <span
      className={cn("econ-number-block", className)}
      data-tone={tone}
      {...props}
    />
  );
}

/** Encadré d'analyse ou de mise en évidence (« highlight panel »). */
export function EditorialCallout({
  tone = "neutral",
  title,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"aside">, "title"> & {
  tone?: "neutral" | "brand" | "info" | "warning" | "danger";
  title?: React.ReactNode;
}): React.ReactElement {
  return (
    <motion.aside
      animate={{ opacity: 1, x: 0 }}
      className={cn("econ-callout", className)}
      data-tone={tone}
      initial={{ opacity: 0, x: -6 }}
      transition={{ duration: 0.24, ease: econEase }}
      {...(props as React.ComponentProps<typeof motion.aside>)}
    >
      {title ? <p className="econ-callout__title">{title}</p> : null}
      <div className="econ-callout__body">{children}</div>
    </motion.aside>
  );
}
