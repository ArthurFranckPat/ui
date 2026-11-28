"use client";

import {
  AvatarFallback as AvatarFallbackPrimitive,
  AvatarImage as AvatarImagePrimitive,
  Avatar as AvatarPrimitive,
} from "@ui-sdk/react/avatar";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econEase } from "../lib/motion";

export type AvatarSize = "sm" | "md" | "lg";

export type AvatarProps = React.ComponentProps<typeof AvatarPrimitive> & {
  size?: AvatarSize;
  shape?: "square" | "circle";
};

export function Avatar({
  className,
  size = "md",
  shape = "square",
  render,
  ...props
}: AvatarProps): React.ReactElement {
  return (
    <AvatarPrimitive
      className={mergeClassName("econ-avatar", className)}
      data-shape={shape}
      data-size={size}
      render={
        render ?? (
          <motion.span
            transition={{ duration: 0.16, ease: econEase }}
            whileHover={{ scale: 1.04 }}
          />
        )
      }
      {...props}
    />
  );
}

export function AvatarImage({
  className,
  render,
  ...props
}: React.ComponentProps<typeof AvatarImagePrimitive>): React.ReactElement {
  return (
    <AvatarImagePrimitive
      className={mergeClassName("econ-avatar__image", className)}
      render={
        render ?? (
          <motion.img
            animate={{ opacity: 1 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: econEase }}
          />
        )
      }
      {...props}
    />
  );
}

export function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarFallbackPrimitive>): React.ReactElement {
  return (
    <AvatarFallbackPrimitive
      className={mergeClassName("econ-avatar__fallback", className)}
      {...props}
    />
  );
}
