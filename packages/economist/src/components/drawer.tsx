"use client";

import {
  DrawerBackdrop as DrawerBackdropPrimitive,
  DrawerClose as DrawerClosePrimitive,
  DrawerContent as DrawerContentPrimitive,
  DrawerDescription as DrawerDescriptionPrimitive,
  DrawerHandle as DrawerHandlePrimitive,
  Drawer as DrawerPrimitive,
  type DrawerSide,
  DrawerTitle as DrawerTitlePrimitive,
  DrawerTrigger as DrawerTriggerPrimitive,
} from "@ui-sdk/react/drawer";
import { motion } from "motion/react";
import * as React from "react";
import { cn, mergeClassName } from "../lib/cn";
import { econEase, econGentleSpring } from "../lib/motion";

const DrawerSideContext = React.createContext<DrawerSide>("right");

export function Drawer({
  side = "right",
  ...props
}: React.ComponentProps<typeof DrawerPrimitive>): React.ReactElement {
  return (
    <DrawerSideContext.Provider value={side}>
      <DrawerPrimitive side={side} {...props} />
    </DrawerSideContext.Provider>
  );
}

export const DrawerTrigger: typeof DrawerTriggerPrimitive =
  DrawerTriggerPrimitive;
export const DrawerClose: typeof DrawerClosePrimitive = DrawerClosePrimitive;
export const DrawerHandle: typeof DrawerHandlePrimitive = DrawerHandlePrimitive;

export function DrawerBackdrop({
  className,
  render,
  ...props
}: React.ComponentProps<typeof DrawerBackdropPrimitive>): React.ReactElement {
  return (
    <DrawerBackdropPrimitive
      className={mergeClassName("econ-backdrop", className)}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: econEase }}
          />
        )
      }
      {...props}
    />
  );
}

const SLIDE_OFFSET: Record<DrawerSide, { x?: number; y?: number }> = {
  bottom: { y: 64 },
  end: { x: 64 },
  left: { x: -64 },
  right: { x: 64 },
  start: { x: -64 },
  top: { y: -64 },
};

export function DrawerContent({
  className,
  children,
  render,
  ...props
}: Omit<React.ComponentProps<typeof DrawerContentPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  const side = React.useContext(DrawerSideContext);
  const offset = SLIDE_OFFSET[side] ?? SLIDE_OFFSET.right;

  return (
    <>
      <DrawerBackdrop />
      <DrawerContentPrimitive
        className={mergeClassName("econ-drawer-content", className)}
        render={
          render ?? (
            <motion.div
              animate={{ opacity: 1, x: 0, y: 0 }}
              initial={{ opacity: 0, ...offset }}
              transition={econGentleSpring}
            />
          )
        }
        {...props}
      >
        {children}
      </DrawerContentPrimitive>
    </>
  );
}

export function DrawerHeader({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return <div className={cn("econ-dialog__header", className)} {...props} />;
}

export function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof DrawerTitlePrimitive>): React.ReactElement {
  return (
    <DrawerTitlePrimitive
      className={mergeClassName("econ-dialog__title", className)}
      {...props}
    />
  );
}

export function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<
  typeof DrawerDescriptionPrimitive
>): React.ReactElement {
  return (
    <DrawerDescriptionPrimitive
      className={mergeClassName("econ-dialog__description", className)}
      {...props}
    />
  );
}

export function DrawerFooter({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return <div className={cn("econ-dialog__footer", className)} {...props} />;
}

/* SideSheet aliases (équivalent Sheet de @coss/ui sans collision avec Sheet de figure.tsx) */
export const SideSheet: typeof Drawer = Drawer;
export const SideSheetTrigger: typeof DrawerTrigger = DrawerTrigger;
export const SideSheetClose: typeof DrawerClose = DrawerClose;
export const SideSheetContent: typeof DrawerContent = DrawerContent;
export const SideSheetPopup: typeof DrawerContent = DrawerContent;
export const SideSheetHeader: typeof DrawerHeader = DrawerHeader;
export const SideSheetTitle: typeof DrawerTitle = DrawerTitle;
export const SideSheetDescription: typeof DrawerDescription = DrawerDescription;
export const SideSheetFooter: typeof DrawerFooter = DrawerFooter;
