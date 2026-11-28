"use client";

import {
  ScrollAreaContent as ScrollAreaContentPrimitive,
  ScrollAreaCorner as ScrollAreaCornerPrimitive,
  ScrollArea as ScrollAreaPrimitive,
  ScrollAreaScrollbar as ScrollAreaScrollbarPrimitive,
  ScrollAreaThumb as ScrollAreaThumbPrimitive,
  ScrollAreaViewport as ScrollAreaViewportPrimitive,
} from "@ui-sdk/react/scroll-area";
import type React from "react";
import { mergeClassName } from "../lib/cn";

export function ScrollArea({
  className,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive>): React.ReactElement {
  return (
    <ScrollAreaPrimitive
      className={mergeClassName("econ-scroll-area", className)}
      {...props}
    />
  );
}

export function ScrollAreaViewport({
  className,
  ...props
}: React.ComponentProps<
  typeof ScrollAreaViewportPrimitive
>): React.ReactElement {
  return (
    <ScrollAreaViewportPrimitive
      className={mergeClassName("econ-scroll-area__viewport", className)}
      {...props}
    />
  );
}

export function ScrollAreaContent({
  className,
  ...props
}: React.ComponentProps<
  typeof ScrollAreaContentPrimitive
>): React.ReactElement {
  return (
    <ScrollAreaContentPrimitive
      className={mergeClassName("econ-scroll-area__content", className)}
      {...props}
    />
  );
}

export function ScrollAreaScrollbar({
  className,
  ...props
}: React.ComponentProps<
  typeof ScrollAreaScrollbarPrimitive
>): React.ReactElement {
  return (
    <ScrollAreaScrollbarPrimitive
      className={mergeClassName("econ-scroll-area__scrollbar", className)}
      {...props}
    />
  );
}

export function ScrollAreaThumb({
  className,
  ...props
}: React.ComponentProps<typeof ScrollAreaThumbPrimitive>): React.ReactElement {
  return (
    <ScrollAreaThumbPrimitive
      className={mergeClassName("econ-scroll-area__thumb", className)}
      {...props}
    />
  );
}

export const ScrollAreaCorner: typeof ScrollAreaCornerPrimitive =
  ScrollAreaCornerPrimitive;
