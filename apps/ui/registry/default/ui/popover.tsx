"use client";

import {
  createPopoverController,
  PopoverClose as PopoverClosePrimitive,
  PopoverContent as PopoverContentPrimitive,
  type PopoverController,
  PopoverDescription as PopoverDescriptionPrimitive,
  type PopoverFinalFocus,
  type PopoverInitialFocus,
  Popover as PopoverPrimitive,
  type PopoverProps as PopoverPrimitiveProps,
  PopoverTitle as PopoverTitlePrimitive,
  PopoverTrigger as PopoverTriggerPrimitive,
} from "@ui-sdk/react/popover";
import * as React from "react";
import { cn } from "@/registry/default/lib/utils";

type Anchor = NonNullable<
  Exclude<
    React.ComponentProps<typeof PopoverContentPrimitive>["anchor"],
    string
  >
>;

type WithStringClassName<P> = Omit<P, "className"> & { className?: string };

type PopoverHandle<Payload = unknown> = PopoverController<Payload>;

type HoverOptions = {
  openOnHover?: boolean;
  delay?: number;
  closeDelay?: number;
};

const PopoverHoverContext: React.Context<
  ((options: HoverOptions) => void) | null
> = React.createContext<((options: HoverOptions) => void) | null>(null);

type PopoverProps<Payload> = Omit<
  PopoverPrimitiveProps,
  "children" | "controller"
> & {
  handle?: PopoverHandle<Payload>;
  children?:
    | React.ReactNode
    | ((state: { payload: Payload | undefined }) => React.ReactNode);
};

type PopoverPopupProps = WithStringClassName<
  Omit<
    React.ComponentProps<typeof PopoverContentPrimitive>,
    "children" | "container" | "initialFocus" | "finalFocus" | "anchor"
  >
> & {
  children?: React.ReactNode;
  anchor?: Anchor | string | React.RefObject<HTMLElement | null> | null;
  portalProps?: { container?: Element | DocumentFragment | null };
  initialFocus?: PopoverInitialFocus | boolean;
  finalFocus?: PopoverFinalFocus | boolean;
  tooltipStyle?: boolean;
};

function toAnchor(
  anchor: PopoverPopupProps["anchor"],
): Anchor | string | null | undefined {
  if (anchor && typeof anchor === "object" && "current" in anchor) {
    return {
      getBoundingClientRect: () =>
        anchor.current?.getBoundingClientRect() ?? new DOMRect(),
    };
  }
  return anchor;
}

function toFocusTarget<T>(
  value: T | boolean | undefined,
  enabled: T,
): T | "none" | undefined {
  if (value === true) return enabled;
  if (value === false) return "none";
  return value;
}

export function PopoverCreateHandle<
  Payload = unknown,
>(): PopoverHandle<Payload> {
  return createPopoverController<Payload>() as PopoverHandle<Payload>;
}

export function Popover<Payload = unknown>({
  handle,
  children,
  onOpenChange,
  onPayloadChange,
  openOnHover,
  delay,
  closeDelay,
  ...props
}: PopoverProps<Payload>): React.ReactElement {
  const [internalHandle] = React.useState(() =>
    handle ? null : PopoverCreateHandle<Payload>(),
  );
  const controller = (handle ?? internalHandle) as PopoverHandle<Payload>;
  const [payload, setPayload] = React.useState<Payload | undefined>(() =>
    controller.getPayload(),
  );
  const [hover, setHover] = React.useState<HoverOptions>({});

  const handleOpenChange: NonNullable<PopoverPrimitiveProps["onOpenChange"]> = (
    open,
    details,
  ) => {
    onOpenChange?.(open, details);
    if (open) queueMicrotask(() => setPayload(controller.getPayload()));
  };
  const handlePayloadChange: NonNullable<
    PopoverPrimitiveProps["onPayloadChange"]
  > = (next, details) => {
    onPayloadChange?.(next, details);
    setPayload(next as Payload | undefined);
  };

  return (
    <PopoverHoverContext.Provider value={setHover}>
      <PopoverPrimitive
        closeDelay={closeDelay ?? hover.closeDelay}
        controller={controller}
        delay={delay ?? hover.delay}
        onOpenChange={handleOpenChange}
        onPayloadChange={handlePayloadChange}
        openOnHover={openOnHover ?? hover.openOnHover}
        {...props}
      >
        {typeof children === "function" ? children({ payload }) : children}
      </PopoverPrimitive>
    </PopoverHoverContext.Provider>
  );
}

