"use client";

import {
  SegmentedControlIndicator as SegmentedControlIndicatorPrimitive,
  SegmentedControlItem as SegmentedControlItemPrimitive,
  SegmentedControl as SegmentedControlPrimitive,
} from "@ui-sdk/react/segmented-control";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econSpring } from "../lib/motion";

export function SegmentedControl({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof SegmentedControlPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <SegmentedControlPrimitive
      className={mergeClassName("econ-segmented", className)}
      {...props}
    >
      <SegmentedControlIndicatorPrimitive className="econ-segmented__indicator" />
      {children}
    </SegmentedControlPrimitive>
  );
}

export function SegmentedControlItem({
  className,
  render,
  ...props
}: React.ComponentProps<
  typeof SegmentedControlItemPrimitive
>): React.ReactElement {
  return (
    <SegmentedControlItemPrimitive
      className={mergeClassName("econ-segmented__item", className)}
      render={
        render ?? (
          <motion.button transition={econSpring} whileTap={{ scale: 0.97 }} />
        )
      }
      {...props}
    />
  );
}
