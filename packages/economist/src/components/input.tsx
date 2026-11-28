"use client";

import {
  InputClear as InputClearPrimitive,
  InputGroup as InputGroupPrimitive,
  Input as InputPrimitive,
} from "@ui-sdk/react/input";
import {
  NumberInputControl as NumberInputControlPrimitive,
  NumberInputDecrement as NumberInputDecrementPrimitive,
  NumberInputGroup as NumberInputGroupPrimitive,
  NumberInputIncrement as NumberInputIncrementPrimitive,
  NumberInput as NumberInputPrimitive,
} from "@ui-sdk/react/number-input";
import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econSpring } from "../lib/motion";

export function Input({
  className,
  ...props
}: React.ComponentProps<typeof InputPrimitive>): React.ReactElement {
  return (
    <InputPrimitive
      className={mergeClassName("econ-input", className)}
      {...props}
    />
  );
}

export function InputGroup({
  className,
  ...props
}: React.ComponentProps<typeof InputGroupPrimitive>): React.ReactElement {
  return (
    <InputGroupPrimitive
      className={mergeClassName("econ-input-group", className)}
      {...props}
    />
  );
}

export function InputClear({
  className,
  children,
  ...props
}: React.ComponentProps<typeof InputClearPrimitive>): React.ReactElement {
  return (
    <InputClearPrimitive
      aria-label="Effacer"
      className={mergeClassName("econ-input-clear", className)}
      render={
        <motion.button transition={econSpring} whileTap={{ scale: 0.88 }} />
      }
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          fill="none"
          height="14"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width="14"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      )}
    </InputClearPrimitive>
  );
}

export function Textarea({
  className,
  ...props
}: React.ComponentProps<typeof TextareaPrimitive>): React.ReactElement {
  return (
    <TextareaPrimitive
      className={mergeClassName("econ-textarea", className)}
      {...props}
    />
  );
}

export function NumberInput({
  className,
  ...props
}: React.ComponentProps<typeof NumberInputPrimitive>): React.ReactElement {
  return (
    <NumberInputPrimitive
      className={mergeClassName("econ-number-input", className)}
      {...props}
    />
  );
}

export function NumberInputGroup({
  className,
  ...props
}: React.ComponentProps<typeof NumberInputGroupPrimitive>): React.ReactElement {
  return (
    <NumberInputGroupPrimitive
      className={mergeClassName("econ-number-input__group", className)}
      {...props}
    />
  );
}

export function NumberInputControl({
  className,
  ...props
}: React.ComponentProps<
  typeof NumberInputControlPrimitive
>): React.ReactElement {
  return (
    <NumberInputControlPrimitive
      className={mergeClassName("econ-number-input__control", className)}
      {...props}
    />
  );
}

export function NumberInputDecrement({
  className,
  children,
  ...props
}: React.ComponentProps<
  typeof NumberInputDecrementPrimitive
>): React.ReactElement {
  return (
    <NumberInputDecrementPrimitive
      aria-label="Diminuer"
      className={mergeClassName("econ-number-input__btn", className)}
      render={
        <motion.button transition={econSpring} whileTap={{ scale: 0.9 }} />
      }
      {...props}
    >
      {children ?? "−"}
    </NumberInputDecrementPrimitive>
  );
}

export function NumberInputIncrement({
  className,
  children,
  ...props
}: React.ComponentProps<
  typeof NumberInputIncrementPrimitive
>): React.ReactElement {
  return (
    <NumberInputIncrementPrimitive
      aria-label="Augmenter"
      className={mergeClassName("econ-number-input__btn", className)}
      render={
        <motion.button transition={econSpring} whileTap={{ scale: 0.9 }} />
      }
      {...props}
    >
      {children ?? "+"}
    </NumberInputIncrementPrimitive>
  );
}

export const NumberField: typeof NumberInput = NumberInput;
export const NumberFieldGroup: typeof NumberInputGroup = NumberInputGroup;
export const NumberFieldInput: typeof NumberInputControl = NumberInputControl;
export const NumberFieldDecrement: typeof NumberInputDecrement =
  NumberInputDecrement;
export const NumberFieldIncrement: typeof NumberInputIncrement =
  NumberInputIncrement;
