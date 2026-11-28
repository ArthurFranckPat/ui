"use client";

import {
  OTPInputGroup as OTPInputGroupPrimitive,
  OTPInput as OTPInputPrimitive,
  OTPInputSeparator as OTPInputSeparatorPrimitive,
  OTPInputSlot as OTPInputSlotPrimitive,
} from "@ui-sdk/react/otp-input";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econSpring } from "../lib/motion";

export function OTPInput({
  className,
  ...props
}: React.ComponentProps<typeof OTPInputPrimitive>): React.ReactElement {
  return (
    <OTPInputPrimitive
      className={mergeClassName("econ-otp", className)}
      {...props}
    />
  );
}

export function OTPInputGroup({
  className,
  ...props
}: React.ComponentProps<typeof OTPInputGroupPrimitive>): React.ReactElement {
  return (
    <OTPInputGroupPrimitive
      className={mergeClassName("econ-otp__group", className)}
      {...props}
    />
  );
}

export function OTPInputSlot({
  className,
  render,
  ...props
}: React.ComponentProps<typeof OTPInputSlotPrimitive>): React.ReactElement {
  return (
    <OTPInputSlotPrimitive
      className={mergeClassName("econ-otp__slot", className)}
      render={
        render ?? (
          <motion.div transition={econSpring} whileTap={{ scale: 0.96 }} />
        )
      }
      {...props}
    />
  );
}

export function OTPInputSeparator({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof OTPInputSeparatorPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <OTPInputSeparatorPrimitive
      className={mergeClassName("econ-otp__separator", className)}
      {...props}
    >
      {children ?? "–"}
    </OTPInputSeparatorPrimitive>
  );
}

export const OTPField: typeof OTPInput = OTPInput;
export const OTPFieldGroup: typeof OTPInputGroup = OTPInputGroup;
export const OTPFieldSlot: typeof OTPInputSlot = OTPInputSlot;
export const OTPFieldSeparator: typeof OTPInputSeparator = OTPInputSeparator;