export function PopoverTrigger({
  handle,
  openOnHover,
  delay,
  closeDelay,
  className,
  ...props
}: WithStringClassName<
  Omit<React.ComponentProps<typeof PopoverTriggerPrimitive>, "controller">
> &
  HoverOptions & {
    handle?: React.ComponentProps<typeof PopoverTriggerPrimitive>["controller"];
  }): React.ReactElement {
  const setHover = React.useContext(PopoverHoverContext);

  React.useLayoutEffect(() => {
    if (openOnHover === undefined) return;
    setHover?.({ closeDelay, delay, openOnHover });
  }, [setHover, openOnHover, delay, closeDelay]);

  return (
    <PopoverTriggerPrimitive
      className={className}
      controller={handle}
      data-slot="popover-trigger"
      {...props}
    />
  );
}

export function PopoverPopup({
  children,
  className,
  side = "bottom",
  align = "center",
  sideOffset = 4,
  alignOffset = 0,
  tooltipStyle = false,
  portalProps,
  initialFocus,
  finalFocus,
  anchor,
  ...props
}: PopoverPopupProps): React.ReactElement {
  return (
    <PopoverContentPrimitive
      align={align}
      alignOffset={alignOffset}
      anchor={toAnchor(anchor)}
      className={cn(
        "flex max-h-(--available-height) max-w-(--available-width) origin-(--transform-origin) flex-col rounded-lg border bg-popover not-dark:bg-clip-padding text-popover-foreground shadow-lg/5 outline-none transition-[scale,opacity] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] has-data-[slot=calendar]:rounded-xl has-data-[slot=calendar]:before:rounded-[calc(var(--radius-xl)-1px)] data-starting-style:scale-98 data-starting-style:opacity-0 dark:before:shadow-[0_-1px_--theme(--color-white/6%)]",
        tooltipStyle &&
          "w-fit text-balance rounded-md text-xs shadow-md/5 before:rounded-[calc(var(--radius-md)-1px)]",
        className,
      )}
      container={portalProps?.container}
      finalFocus={toFocusTarget<PopoverFinalFocus>(finalFocus, "trigger")}
      initialFocus={toFocusTarget<PopoverInitialFocus>(initialFocus, "auto")}
      side={side}
      sideOffset={sideOffset}
      {...props}
    >
      <div
        className={cn(
          "relative min-h-0 flex-1 px-4 py-4 has-data-[slot=calendar]:p-2",
          tooltipStyle ? "px-2 py-1" : "overflow-y-auto",
        )}
        data-slot="popover-viewport"
      >
        {children}
      </div>
    </PopoverContentPrimitive>
  );
}

export function PopoverClose({
  className,
  ...props
}: WithStringClassName<
  React.ComponentProps<typeof PopoverClosePrimitive>
>): React.ReactElement {
  return (
    <PopoverClosePrimitive
      className={className}
      data-slot="popover-close"
      {...props}
    />
  );
}

export function PopoverTitle({
  className,
  ...props
}: WithStringClassName<
  React.ComponentProps<typeof PopoverTitlePrimitive>
>): React.ReactElement {
  return (
    <PopoverTitlePrimitive
      className={cn("font-semibold text-lg leading-none", className)}
      data-slot="popover-title"
      {...props}
    />
  );
}

export function PopoverDescription({
  className,
  ...props
}: WithStringClassName<
  React.ComponentProps<typeof PopoverDescriptionPrimitive>
>): React.ReactElement {
  return (
    <PopoverDescriptionPrimitive
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="popover-description"
      {...props}
    />
  );
}

export { PopoverPopup as PopoverContent, type PopoverHandle };
