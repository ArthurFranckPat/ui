"use client";

import {
  AutocompleteClear as AutocompleteClearPrimitive,
  AutocompleteContent as AutocompleteContentPrimitive,
  AutocompleteEmpty as AutocompleteEmptyPrimitive,
  AutocompleteGroupLabel as AutocompleteGroupLabelPrimitive,
  AutocompleteGroup as AutocompleteGroupPrimitive,
  AutocompleteInput as AutocompleteInputPrimitive,
  AutocompleteItem as AutocompleteItemPrimitive,
  AutocompleteLabel as AutocompleteLabelPrimitive,
  AutocompleteList as AutocompleteListPrimitive,
  Autocomplete as AutocompletePrimitive,
  AutocompleteSeparator as AutocompleteSeparatorPrimitive,
  AutocompleteStatus as AutocompleteStatusPrimitive,
  AutocompleteTrigger as AutocompleteTriggerPrimitive,
} from "@ui-sdk/react/autocomplete";
import {
  ComboboxChip as ComboboxChipPrimitive,
  ComboboxChipRemove as ComboboxChipRemovePrimitive,
  ComboboxChipsOverflow as ComboboxChipsOverflowPrimitive,
  ComboboxChips as ComboboxChipsPrimitive,
  ComboboxClear as ComboboxClearPrimitive,
  ComboboxContent as ComboboxContentPrimitive,
  ComboboxCreate as ComboboxCreatePrimitive,
  ComboboxEmpty as ComboboxEmptyPrimitive,
  ComboboxGroupLabel as ComboboxGroupLabelPrimitive,
  ComboboxGroup as ComboboxGroupPrimitive,
  ComboboxInput as ComboboxInputPrimitive,
  ComboboxItemIndicator as ComboboxItemIndicatorPrimitive,
  ComboboxItem as ComboboxItemPrimitive,
  ComboboxItemText as ComboboxItemTextPrimitive,
  ComboboxLabel as ComboboxLabelPrimitive,
  ComboboxList as ComboboxListPrimitive,
  Combobox as ComboboxPrimitive,
  ComboboxSeparator as ComboboxSeparatorPrimitive,
  ComboboxStatus as ComboboxStatusPrimitive,
  ComboboxTrigger as ComboboxTriggerPrimitive,
  ComboboxValue as ComboboxValuePrimitive,
} from "@ui-sdk/react/combobox";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econEase } from "../lib/motion";

/* ---------- Combobox ---------- */

export const Combobox: typeof ComboboxPrimitive = ComboboxPrimitive;
export const ComboboxGroup: typeof ComboboxGroupPrimitive =
  ComboboxGroupPrimitive;
export const ComboboxValue: typeof ComboboxValuePrimitive =
  ComboboxValuePrimitive;
export const ComboboxItemText: typeof ComboboxItemTextPrimitive =
  ComboboxItemTextPrimitive;
export const ComboboxChipsOverflow: typeof ComboboxChipsOverflowPrimitive =
  ComboboxChipsOverflowPrimitive;

export function ComboboxLabel({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxLabelPrimitive>): React.ReactElement {
  return (
    <ComboboxLabelPrimitive
      className={mergeClassName("econ-label", className)}
      {...props}
    />
  );
}

export function ComboboxInput({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxInputPrimitive>): React.ReactElement {
  return (
    <ComboboxInputPrimitive
      className={mergeClassName("econ-input econ-combobox__input", className)}
      {...props}
    />
  );
}

export function ComboboxTrigger({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxTriggerPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <ComboboxTriggerPrimitive
      className={mergeClassName("econ-combobox__trigger", className)}
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          className="econ-select-chevron"
          fill="none"
          height="12"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 12 12"
          width="12"
        >
          <path d="M2.5 4.25L6 7.75L9.5 4.25" />
        </svg>
      )}
    </ComboboxTriggerPrimitive>
  );
}

export function ComboboxClear({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxClearPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <ComboboxClearPrimitive
      className={mergeClassName("econ-combobox__clear", className)}
      {...props}
    >
      {children ?? "×"}
    </ComboboxClearPrimitive>
  );
}

export function ComboboxChips({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxChipsPrimitive>): React.ReactElement {
  return (
    <ComboboxChipsPrimitive
      className={mergeClassName("econ-combobox__chips", className)}
      {...props}
    />
  );
}

export function ComboboxChip({
  className,
  render,
  ...props
}: React.ComponentProps<typeof ComboboxChipPrimitive>): React.ReactElement {
  return (
    <ComboboxChipPrimitive
      className={mergeClassName("econ-combobox__chip", className)}
      render={
        render ?? (
          <motion.span
            animate={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.14, ease: econEase }}
          />
        )
      }
      {...props}
    />
  );
}

export function ComboboxChipRemove({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxChipRemovePrimitive>,
  "children"
> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <ComboboxChipRemovePrimitive
      className={mergeClassName("econ-combobox__chip-remove", className)}
      {...props}
    >
      {children ?? "×"}
    </ComboboxChipRemovePrimitive>
  );
}

export function ComboboxContent({
  className,
  sideOffset = 4,
  render,
  ...props
}: React.ComponentProps<typeof ComboboxContentPrimitive>): React.ReactElement {
  return (
    <ComboboxContentPrimitive
      className={mergeClassName(
        "econ-popup-surface econ-combobox__content",
        className,
      )}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            initial={{ opacity: 0, scale: 0.985, y: -4 }}
            transition={{ duration: 0.15, ease: econEase }}
          />
        )
      }
      sideOffset={sideOffset}
      {...props}
    />
  );
}

