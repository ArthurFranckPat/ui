"use client";

import {
  CollapsiblePanel as CollapsiblePanelPrimitive,
  Collapsible as CollapsiblePrimitive,
  CollapsibleTrigger as CollapsibleTriggerPrimitive,
} from "@ui-sdk/react/collapsible";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econEase } from "../lib/motion";

export function Collapsible({
  className,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive>): React.ReactElement {
  return (
    <CollapsiblePrimitive
      className={mergeClassName("econ-collapsible", className)}
      {...props}
    />
  );
}

export function CollapsibleTrigger({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof CollapsibleTriggerPrimitive>,
  "children"
> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <CollapsibleTriggerPrimitive
      className={mergeClassName("econ-collapsible__trigger", className)}
      {...props}
    >
      <span>{children}</span>
      <svg
        aria-hidden="true"
        className="econ-accordion__chevron"
        fill="none"
        height="14"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 14 14"
        width="14"
      >
        <path d="M3 5l4 4 4-4" />
      </svg>
    </CollapsibleTriggerPrimitive>
  );
}

export function CollapsiblePanel({
  className,
  render,
  ...props
}: React.ComponentProps<typeof CollapsiblePanelPrimitive>): React.ReactElement {
  return (
    <CollapsiblePanelPrimitive
      className={mergeClassName("econ-collapsible__panel", className)}
      render={
        render ?? (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            initial={{ height: 0, opacity: 0 }}
            style={{ overflow: "hidden" }}
            transition={{ duration: 0.24, ease: econEase }}
          />
        )
      }
      {...props}
    />
  );
}
