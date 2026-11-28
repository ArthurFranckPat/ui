"use client";

import {
  HoverCardArrow as HoverCardArrowPrimitive,
  HoverCardContent as HoverCardContentPrimitive,
  HoverCard as HoverCardPrimitive,
  HoverCardTrigger as HoverCardTriggerPrimitive,
} from "@ui-sdk/react/hover-card";
import {
  MenuCheckboxItem as MenuCheckboxItemPrimitive,
  MenuContent as MenuContentPrimitive,
  MenuContextTrigger as MenuContextTriggerPrimitive,
  MenuGroupLabel as MenuGroupLabelPrimitive,
  MenuGroup as MenuGroupPrimitive,
  MenuItemIndicator as MenuItemIndicatorPrimitive,
  MenuItem as MenuItemPrimitive,
  Menu as MenuPrimitive,
  MenuRadioGroup as MenuRadioGroupPrimitive,
  MenuRadioItem as MenuRadioItemPrimitive,
  MenuSeparator as MenuSeparatorPrimitive,
  MenuShortcut as MenuShortcutPrimitive,
  MenuSubContent as MenuSubContentPrimitive,
  MenuSub as MenuSubPrimitive,
  MenuSubTrigger as MenuSubTriggerPrimitive,
  MenuTrigger as MenuTriggerPrimitive,
} from "@ui-sdk/react/menu";
import {
  PopoverArrow as PopoverArrowPrimitive,
  PopoverClose as PopoverClosePrimitive,
  PopoverContent as PopoverContentPrimitive,
  PopoverDescription as PopoverDescriptionPrimitive,
  Popover as PopoverPrimitive,
  PopoverTitle as PopoverTitlePrimitive,
  PopoverTrigger as PopoverTriggerPrimitive,
} from "@ui-sdk/react/popover";
import {
  TooltipArrow as TooltipArrowPrimitive,
  TooltipContent as TooltipContentPrimitive,
  Tooltip as TooltipPrimitive,
  TooltipShortcut as TooltipShortcutPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive,
} from "@ui-sdk/react/tooltip";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econEase } from "../lib/motion";

/* ---------- Popover ---------- */

export const Popover: typeof PopoverPrimitive = PopoverPrimitive;
export const PopoverTrigger: typeof PopoverTriggerPrimitive =
  PopoverTriggerPrimitive;
export const PopoverClose: typeof PopoverClosePrimitive = PopoverClosePrimitive;
export const PopoverArrow: typeof PopoverArrowPrimitive = PopoverArrowPrimitive;

export function PopoverContent({
  className,
  sideOffset = 6,
  render,
  ...props
}: React.ComponentProps<typeof PopoverContentPrimitive>): React.ReactElement {
  return (
    <PopoverContentPrimitive
      className={mergeClassName(
        "econ-popup-surface econ-popover-content",
        className,
      )}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            initial={{ opacity: 0, scale: 0.98, y: -5 }}
            transition={{ duration: 0.16, ease: econEase }}
          />
        )
      }
      sideOffset={sideOffset}
      {...props}
    />
  );
}

export function PopoverTitle({
  className,
  ...props
}: React.ComponentProps<typeof PopoverTitlePrimitive>): React.ReactElement {
  return (
    <PopoverTitlePrimitive
      className={mergeClassName("econ-popover__title", className)}
      {...props}
    />
  );
}

export function PopoverDescription({
  className,
  ...props
}: React.ComponentProps<
  typeof PopoverDescriptionPrimitive
>): React.ReactElement {
  return (
    <PopoverDescriptionPrimitive
      className={mergeClassName("econ-popover__description", className)}
      {...props}
    />
  );
}

/* ---------- HoverCard / PreviewCard ---------- */

export const HoverCard: typeof HoverCardPrimitive = HoverCardPrimitive;
export const HoverCardArrow: typeof HoverCardArrowPrimitive =
  HoverCardArrowPrimitive;

export function HoverCardTrigger({
  className,
  ...props
}: React.ComponentProps<typeof HoverCardTriggerPrimitive>): React.ReactElement {
  return (
    <HoverCardTriggerPrimitive
      className={mergeClassName("econ-hover-card__trigger", className)}
      {...props}
    />
  );
}

export function HoverCardContent({
  className,
  sideOffset = 6,
  render,
  ...props
}: React.ComponentProps<typeof HoverCardContentPrimitive>): React.ReactElement {
  return (
    <HoverCardContentPrimitive
      className={mergeClassName(
        "econ-popup-surface econ-hover-card__content",
        className,
      )}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            initial={{ opacity: 0, scale: 0.98, y: -5 }}
            transition={{ duration: 0.16, ease: econEase }}
          />
        )
      }
      sideOffset={sideOffset}
      {...props}
    />
  );
}

export const PreviewCard: typeof HoverCard = HoverCard;
export const PreviewCardTrigger: typeof HoverCardTrigger = HoverCardTrigger;
export const PreviewCardPopup: typeof HoverCardContent = HoverCardContent;
export const PreviewCardContent: typeof HoverCardContent = HoverCardContent;

/* ---------- Tooltip ---------- */

export const Tooltip: typeof TooltipPrimitive = TooltipPrimitive;
export const TooltipTrigger: typeof TooltipTriggerPrimitive =
  TooltipTriggerPrimitive;
export const TooltipArrow: typeof TooltipArrowPrimitive = TooltipArrowPrimitive;
export const TooltipShortcut: typeof TooltipShortcutPrimitive =
  TooltipShortcutPrimitive;

