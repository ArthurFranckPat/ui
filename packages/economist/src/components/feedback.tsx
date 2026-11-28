"use client";

import {
  MeterIndicator as MeterIndicatorPrimitive,
  MeterLabel as MeterLabelPrimitive,
  Meter as MeterPrimitive,
  MeterTrack as MeterTrackPrimitive,
  MeterValue as MeterValuePrimitive,
} from "@ui-sdk/react/meter";
import { OverlayHost } from "@ui-sdk/react/overlays";
import {
  PaginationEllipsis as PaginationEllipsisPrimitive,
  PaginationItem as PaginationItemPrimitive,
  PaginationLink as PaginationLinkPrimitive,
  PaginationList as PaginationListPrimitive,
  PaginationNext as PaginationNextPrimitive,
  PaginationPrevious as PaginationPreviousPrimitive,
  Pagination as PaginationPrimitive,
  paginationRange,
} from "@ui-sdk/react/pagination";
import {
  ProgressIndicator as ProgressIndicatorPrimitive,
  ProgressLabel as ProgressLabelPrimitive,
  Progress as ProgressPrimitive,
  ProgressTrack as ProgressTrackPrimitive,
  ProgressValue as ProgressValuePrimitive,
} from "@ui-sdk/react/progress";
import { Separator as SeparatorPrimitive } from "@ui-sdk/react/separator";
import {
  TimelineConnector as TimelineConnectorPrimitive,
  TimelineDescription as TimelineDescriptionPrimitive,
  TimelineItem as TimelineItemPrimitive,
  TimelineMarker as TimelineMarkerPrimitive,
  Timeline as TimelinePrimitive,
  TimelineTime as TimelineTimePrimitive,
  TimelineTitle as TimelineTitlePrimitive,
} from "@ui-sdk/react/timeline";
import {
  ToastAction as ToastActionPrimitive,
  ToastClose as ToastClosePrimitive,
  ToastDescription as ToastDescriptionPrimitive,
  Toast as ToastPrimitive,
  ToastRegion as ToastRegionPrimitive,
  ToastTitle as ToastTitlePrimitive,
  type ToastType,
  toast,
} from "@ui-sdk/react/toast";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econEase, econGentleSpring, econSpring } from "../lib/motion";

/* ---------- Separator ---------- */

