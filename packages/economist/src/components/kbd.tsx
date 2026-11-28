"use client";

import type React from "react";
import { cn } from "../lib/cn";

export function Kbd({
  className,
  ...props
}: React.ComponentProps<"kbd">): React.ReactElement {
  return (
    <kbd className={cn("econ-kbd", className)} data-slot="kbd" {...props} />
  );
}

export function KbdGroup({
  className,
  ...props
}: React.ComponentProps<"span">): React.ReactElement {
  return (
    <span
      className={cn("econ-kbd-group", className)}
      data-slot="kbd-group"
      {...props}
    />
  );
}