export function TooltipContent({
  className,
  sideOffset = 6,
  render,
  ...props
}: React.ComponentProps<typeof TooltipContentPrimitive>): React.ReactElement {
  return (
    <TooltipContentPrimitive
      className={mergeClassName("econ-tooltip", className)}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.12, ease: econEase }}
          />
        )
      }
      sideOffset={sideOffset}
      {...props}
    />
  );
}

/* ---------- Menu & ContextMenu ---------- */

export const Menu: typeof MenuPrimitive = MenuPrimitive;
export const MenuTrigger: typeof MenuTriggerPrimitive = MenuTriggerPrimitive;
export const MenuContextTrigger: typeof MenuContextTriggerPrimitive =
  MenuContextTriggerPrimitive;
export const MenuGroup: typeof MenuGroupPrimitive = MenuGroupPrimitive;
export const MenuRadioGroup: typeof MenuRadioGroupPrimitive =
  MenuRadioGroupPrimitive;
export const MenuSub: typeof MenuSubPrimitive = MenuSubPrimitive;

export function MenuContent({
  className,
  sideOffset = 4,
  render,
  ...props
}: React.ComponentProps<typeof MenuContentPrimitive>): React.ReactElement {
  return (
    <MenuContentPrimitive
      className={mergeClassName("econ-popup-surface", className)}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            initial={{ opacity: 0, scale: 0.985, y: -5 }}
            transition={{ duration: 0.15, ease: econEase }}
          />
        )
      }
      sideOffset={sideOffset}
      {...props}
    />
  );
}

export function MenuSubTrigger({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof MenuSubTriggerPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <MenuSubTriggerPrimitive
      className={mergeClassName("econ-menu-item", className)}
      {...props}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="econ-menu-shortcut">
        ›
      </span>
    </MenuSubTriggerPrimitive>
  );
}

export function MenuSubContent({
  className,
  sideOffset = 4,
  render,
  ...props
}: React.ComponentProps<typeof MenuSubContentPrimitive>): React.ReactElement {
  return (
    <MenuSubContentPrimitive
      className={mergeClassName("econ-popup-surface", className)}
      render={
        render ?? (
          <motion.div
            animate={{ opacity: 1, scale: 1, x: 0 }}
            initial={{ opacity: 0, scale: 0.985, x: -4 }}
            transition={{ duration: 0.15, ease: econEase }}
          />
        )
      }
      sideOffset={sideOffset}
      {...props}
    />
  );
}

export function MenuItem({
  className,
  ...props
}: React.ComponentProps<typeof MenuItemPrimitive>): React.ReactElement {
  return (
    <MenuItemPrimitive
      className={mergeClassName("econ-menu-item", className)}
      {...props}
    />
  );
}

export function MenuCheckboxItem({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof MenuCheckboxItemPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <MenuCheckboxItemPrimitive
      className={mergeClassName("econ-menu-item", className)}
      {...props}
    >
      <span>{children}</span>
      <MenuItemIndicatorPrimitive className="econ-menu-indicator">
        ✓
      </MenuItemIndicatorPrimitive>
    </MenuCheckboxItemPrimitive>
  );
}

export function MenuRadioItem({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof MenuRadioItemPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <MenuRadioItemPrimitive
      className={mergeClassName("econ-menu-item", className)}
      {...props}
    >
      <span>{children}</span>
      <MenuItemIndicatorPrimitive className="econ-menu-indicator">
        ●
      </MenuItemIndicatorPrimitive>
    </MenuRadioItemPrimitive>
  );
}

export function MenuGroupLabel({
  className,
  ...props
}: React.ComponentProps<typeof MenuGroupLabelPrimitive>): React.ReactElement {
  return (
    <MenuGroupLabelPrimitive
      className={mergeClassName("econ-menu-label", className)}
      {...props}
    />
  );
}

export function MenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof MenuSeparatorPrimitive>): React.ReactElement {
  return (
    <MenuSeparatorPrimitive
      className={mergeClassName("econ-menu-separator", className)}
      {...props}
    />
  );
}

export function MenuShortcut({
  className,
  ...props
}: React.ComponentProps<typeof MenuShortcutPrimitive>): React.ReactElement {
  return (
    <MenuShortcutPrimitive
      className={mergeClassName("econ-menu-shortcut", className)}
      {...props}
    />
  );
}

/* ContextMenu aliases over Menu + MenuContextTrigger */
export const ContextMenu: typeof Menu = Menu;
export const ContextMenuTrigger: typeof MenuContextTrigger = MenuContextTrigger;
export const ContextMenuContent: typeof MenuContent = MenuContent;
export const ContextMenuPopup: typeof MenuContent = MenuContent;
export const ContextMenuItem: typeof MenuItem = MenuItem;
export const ContextMenuCheckboxItem: typeof MenuCheckboxItem =
  MenuCheckboxItem;
export const ContextMenuRadioGroup: typeof MenuRadioGroup = MenuRadioGroup;
export const ContextMenuRadioItem: typeof MenuRadioItem = MenuRadioItem;
export const ContextMenuGroup: typeof MenuGroup = MenuGroup;
export const ContextMenuGroupLabel: typeof MenuGroupLabel = MenuGroupLabel;
export const ContextMenuSeparator: typeof MenuSeparator = MenuSeparator;
export const ContextMenuShortcut: typeof MenuShortcut = MenuShortcut;
export const ContextMenuSub: typeof MenuSub = MenuSub;
export const ContextMenuSubTrigger: typeof MenuSubTrigger = MenuSubTrigger;
export const ContextMenuSubContent: typeof MenuSubContent = MenuSubContent;