export function Separator({
  variant = "hairline",
  className,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive> & {
  variant?: "hairline" | "ink" | "brand" | "double";
}): React.ReactElement {
  return (
    <SeparatorPrimitive
      className={mergeClassName("econ-separator", className)}
      data-variant={variant}
      {...props}
    />
  );
}

/* ---------- Progress ---------- */

export function Progress({
  label,
  showValue = true,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof ProgressPrimitive>, "children"> & {
  label?: React.ReactNode;
  showValue?: boolean;
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <ProgressPrimitive
      className={mergeClassName("econ-progress", className)}
      {...props}
    >
      {children ?? (
        <>
          {label || showValue ? (
            <div className="econ-progress__head">
              {label ? (
                <ProgressLabelPrimitive>{label}</ProgressLabelPrimitive>
              ) : (
                <span />
              )}
              {showValue ? (
                <ProgressValuePrimitive className="econ-progress__value" />
              ) : null}
            </div>
          ) : null}
          <ProgressTrackPrimitive className="econ-progress__track">
            <ProgressIndicatorPrimitive
              className="econ-progress__indicator"
              render={
                <motion.div
                  animate={{ scaleX: 1 }}
                  initial={{ scaleX: 0 }}
                  style={{ transformOrigin: "left" }}
                  transition={econGentleSpring}
                />
              }
            />
          </ProgressTrackPrimitive>
        </>
      )}
    </ProgressPrimitive>
  );
}

/* ---------- Meter ---------- */

export function Meter({
  label,
  tone = "blue",
  showValue = true,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof MeterPrimitive>, "children"> & {
  label?: React.ReactNode;
  tone?: "blue" | "optimum" | "warning" | "danger";
  showValue?: boolean;
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <MeterPrimitive
      className={mergeClassName("econ-meter", className)}
      {...props}
    >
      {children ?? (
        <>
          {label || showValue ? (
            <div className="econ-meter__head">
              {label ? (
                <MeterLabelPrimitive>{label}</MeterLabelPrimitive>
              ) : (
                <span />
              )}
              {showValue ? (
                <MeterValuePrimitive className="econ-meter__value" />
              ) : null}
            </div>
          ) : null}
          <MeterTrackPrimitive className="econ-meter__track">
            <MeterIndicatorPrimitive
              className="econ-meter__indicator"
              data-tone={tone}
              render={
                <motion.div
                  animate={{ scaleX: 1 }}
                  initial={{ scaleX: 0 }}
                  style={{ transformOrigin: "left" }}
                  transition={econGentleSpring}
                />
              }
            />
          </MeterTrackPrimitive>
        </>
      )}
    </MeterPrimitive>
  );
}

/* ---------- Pagination ---------- */

export const Pagination: typeof PaginationPrimitive = PaginationPrimitive;
export const PaginationItem: typeof PaginationItemPrimitive =
  PaginationItemPrimitive;
export { paginationRange };

export function PaginationList({
  className,
  ...props
}: React.ComponentProps<typeof PaginationListPrimitive>): React.ReactElement {
  return (
    <PaginationListPrimitive
      className={mergeClassName("econ-pagination__list", className)}
      {...props}
    />
  );
}

export function PaginationLink({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLinkPrimitive>): React.ReactElement {
  return (
    <PaginationLinkPrimitive
      className={mergeClassName("econ-pagination__btn", className)}
      render={
        <motion.button transition={econSpring} whileTap={{ scale: 0.94 }} />
      }
      {...props}
    />
  );
}

export function PaginationPrevious({
  className,
  children = "← Préc.",
  ...props
}: Omit<
  React.ComponentProps<typeof PaginationPreviousPrimitive>,
  "children"
> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <PaginationPreviousPrimitive
      className={mergeClassName("econ-pagination__btn", className)}
      render={
        <motion.button transition={econSpring} whileTap={{ scale: 0.95 }} />
      }
      {...props}
    >
      {children}
    </PaginationPreviousPrimitive>
  );
}

export function PaginationNext({
  className,
  children = "Suiv. →",
  ...props
}: Omit<React.ComponentProps<typeof PaginationNextPrimitive>, "children"> & {
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <PaginationNextPrimitive
      className={mergeClassName("econ-pagination__btn", className)}
      render={
        <motion.button transition={econSpring} whileTap={{ scale: 0.95 }} />
      }
      {...props}
    >
      {children}
    </PaginationNextPrimitive>
  );
}

export function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<
  typeof PaginationEllipsisPrimitive
>): React.ReactElement {
  return (
    <PaginationEllipsisPrimitive
      className={mergeClassName("econ-pagination__ellipsis", className)}
      {...props}
    >
      …
    </PaginationEllipsisPrimitive>
  );
}

/* ---------- Timeline ---------- */

export function Timeline({
  className,
  ...props
}: React.ComponentProps<typeof TimelinePrimitive>): React.ReactElement {
  return (
    <TimelinePrimitive
      className={mergeClassName("econ-timeline", className)}
      {...props}
    />
  );
}

export function TimelineItem({
  className,
  ...props
}: React.ComponentProps<typeof TimelineItemPrimitive>): React.ReactElement {
  return (
    <TimelineItemPrimitive
      className={mergeClassName("econ-timeline__item", className)}
      render={
        <motion.li
          animate={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -8 }}
          transition={{ duration: 0.28, ease: econEase }}
        />
      }
      {...props}
    />
  );
}

export function TimelineMarker({
  className,
  ...props
}: React.ComponentProps<typeof TimelineMarkerPrimitive>): React.ReactElement {
  return (
    <TimelineMarkerPrimitive
      className={mergeClassName("econ-timeline__marker", className)}
      render={
        <motion.span
          animate={{ scale: 1 }}
          initial={{ scale: 0.4 }}
          transition={econSpring}
        />
      }
      {...props}
    />
  );
}

export function TimelineConnector({
  className,
  ...props
}: React.ComponentProps<
  typeof TimelineConnectorPrimitive
>): React.ReactElement {
  return (
    <TimelineConnectorPrimitive
      className={mergeClassName("econ-timeline__connector", className)}
      {...props}
    />
  );
}

export function TimelineTitle({
  className,
  ...props
}: React.ComponentProps<typeof TimelineTitlePrimitive>): React.ReactElement {
  return (
    <TimelineTitlePrimitive
      className={mergeClassName("econ-timeline__title", className)}
      {...props}
    />
  );
}

export function TimelineTime({
  className,
  ...props
}: React.ComponentProps<typeof TimelineTimePrimitive>): React.ReactElement {
  return (
    <TimelineTimePrimitive
      className={mergeClassName("econ-timeline__time", className)}
      {...props}
    />
  );
}

export function TimelineDescription({
  className,
  ...props
}: React.ComponentProps<
  typeof TimelineDescriptionPrimitive
>): React.ReactElement {
  return (
    <TimelineDescriptionPrimitive
      className={mergeClassName("econ-timeline__description", className)}
      {...props}
    />
  );
}

/* ---------- Toast, Toaster & OverlayHost ---------- */

export { OverlayHost, toast };

function ToastStatusIcon({ type }: { type?: ToastType }): React.ReactElement {
  if (type === "success") {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        height="16"
        stroke="currentColor"
        strokeWidth="2.2"
        viewBox="0 0 24 24"
        width="16"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="m8.5 12.5 2.4 2.4 4.8-5.4" />
      </svg>
    );
  }
  if (type === "error") {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        height="16"
        stroke="currentColor"
        strokeWidth="2.2"
        viewBox="0 0 24 24"
        width="16"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="m15 9-6 6M9 9l6 6" />
      </svg>
    );
  }
  if (type === "warning") {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        height="16"
        stroke="currentColor"
        strokeWidth="2.2"
        viewBox="0 0 24 24"
        width="16"
      >
        <path d="M12 3 2.5 19.5h19L12 3Z" />
        <path d="M12 9.5v4.5M12 17h.01" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      stroke="currentColor"
      strokeWidth="2.2"
      viewBox="0 0 24 24"
      width="16"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}

