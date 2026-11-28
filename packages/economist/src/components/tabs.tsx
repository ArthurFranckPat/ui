"use client";

import {
  TabsIndicator as TabsIndicatorPrimitive,
  TabsList as TabsListPrimitive,
  TabsPanel as TabsPanelPrimitive,
  Tabs as TabsPrimitive,
  TabsTab as TabsTabPrimitive,
} from "@ui-sdk/react/tabs";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econEase } from "../lib/motion";

export function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive>): React.ReactElement {
  return (
    <TabsPrimitive
      className={mergeClassName("econ-tabs", className)}
      {...props}
    />
  );
}

export function TabsList({
  variant = "underline",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof TabsListPrimitive>, "children"> & {
  variant?: "underline" | "boxed";
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <TabsListPrimitive
      className={mergeClassName("econ-tabs__list", className)}
      data-variant={variant}
      {...props}
    >
      {children}
      <TabsIndicatorPrimitive className="econ-tabs__indicator" />
    </TabsListPrimitive>
  );
}

export function TabsTab({
  className,
  ...props
}: React.ComponentProps<typeof TabsTabPrimitive>): React.ReactElement {
  return (
    <TabsTabPrimitive
      className={mergeClassName("econ-tabs__tab", className)}
      {...props}
    />
  );
}

export function TabsPanel({
  className,
  render,
  ...props
}: React.ComponentProps<typeof TabsPanelPrimitive>): React.ReactElement {
  return (
    <TabsPanelPrimitive
      className={mergeClassName("econ-tabs__panel", className)}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.22, ease: econEase }}
          />
        )
      }
      {...props}
    />
  );
}

export const TabsIndicator: typeof TabsIndicatorPrimitive =
  TabsIndicatorPrimitive;
