"use client";

import {
  SliderControl as SliderControlPrimitive,
  SliderIndicator as SliderIndicatorPrimitive,
  Slider as SliderPrimitive,
  SliderThumb as SliderThumbPrimitive,
  SliderTrack as SliderTrackPrimitive,
  SliderValue as SliderValuePrimitive,
} from "@ui-sdk/react/slider";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econSpring } from "../lib/motion";

export function Slider({
  className,
  ...props
}: React.ComponentProps<typeof SliderPrimitive>): React.ReactElement {
  return (
    <SliderPrimitive
      className={mergeClassName("econ-slider", className)}
      {...props}
    />
  );
}

export function SliderControl({
  className,
  ...props
}: React.ComponentProps<typeof SliderControlPrimitive>): React.ReactElement {
  return (
    <SliderControlPrimitive
      className={mergeClassName("econ-slider__control", className)}
      {...props}
    />
  );
}

export function SliderTrack({
  className,
  ...props
}: React.ComponentProps<typeof SliderTrackPrimitive>): React.ReactElement {
  return (
    <SliderTrackPrimitive
      className={mergeClassName("econ-slider__track", className)}
      {...props}
    />
  );
}

export function SliderIndicator({
  className,
  ...props
}: React.ComponentProps<typeof SliderIndicatorPrimitive>): React.ReactElement {
  return (
    <SliderIndicatorPrimitive
      className={mergeClassName("econ-slider__indicator", className)}
      {...props}
    />
  );
}

export function SliderThumb({
  className,
  render,
  ...props
}: React.ComponentProps<typeof SliderThumbPrimitive>): React.ReactElement {
  return (
    <SliderThumbPrimitive
      className={mergeClassName("econ-slider__thumb", className)}
      render={
        render ?? (
          <motion.div
            transition={econSpring}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 1.22 }}
          />
        )
      }
      {...props}
    />
  );
}

export function SliderValue({
  className,
  ...props
}: React.ComponentProps<typeof SliderValuePrimitive>): React.ReactElement {
  return (
    <SliderValuePrimitive
      className={mergeClassName("econ-slider__value", className)}
      {...props}
    />
  );
}