export function ToastRegion({
  className,
  ...props
}: React.ComponentProps<typeof ToastRegionPrimitive>): React.ReactElement {
  return (
    <ToastRegionPrimitive
      className={mergeClassName("econ-toast-region", className)}
      {...props}
    />
  );
}

/**
 * Région de notifications éditoriales prête à l’emploi :
 * connectée au `toast()` global de `@ui-sdk/react/toast`, avec icône de statut,
 * filet gauche coloré 4 px, bouton de fermeture et entrée/empilement animés
 * par `motion/react`.
 */
export function Toaster({
  side = "bottom",
  align = "end",
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ToastRegionPrimitive>,
  "children"
>): React.ReactElement {
  return (
    <ToastRegionPrimitive
      align={align}
      aria-label="Notifications"
      className={mergeClassName("econ-toast-region", className)}
      side={side}
      {...props}
    >
      {(item) => (
        <ToastPrimitive
          className="econ-toast"
          render={
            <motion.li
              animate={{ opacity: 1, scale: 1, x: 0 }}
              initial={{ opacity: 0, scale: 0.97, x: 28 }}
              layout="position"
              transition={econGentleSpring}
            />
          }
        >
          <span className="econ-toast__icon">
            <ToastStatusIcon type={item.type} />
          </span>
          <div className="econ-toast__content">
            <ToastTitlePrimitive className="econ-toast__title" />
            <ToastDescriptionPrimitive className="econ-toast__description" />
            {item.action ? (
              <ToastActionPrimitive className="econ-toast__action" />
            ) : null}
          </div>
          <ToastClosePrimitive
            aria-label="Fermer la notification"
            className="econ-toast__close"
          >
            <svg
              aria-hidden="true"
              fill="none"
              height="14"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="14"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </ToastClosePrimitive>
        </ToastPrimitive>
      )}
    </ToastRegionPrimitive>
  );
}
