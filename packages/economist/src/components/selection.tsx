"use client";

import {
  CheckboxGroup as CheckboxGroupPrimitive,
  CheckboxIndicator as CheckboxIndicatorPrimitive,
  Checkbox as CheckboxPrimitive,
} from "@ui-sdk/react/checkbox";
import {
  RadioGroup as RadioGroupPrimitive,
  RadioIndicator as RadioIndicatorPrimitive,
  Radio as RadioPrimitive,
} from "@ui-sdk/react/radio";
import {
  Switch as SwitchPrimitive,
  SwitchThumb as SwitchThumbPrimitive,
} from "@ui-sdk/react/switch";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econEase, econSpring } from "../lib/motion";

export function Checkbox({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive>): React.ReactElement {
  return (
    <CheckboxPrimitive
      className={mergeClassName("econ-checkbox", className)}
      render={
        <motion.button transition={econSpring} whileTap={{ scale: 0.92 }} />
      }
      {...props}
    >
      {children ?? (
        <CheckboxIndicatorPrimitive className="econ-checkbox__indicator">
          {(state) =>
            state.indeterminate ? (
              <svg
                aria-hidden="true"
                fill="none"
                height="11"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 12 12"
                width="11"
              >
                <motion.path
                  animate={{ pathLength: 1 }}
                  d="M2.5 6h7"
                  initial={{ pathLength: 0 }}
                  transition={{ duration: 0.16, ease: econEase }}
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                fill="none"
                height="11"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 12 12"
                width="11"
              >
                <motion.path
                  animate={{ pathLength: 1 }}
                  d="M2 6.5 4.8 9 10 3"
                  initial={{ pathLength: 0 }}
                  transition={{ duration: 0.18, ease: econEase }}
                />
              </svg>
            )
          }
        </CheckboxIndicatorPrimitive>
      )}
    </CheckboxPrimitive>
  );
}

export function CheckboxGroup({
  orientation = "vertical",
  className,
  ...props
}: React.ComponentProps<typeof CheckboxGroupPrimitive> & {
  orientation?: "vertical" | "horizontal";
}): React.ReactElement {
  return (
    <CheckboxGroupPrimitive
      className={mergeClassName("econ-checkbox-group", className)}
      data-orientation={orientation}
      {...props}
    />
  );
}

export function Radio({
  className,
  children,
  ...props
}: React.ComponentProps<typeof RadioPrimitive>): React.ReactElement {
  return (
    <RadioPrimitive
      className={mergeClassName("econ-radio", className)}
      render={
        <motion.button transition={econSpring} whileTap={{ scale: 0.92 }} />
      }
      {...props}
    >
      {children ?? (
        <RadioIndicatorPrimitive
          className="econ-radio__indicator"
          render={
            <motion.span
              animate={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.25 }}
              transition={econSpring}
            />
          }
        />
      )}
    </RadioPrimitive>
  );
}

export function RadioGroup({
  orientation = "vertical",
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive> & {
  orientation?: "vertical" | "horizontal";
}): React.ReactElement {
  return (
    <RadioGroupPrimitive
      className={mergeClassName("econ-radio-group", className)}
      data-orientation={orientation}
      {...props}
    />
  );
}

export function Switch({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive>): React.ReactElement {
  return (
    <SwitchPrimitive
      className={mergeClassName("econ-switch", className)}
      {...props}
    >
      {children ?? <SwitchThumbPrimitive className="econ-switch__thumb" />}
    </SwitchPrimitive>
  );
}
