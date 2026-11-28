"use client";

import {
  CommandEmpty as CommandEmptyPrimitive,
  CommandGroupLabel as CommandGroupLabelPrimitive,
  CommandGroup as CommandGroupPrimitive,
  CommandInput as CommandInputPrimitive,
  CommandItemIcon as CommandItemIconPrimitive,
  CommandItem as CommandItemPrimitive,
  CommandItemText as CommandItemTextPrimitive,
  CommandList as CommandListPrimitive,
  CommandPage as CommandPagePrimitive,
  Command as CommandPrimitive,
  CommandSeparator as CommandSeparatorPrimitive,
  CommandShortcut as CommandShortcutPrimitive,
  CommandStatus as CommandStatusPrimitive,
} from "@ui-sdk/react/command";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { Dialog, DialogContent, DialogTitle } from "./dialog";

export function Command({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>): React.ReactElement {
  return (
    <CommandPrimitive
      className={mergeClassName("econ-command", className)}
      {...props}
    />
  );
}

export function CommandInput({
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: React.ComponentProps<typeof CommandInputPrimitive>): React.ReactElement {
  return (
    <div className="econ-command__input-wrap">
      <svg
        aria-hidden="true"
        className="econ-command__search-icon"
        fill="none"
        height="14"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 16 16"
        width="14"
      >
        <circle cx="7" cy="7" r="4.8" />
        <path d="M10.8 10.8L14 14" />
      </svg>
      <CommandInputPrimitive
        aria-label={
          ariaLabel ?? (ariaLabelledBy ? undefined : "Rechercher une commande")
        }
        aria-labelledby={ariaLabelledBy}
        className={mergeClassName("econ-command__input", className)}
        {...props}
      />
    </div>
  );
}

export function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandListPrimitive>): React.ReactElement {
  return (
    <CommandListPrimitive
      className={mergeClassName("econ-command__list", className)}
      {...props}
    />
  );
}

export function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandEmptyPrimitive>): React.ReactElement {
  return (
    <CommandEmptyPrimitive
      className={mergeClassName("econ-command__empty", className)}
      {...props}
    />
  );
}

export const CommandGroup: typeof CommandGroupPrimitive = CommandGroupPrimitive;
export const CommandPage: typeof CommandPagePrimitive = CommandPagePrimitive;
export const CommandItemText: typeof CommandItemTextPrimitive =
  CommandItemTextPrimitive;

export function CommandGroupLabel({
  className,
  ...props
}: React.ComponentProps<
  typeof CommandGroupLabelPrimitive
>): React.ReactElement {
  return (
    <CommandGroupLabelPrimitive
      className={mergeClassName("econ-menu-label", className)}
      {...props}
    />
  );
}

export function CommandItem({
  className,
  ...props
}: React.ComponentProps<typeof CommandItemPrimitive>): React.ReactElement {
  return (
    <CommandItemPrimitive
      className={mergeClassName("econ-menu-item econ-command__item", className)}
      {...props}
    />
  );
}

export function CommandItemIcon({
  className,
  ...props
}: React.ComponentProps<typeof CommandItemIconPrimitive>): React.ReactElement {
  return (
    <CommandItemIconPrimitive
      className={mergeClassName("econ-command__item-icon", className)}
      {...props}
    />
  );
}

export function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandSeparatorPrimitive>): React.ReactElement {
  return (
    <CommandSeparatorPrimitive
      className={mergeClassName("econ-menu-separator", className)}
      {...props}
    />
  );
}

export function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<typeof CommandShortcutPrimitive>): React.ReactElement {
  return (
    <CommandShortcutPrimitive
      className={mergeClassName("econ-menu-shortcut", className)}
      {...props}
    />
  );
}

export function CommandStatus({
  className,
  ...props
}: React.ComponentProps<typeof CommandStatusPrimitive>): React.ReactElement {
  return (
    <CommandStatusPrimitive
      className={mergeClassName("econ-command__status", className)}
      {...props}
    />
  );
}

export type CommandDialogProps = React.ComponentProps<typeof Dialog> & {
  title?: string;
  children?: React.ReactNode;
};

export function CommandDialog({
  title = "Palette de commandes",
  children,
  ...props
}: CommandDialogProps): React.ReactElement {
  return (
    <Dialog {...props}>
      <DialogContent className="econ-command-dialog">
        <DialogTitle className="econ-sr-only">{title}</DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  );
}