export function ComboboxList({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxListPrimitive>): React.ReactElement {
  return (
    <ComboboxListPrimitive
      className={mergeClassName("econ-combobox__list", className)}
      {...props}
    />
  );
}

export function ComboboxEmpty({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxEmptyPrimitive>): React.ReactElement {
  return (
    <ComboboxEmptyPrimitive
      className={mergeClassName("econ-combobox__empty", className)}
      {...props}
    />
  );
}

export function ComboboxGroupLabel({
  className,
  ...props
}: React.ComponentProps<
  typeof ComboboxGroupLabelPrimitive
>): React.ReactElement {
  return (
    <ComboboxGroupLabelPrimitive
      className={mergeClassName("econ-menu-label", className)}
      {...props}
    />
  );
}

export function ComboboxItem({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxItemPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <ComboboxItemPrimitive
      className={mergeClassName("econ-menu-item", className)}
      {...props}
    >
      <span>{children}</span>
      <ComboboxItemIndicatorPrimitive className="econ-menu-indicator">
        ✓
      </ComboboxItemIndicatorPrimitive>
    </ComboboxItemPrimitive>
  );
}

export const ComboboxItemIndicator: typeof ComboboxItemIndicatorPrimitive =
  ComboboxItemIndicatorPrimitive;

export function ComboboxSeparator({
  className,
  ...props
}: React.ComponentProps<
  typeof ComboboxSeparatorPrimitive
>): React.ReactElement {
  return (
    <ComboboxSeparatorPrimitive
      className={mergeClassName("econ-menu-separator", className)}
      {...props}
    />
  );
}

export function ComboboxStatus({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxStatusPrimitive>): React.ReactElement {
  return (
    <ComboboxStatusPrimitive
      className={mergeClassName("econ-combobox__status", className)}
      {...props}
    />
  );
}

export function ComboboxCreate({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxCreatePrimitive>): React.ReactElement {
  return (
    <ComboboxCreatePrimitive
      className={mergeClassName("econ-menu-item", className)}
      {...props}
    />
  );
}

/* ---------- Autocomplete ---------- */

export const Autocomplete: typeof AutocompletePrimitive = AutocompletePrimitive;
export const AutocompleteGroup: typeof AutocompleteGroupPrimitive =
  AutocompleteGroupPrimitive;

export function AutocompleteLabel({
  className,
  ...props
}: React.ComponentProps<
  typeof AutocompleteLabelPrimitive
>): React.ReactElement {
  return (
    <AutocompleteLabelPrimitive
      className={mergeClassName("econ-label", className)}
      {...props}
    />
  );
}

export function AutocompleteInput({
  className,
  ...props
}: React.ComponentProps<
  typeof AutocompleteInputPrimitive
>): React.ReactElement {
  return (
    <AutocompleteInputPrimitive
      className={mergeClassName("econ-input econ-combobox__input", className)}
      {...props}
    />
  );
}

export function AutocompleteTrigger({
  className,
  ...props
}: React.ComponentProps<
  typeof AutocompleteTriggerPrimitive
>): React.ReactElement {
  return (
    <AutocompleteTriggerPrimitive
      className={mergeClassName("econ-combobox__trigger", className)}
      {...props}
    />
  );
}

export function AutocompleteClear({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof AutocompleteClearPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <AutocompleteClearPrimitive
      className={mergeClassName("econ-combobox__clear", className)}
      {...props}
    >
      {children ?? "×"}
    </AutocompleteClearPrimitive>
  );
}

export function AutocompleteContent({
  className,
  sideOffset = 4,
  render,
  ...props
}: React.ComponentProps<
  typeof AutocompleteContentPrimitive
>): React.ReactElement {
  return (
    <AutocompleteContentPrimitive
      className={mergeClassName(
        "econ-popup-surface econ-combobox__content",
        className,
      )}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            initial={{ opacity: 0, scale: 0.985, y: -4 }}
            transition={{ duration: 0.15, ease: econEase }}
          />
        )
      }
      sideOffset={sideOffset}
      {...props}
    />
  );
}

export function AutocompleteList({
  className,
  ...props
}: React.ComponentProps<typeof AutocompleteListPrimitive>): React.ReactElement {
  return (
    <AutocompleteListPrimitive
      className={mergeClassName("econ-combobox__list", className)}
      {...props}
    />
  );
}

export function AutocompleteEmpty({
  className,
  ...props
}: React.ComponentProps<
  typeof AutocompleteEmptyPrimitive
>): React.ReactElement {
  return (
    <AutocompleteEmptyPrimitive
      className={mergeClassName("econ-combobox__empty", className)}
      {...props}
    />
  );
}

export function AutocompleteGroupLabel({
  className,
  ...props
}: React.ComponentProps<
  typeof AutocompleteGroupLabelPrimitive
>): React.ReactElement {
  return (
    <AutocompleteGroupLabelPrimitive
      className={mergeClassName("econ-menu-label", className)}
      {...props}
    />
  );
}

export function AutocompleteItem({
  className,
  ...props
}: React.ComponentProps<typeof AutocompleteItemPrimitive>): React.ReactElement {
  return (
    <AutocompleteItemPrimitive
      className={mergeClassName("econ-menu-item", className)}
      {...props}
    />
  );
}

export function AutocompleteSeparator({
  className,
  ...props
}: React.ComponentProps<
  typeof AutocompleteSeparatorPrimitive
>): React.ReactElement {
  return (
    <AutocompleteSeparatorPrimitive
      className={mergeClassName("econ-menu-separator", className)}
      {...props}
    />
  );
}

export function AutocompleteStatus({
  className,
  ...props
}: React.ComponentProps<
  typeof AutocompleteStatusPrimitive
>): React.ReactElement {
  return (
    <AutocompleteStatusPrimitive
      className={mergeClassName("econ-combobox__status", className)}
      {...props}
    />
  );
}
