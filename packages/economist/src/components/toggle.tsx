"use client";

import {
  ToggleGroup as ToggleGroupPrimitive,
  Toggle as TogglePrimitive,
} from "@ui-sdk/react/toggle";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econSpring } from "../lib/motion";

export function Toggle({
  className,
  disabled,
  render,
  ...props
}: React.ComponentProps<typeof TogglePrimitive>): React.ReactElement {
  return (
    <TogglePrimitive
      className={mergeClassName("econ-toggle", className)}
      disabled={disabled}
      render={
        render ?? (
          <motion.button
            transition={econSpring}
            whileTap={disabled ? undefined : { scale: 0.97 }}
          />
        )
      }
      {...props}
    />
  );
}

export function ToggleGroup({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive>): React.ReactElement {
  return (
    <ToggleGroupPrimitive
      className={mergeClassName("econ-toggle-group", className)}
      {...props}
    />
  );
}
