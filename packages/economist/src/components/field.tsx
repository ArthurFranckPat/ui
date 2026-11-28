"use client";

import {
  FieldDescription as FieldDescriptionPrimitive,
  FieldError as FieldErrorPrimitive,
  FieldGroup as FieldGroupPrimitive,
  FieldLabel as FieldLabelPrimitive,
  FieldLegend as FieldLegendPrimitive,
  Field as FieldPrimitive,
  FieldSet as FieldSetPrimitive,
} from "@ui-sdk/react/field";
import { Label as LabelPrimitive } from "@ui-sdk/react/label";
import type React from "react";
import { mergeClassName } from "../lib/cn";

export function Field({
  className,
  ...props
}: React.ComponentProps<typeof FieldPrimitive>): React.ReactElement {
  return (
    <FieldPrimitive
      className={mergeClassName("econ-field", className)}
      {...props}
    />
  );
}

export function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof FieldLabelPrimitive>): React.ReactElement {
  return (
    <FieldLabelPrimitive
      className={mergeClassName("econ-label", className)}
      {...props}
    />
  );
}

export function FieldDescription({
  className,
  ...props
}: React.ComponentProps<typeof FieldDescriptionPrimitive>): React.ReactElement {
  return (
    <FieldDescriptionPrimitive
      className={mergeClassName("econ-field-description", className)}
      {...props}
    />
  );
}

export function FieldError({
  className,
  ...props
}: React.ComponentProps<typeof FieldErrorPrimitive>): React.ReactElement {
  return (
    <FieldErrorPrimitive
      className={mergeClassName("econ-field-error", className)}
      {...props}
    />
  );
}

export function FieldSet({
  className,
  ...props
}: React.ComponentProps<typeof FieldSetPrimitive>): React.ReactElement {
  return (
    <FieldSetPrimitive
      className={mergeClassName("econ-fieldset", className)}
      {...props}
    />
  );
}

export function FieldLegend({
  className,
  ...props
}: React.ComponentProps<typeof FieldLegendPrimitive>): React.ReactElement {
  return (
    <FieldLegendPrimitive
      className={mergeClassName("econ-field-legend", className)}
      {...props}
    />
  );
}

export function FieldGroup({
  className,
  ...props
}: React.ComponentProps<typeof FieldGroupPrimitive>): React.ReactElement {
  return (
    <FieldGroupPrimitive
      className={mergeClassName("econ-field-group", className)}
      {...props}
    />
  );
}

export function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive>): React.ReactElement {
  return (
    <LabelPrimitive
      className={mergeClassName("econ-label", className)}
      {...props}
    />
  );
}
