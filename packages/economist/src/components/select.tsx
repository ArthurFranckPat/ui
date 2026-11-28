"use client";

import {
  SelectContent as SelectContentPrimitive,
  SelectEmpty as SelectEmptyPrimitive,
  SelectGroupLabel as SelectGroupLabelPrimitive,
  SelectGroup as SelectGroupPrimitive,
  SelectItemIndicator as SelectItemIndicatorPrimitive,
  SelectItem as SelectItemPrimitive,
  SelectItemText as SelectItemTextPrimitive,
  Select as SelectPrimitive,
  SelectSeparator as SelectSeparatorPrimitive,
  SelectTrigger as SelectTriggerPrimitive,
  SelectValue as SelectValuePrimitive,
} from "@ui-sdk/react/select";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econEase, econSpring } from "../lib/motion";

export const Select: typeof SelectPrimitive = SelectPrimitive;

export function SelectTrigger({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof SelectTriggerPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <SelectTriggerPrimitive
      className={mergeClassName("econ-select-trigger", className)}
      {...props}
    >
      {children}
      <svg
        aria-hidden="true"
        className="econ-select-chevron"
        fill="none"
        height="14"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="14"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </SelectTriggerPrimitive>
  );
}

export function SelectValue({
  className,
  ...props
}: React.ComponentProps<typeof SelectValuePrimitive>): React.ReactElement {
  return (
    <SelectValuePrimitive
      className={mergeClassName("econ-select-value", className)}
      {...props}
    />
  );
}

export function SelectContent({
  className,
  sideOffset = 4,
  render,
  ...props
}: React.ComponentProps<typeof SelectContentPrimitive>): React.ReactElement {
  return (
    <SelectContentPrimitive
      className={mergeClassName("econ-popup-surface", className)}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            initial={{ opacity: 0, scale: 0.985, y: -6 }}
            transition={{ duration: 0.16, ease: econEase }}
          />
        )
      }
      sideOffset={sideOffset}
      {...props}
    />
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof SelectItemPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <SelectItemPrimitive
      className={mergeClassName("econ-select-item", className)}
      {...props}
    >
      <SelectItemTextPrimitive>{children}</SelectItemTextPrimitive>
      <SelectItemIndicatorPrimitive
        className="econ-select-indicator"
        render={
          <motion.span
            animate={{ scale: 1 }}
            initial={{ scale: 0.5 }}
            transition={econSpring}
          />
        }
      >
        <svg
          aria-hidden="true"
          fill="none"
          height="14"
          stroke="currentColor"
          strokeWidth="2.4"
          viewBox="0 0 24 24"
          width="14"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </SelectItemIndicatorPrimitive>
    </SelectItemPrimitive>
  );
}

export const SelectGroup: typeof SelectGroupPrimitive = SelectGroupPrimitive;

export function SelectGroupLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectGroupLabelPrimitive>): React.ReactElement {
  return (
    <SelectGroupLabelPrimitive
      className={mergeClassName("econ-select-label", className)}
      {...props}
    />
  );
}

export function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectSeparatorPrimitive>): React.ReactElement {
  return (
    <SelectSeparatorPrimitive
      className={mergeClassName("econ-select-separator", className)}
      {...props}
    />
  );
}

export function SelectEmpty({
  className,
  ...props
}: React.ComponentProps<typeof SelectEmptyPrimitive>): React.ReactElement {
  return (
    <SelectEmptyPrimitive
      className={mergeClassName("econ-field-description", className)}
      {...props}
    />
  );
}
