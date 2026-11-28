"use client";

import {
  CalendarDay as CalendarDayPrimitive,
  CalendarGrid as CalendarGridPrimitive,
  CalendarHeading as CalendarHeadingPrimitive,
  CalendarMonthSelect as CalendarMonthSelectPrimitive,
  CalendarNext as CalendarNextPrimitive,
  CalendarPrevious as CalendarPreviousPrimitive,
  Calendar as CalendarPrimitive,
  CalendarWeekday as CalendarWeekdayPrimitive,
  CalendarWeekdays as CalendarWeekdaysPrimitive,
  CalendarWeeks as CalendarWeeksPrimitive,
  CalendarYearSelect as CalendarYearSelectPrimitive,
} from "@ui-sdk/react/calendar";
import {
  DatePickerClear as DatePickerClearPrimitive,
  DatePickerContent as DatePickerContentPrimitive,
  DatePickerHint as DatePickerHintPrimitive,
  DatePickerInput as DatePickerInputPrimitive,
  DatePickerPreset as DatePickerPresetPrimitive,
  DatePicker as DatePickerPrimitive,
  DatePickerTrigger as DatePickerTriggerPrimitive,
} from "@ui-sdk/react/date-picker";
import { motion } from "motion/react";
import type React from "react";
import { cn, mergeClassName } from "../lib/cn";
import { econEase, econSpring } from "../lib/motion";

/* ---------- Calendar ---------- */

export function Calendar({
  className,
  ...props
}: React.ComponentProps<typeof CalendarPrimitive>): React.ReactElement {
  return (
    <CalendarPrimitive
      className={mergeClassName("econ-calendar", className)}
      {...props}
    />
  );
}

export function CalendarHeader({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return <div className={cn("econ-calendar__header", className)} {...props} />;
}

export function CalendarHeading({
  className,
  ...props
}: React.ComponentProps<typeof CalendarHeadingPrimitive>): React.ReactElement {
  return (
    <CalendarHeadingPrimitive
      className={mergeClassName("econ-calendar__heading", className)}
      {...props}
    />
  );
}

export function CalendarPrevious({
  className,
  children,
  render,
  ...props
}: Omit<React.ComponentProps<typeof CalendarPreviousPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <CalendarPreviousPrimitive
      className={mergeClassName("econ-calendar__nav", className)}
      render={
        render ?? (
          <motion.button transition={econSpring} whileTap={{ scale: 0.94 }} />
        )
      }
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          fill="none"
          height="14"
          stroke="currentColor"
          strokeLinecap="square"
          strokeWidth="1.8"
          viewBox="0 0 14 14"
          width="14"
        >
          <path d="M8.5 3.5L5 7l3.5 3.5" />
        </svg>
      )}
    </CalendarPreviousPrimitive>
  );
}

export function CalendarNext({
  className,
  children,
  render,
  ...props
}: Omit<React.ComponentProps<typeof CalendarNextPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <CalendarNextPrimitive
      className={mergeClassName("econ-calendar__nav", className)}
      render={
        render ?? (
          <motion.button transition={econSpring} whileTap={{ scale: 0.94 }} />
        )
      }
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          fill="none"
          height="14"
          stroke="currentColor"
          strokeLinecap="square"
          strokeWidth="1.8"
          viewBox="0 0 14 14"
          width="14"
        >
          <path d="M5.5 3.5L9 7l-3.5 3.5" />
        </svg>
      )}
    </CalendarNextPrimitive>
  );
}

export function CalendarGrid({
  className,
  ...props
}: React.ComponentProps<typeof CalendarGridPrimitive>): React.ReactElement {
  return (
    <CalendarGridPrimitive
      className={mergeClassName("econ-calendar__grid", className)}
      {...props}
    />
  );
}

export const CalendarWeekdays: typeof CalendarWeekdaysPrimitive =
  CalendarWeekdaysPrimitive;

export function CalendarWeekday({
  className,
  ...props
}: React.ComponentProps<typeof CalendarWeekdayPrimitive>): React.ReactElement {
  return (
    <CalendarWeekdayPrimitive
      className={mergeClassName("econ-calendar__weekday", className)}
      {...props}
    />
  );
}

