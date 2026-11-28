"use client";

import { motion } from "motion/react";
import type React from "react";
import { cn } from "../lib/cn";
import { econEase } from "../lib/motion";

export type CardVariant = "ruled" | "boxed" | "accent" | "tinted" | "plain";

export function Card({
  variant = "boxed",
  className,
  ...props
}: React.ComponentProps<"section"> & {
  variant?: CardVariant;
}): React.ReactElement {
  return (
    <motion.section
      animate={{ opacity: 1, y: 0 }}
      className={cn("econ-card", className)}
      data-variant={variant}
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.26, ease: econEase }}
      {...(props as React.ComponentProps<typeof motion.section>)}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.ComponentProps<"header">): React.ReactElement {
  return <header className={cn("econ-card__header", className)} {...props} />;
}

export function CardTitle({
  as: Component = "h3",
  className,
  ...props
}: React.ComponentProps<"h3"> & {
  as?: "h2" | "h3" | "h4" | "p";
}): React.ReactElement {
  return <Component className={cn("econ-card__title", className)} {...props} />;
}

export function CardDescription({
  className,
  ...props
}: React.ComponentProps<"p">): React.ReactElement {
  return <p className={cn("econ-card__description", className)} {...props} />;
}

export function CardBody({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return <div className={cn("econ-card__body", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.ComponentProps<"footer">): React.ReactElement {
  return <footer className={cn("econ-card__footer", className)} {...props} />;
}
