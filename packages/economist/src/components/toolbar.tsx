"use client";

import {
  ToolbarButton as ToolbarButtonPrimitive,
  ToolbarGroup as ToolbarGroupPrimitive,
  ToolbarInput as ToolbarInputPrimitive,
  ToolbarLink as ToolbarLinkPrimitive,
  Toolbar as ToolbarPrimitive,
  ToolbarSeparator as ToolbarSeparatorPrimitive,
} from "@ui-sdk/react/toolbar";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econSpring } from "../lib/motion";

export function Toolbar({
  className,
  ...props
}: React.ComponentProps<typeof ToolbarPrimitive>): React.ReactElement {
  return (
    <ToolbarPrimitive
      className={mergeClassName("econ-toolbar", className)}
      {...props}
    />
  );
}

export function ToolbarButton({
  className,
  render,
  ...props
}: React.ComponentProps<typeof ToolbarButtonPrimitive>): React.ReactElement {
  return (
    <ToolbarButtonPrimitive
      className={mergeClassName("econ-toolbar__button", className)}
      render={
        render ?? (
          <motion.button transition={econSpring} whileTap={{ scale: 0.96 }} />
        )
      }
      {...props}
    />
  );
}

export function ToolbarLink({
  className,
  ...props
}: React.ComponentProps<typeof ToolbarLinkPrimitive>): React.ReactElement {
  return (
    <ToolbarLinkPrimitive
      className={mergeClassName("econ-toolbar__link", className)}
      {...props}
    />
  );
}

export function ToolbarGroup({
  className,
  ...props
}: React.ComponentProps<typeof ToolbarGroupPrimitive>): React.ReactElement {
  return (
    <ToolbarGroupPrimitive
      className={mergeClassName("econ-toolbar__group", className)}
      {...props}
    />
  );
}

export function ToolbarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ToolbarSeparatorPrimitive>): React.ReactElement {
  return (
    <ToolbarSeparatorPrimitive
      className={mergeClassName("econ-toolbar__separator", className)}
      {...props}
    />
  );
}

export function ToolbarInput({
  className,
  ...props
}: React.ComponentProps<typeof ToolbarInputPrimitive>): React.ReactElement {
  return (
    <ToolbarInputPrimitive
      className={mergeClassName("econ-toolbar__input", className)}
      {...props}
    />
  );
}