export const CalendarWeeks: typeof CalendarWeeksPrimitive =
  CalendarWeeksPrimitive;

export function CalendarDay({
  className,
  ...props
}: React.ComponentProps<typeof CalendarDayPrimitive>): React.ReactElement {
  return (
    <CalendarDayPrimitive
      className={mergeClassName("econ-calendar__day", className)}
      {...props}
    />
  );
}

export function CalendarMonthSelect({
  className,
  ...props
}: React.ComponentProps<
  typeof CalendarMonthSelectPrimitive
>): React.ReactElement {
  return (
    <CalendarMonthSelectPrimitive
      className={mergeClassName("econ-calendar__select", className)}
      {...props}
    />
  );
}

export function CalendarYearSelect({
  className,
  ...props
}: React.ComponentProps<
  typeof CalendarYearSelectPrimitive
>): React.ReactElement {
  return (
    <CalendarYearSelectPrimitive
      className={mergeClassName("econ-calendar__select", className)}
      {...props}
    />
  );
}

/* ---------- DatePicker ---------- */

export function DatePicker({
  className,
  ...props
}: React.ComponentProps<typeof DatePickerPrimitive>): React.ReactElement {
  return (
    <DatePickerPrimitive
      className={mergeClassName("econ-date-picker", className)}
      {...props}
    />
  );
}

export function DatePickerInput({
  className,
  ...props
}: React.ComponentProps<typeof DatePickerInputPrimitive>): React.ReactElement {
  return (
    <DatePickerInputPrimitive
      className={mergeClassName(
        "econ-input econ-date-picker__input",
        className,
      )}
      {...props}
    />
  );
}

export function DatePickerTrigger({
  className,
  children,
  render,
  ...props
}: Omit<React.ComponentProps<typeof DatePickerTriggerPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <DatePickerTriggerPrimitive
      className={mergeClassName("econ-date-picker__trigger", className)}
      render={
        render ?? (
          <motion.button transition={econSpring} whileTap={{ scale: 0.94 }} />
        )
      }
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          fill="none"
          height="14"
          stroke="currentColor"
          strokeWidth="1.6"
          viewBox="0 0 16 16"
          width="14"
        >
          <rect height="11" width="12" x="2" y="3" />
          <path d="M2 6.5h12M5.5 1.5v2.5M10.5 1.5v2.5" />
        </svg>
      )}
    </DatePickerTriggerPrimitive>
  );
}

export function DatePickerClear({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof DatePickerClearPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <DatePickerClearPrimitive
      className={mergeClassName("econ-date-picker__clear", className)}
      {...props}
    >
      {children ?? "×"}
    </DatePickerClearPrimitive>
  );
}

export function DatePickerHint({
  className,
  ...props
}: React.ComponentProps<typeof DatePickerHintPrimitive>): React.ReactElement {
  return (
    <DatePickerHintPrimitive
      className={mergeClassName("econ-field-description", className)}
      {...props}
    />
  );
}

export function DatePickerContent({
  className,
  sideOffset = 6,
  render,
  ...props
}: React.ComponentProps<
  typeof DatePickerContentPrimitive
>): React.ReactElement {
  return (
    <DatePickerContentPrimitive
      className={mergeClassName(
        "econ-popup-surface econ-date-picker__content",
        className,
      )}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            initial={{ opacity: 0, scale: 0.98, y: -5 }}
            transition={{ duration: 0.16, ease: econEase }}
          />
        )
      }
      sideOffset={sideOffset}
      {...props}
    />
  );
}

export function DatePickerPreset({
  className,
  render,
  ...props
}: React.ComponentProps<typeof DatePickerPresetPrimitive>): React.ReactElement {
  return (
    <DatePickerPresetPrimitive
      className={mergeClassName("econ-date-picker__preset", className)}
      render={
        render ?? (
          <motion.button transition={econSpring} whileTap={{ scale: 0.97 }} />
        )
      }
      {...props}
    />
  );
}
