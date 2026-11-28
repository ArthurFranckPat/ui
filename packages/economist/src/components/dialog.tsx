"use client";

import {
  AlertDialogBackdrop as AlertDialogBackdropPrimitive,
  AlertDialogClose as AlertDialogClosePrimitive,
  AlertDialogContent as AlertDialogContentPrimitive,
  AlertDialogDescription as AlertDialogDescriptionPrimitive,
  AlertDialog as AlertDialogPrimitive,
  AlertDialogTitle as AlertDialogTitlePrimitive,
  AlertDialogTrigger as AlertDialogTriggerPrimitive,
} from "@ui-sdk/react/alert-dialog";
import {
  DialogBackdrop as DialogBackdropPrimitive,
  DialogClose as DialogClosePrimitive,
  DialogContent as DialogContentPrimitive,
  DialogDescription as DialogDescriptionPrimitive,
  Dialog as DialogPrimitive,
  DialogTitle as DialogTitlePrimitive,
  DialogTrigger as DialogTriggerPrimitive,
} from "@ui-sdk/react/dialog";
import { motion } from "motion/react";
import type React from "react";
import { cn, mergeClassName } from "../lib/cn";
import { econEase, econGentleSpring } from "../lib/motion";

export const Dialog: typeof DialogPrimitive = DialogPrimitive;
export const DialogTrigger: typeof DialogTriggerPrimitive =
  DialogTriggerPrimitive;
export const DialogClose: typeof DialogClosePrimitive = DialogClosePrimitive;

export function DialogBackdrop({
  className,
  render,
  ...props
}: React.ComponentProps<typeof DialogBackdropPrimitive>): React.ReactElement {
  return (
    <DialogBackdropPrimitive
      className={mergeClassName("econ-backdrop", className)}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: econEase }}
          />
        )
      }
      {...props}
    />
  );
}

export function DialogContent({
  className,
  children,
  render,
  ...props
}: Omit<React.ComponentProps<typeof DialogContentPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <>
      <DialogBackdrop />
      <DialogContentPrimitive
        className={mergeClassName("econ-dialog-content", className)}
        render={
          render ?? (
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={econGentleSpring}
            />
          )
        }
        {...props}
      >
        {children}
      </DialogContentPrimitive>
    </>
  );
}

export function DialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return <div className={cn("econ-dialog__header", className)} {...props} />;
}

export function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogTitlePrimitive>): React.ReactElement {
  return (
    <DialogTitlePrimitive
      className={mergeClassName("econ-dialog__title", className)}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: React.ComponentProps<
  typeof DialogDescriptionPrimitive
>): React.ReactElement {
  return (
    <DialogDescriptionPrimitive
      className={mergeClassName("econ-dialog__description", className)}
      {...props}
    />
  );
}

export function DialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return <div className={cn("econ-dialog__footer", className)} {...props} />;
}

export const AlertDialog: typeof AlertDialogPrimitive = AlertDialogPrimitive;
export const AlertDialogTrigger: typeof AlertDialogTriggerPrimitive =
  AlertDialogTriggerPrimitive;
export const AlertDialogClose: typeof AlertDialogClosePrimitive =
  AlertDialogClosePrimitive;

export function AlertDialogBackdrop({
  className,
  render,
  ...props
}: React.ComponentProps<
  typeof AlertDialogBackdropPrimitive
>): React.ReactElement {
  return (
    <AlertDialogBackdropPrimitive
      className={mergeClassName("econ-backdrop", className)}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: econEase }}
          />
        )
      }
      {...props}
    />
  );
}

export function AlertDialogContent({
  className,
  children,
  render,
  ...props
}: Omit<
  React.ComponentProps<typeof AlertDialogContentPrimitive>,
  "children"
> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <>
      <AlertDialogBackdrop />
      <AlertDialogContentPrimitive
        className={mergeClassName("econ-dialog-content", className)}
        render={
          render ?? (
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={econGentleSpring}
            />
          )
        }
        {...props}
      >
        {children}
      </AlertDialogContentPrimitive>
    </>
  );
}

export function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogTitlePrimitive>): React.ReactElement {
  return (
    <AlertDialogTitlePrimitive
      className={mergeClassName("econ-dialog__title", className)}
      {...props}
    />
  );
}

export function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<
  typeof AlertDialogDescriptionPrimitive
>): React.ReactElement {
  return (
    <AlertDialogDescriptionPrimitive
      className={mergeClassName("econ-dialog__description", className)}
      {...props}
    />
  );
}
