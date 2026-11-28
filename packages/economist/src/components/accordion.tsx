"use client";

import {
  AccordionHeader as AccordionHeaderPrimitive,
  AccordionItem as AccordionItemPrimitive,
  AccordionPanel as AccordionPanelPrimitive,
  Accordion as AccordionPrimitive,
  AccordionTrigger as AccordionTriggerPrimitive,
} from "@ui-sdk/react/accordion";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econEase } from "../lib/motion";

export function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive>): React.ReactElement {
  return (
    <AccordionPrimitive
      className={mergeClassName("econ-accordion", className)}
      {...props}
    />
  );
}

export function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionItemPrimitive>): React.ReactElement {
  return (
    <AccordionItemPrimitive
      className={mergeClassName("econ-accordion__item", className)}
      {...props}
    />
  );
}

export function AccordionHeader({
  className,
  ...props
}: React.ComponentProps<typeof AccordionHeaderPrimitive>): React.ReactElement {
  return (
    <AccordionHeaderPrimitive
      className={mergeClassName("econ-accordion__header", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof AccordionTriggerPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <AccordionTriggerPrimitive
      className={mergeClassName("econ-accordion__trigger", className)}
      {...props}
    >
      <span>{children}</span>
      <svg
        aria-hidden="true"
        className="econ-accordion__chevron"
        fill="none"
        height="16"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="16"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </AccordionTriggerPrimitive>
  );
}

export function AccordionPanel({
  className,
  render,
  ...props
}: React.ComponentProps<typeof AccordionPanelPrimitive>): React.ReactElement {
  return (
    <AccordionPanelPrimitive
      className={mergeClassName("econ-accordion__panel", className)}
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
