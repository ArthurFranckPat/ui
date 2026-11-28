"use client";

import type React from "react";
import { cn } from "../lib/cn";

/* ---------- Frame (dossier editorial) ---------- */

export function Frame({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div className={cn("econ-frame", className)} data-slot="frame" {...props} />
  );
}

export function FramePanel({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-frame__panel", className)}
      data-slot="frame-panel"
      {...props}
    />
  );
}

export function FrameHeader({
  className,
  ...props
}: React.ComponentProps<"header">): React.ReactElement {
  return (
    <header
      className={cn("econ-frame__header", className)}
      data-slot="frame-header"
      {...props}
    />
  );
}

export function FrameTitle({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-frame__title", className)}
      data-slot="frame-title"
      {...props}
    />
  );
}

export function FrameDescription({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-frame__description", className)}
      data-slot="frame-description"
      {...props}
    />
  );
}

export function FrameFooter({
  className,
  ...props
}: React.ComponentProps<"footer">): React.ReactElement {
  return (
    <footer
      className={cn("econ-frame__footer", className)}
      data-slot="frame-footer"
      {...props}
    />
  );
}

/* ---------- Group (controles joints) ---------- */

export function Group({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
}): React.ReactElement {
  return (
    <div
      className={cn("econ-group", className)}
      data-orientation={orientation}
      data-slot="group"
      role="group"
      {...props}
    />
  );
}

export function GroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
}): React.ReactElement {
  return (
    <div
      aria-hidden="true"
      className={cn("econ-group__separator", className)}
      data-orientation={orientation}
      data-slot="group-separator"
      {...props}
    />
  );
}

export function GroupText({
  className,
  ...props
}: React.ComponentProps<"span">): React.ReactElement {
  return (
    <span
      className={cn("econ-group__text", className)}
      data-slot="group-text"
      {...props}
    />
  );
}

/* ---------- Form ---------- */

export function Form({
  className,
  ...props
}: React.ComponentProps<"form">): React.ReactElement {
  return (
    <form className={cn("econ-form", className)} data-slot="form" {...props} />
  );
}
