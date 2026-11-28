"use client";

import { motion } from "motion/react";
import type React from "react";
import { cn } from "../lib/cn";
import { econEase } from "../lib/motion";
import { Tooltip, TooltipContent, TooltipTrigger } from "./overlays";

/** Rangée d'indicateurs clés à filet supérieur noir ou d'accent. */
export function KpiRow({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return <div className={cn("econ-kpis", className)} {...props} />;
}

export type KpiProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode;
  value: React.ReactNode;
  delta?: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  note?: React.ReactNode;
  accent?: "ink" | "brand" | "blue" | "red";
  /** Carte d’infobulle flottante top-layer au survol (zéro décalage d’UI). */
  tooltip?: React.ReactNode;
};

export function Kpi({
  label,
  value,
  delta,
  trend = "neutral",
  note,
  accent = "ink",
  tooltip,
  className,
  ...props
}: KpiProps): React.ReactElement {
  const inner = (
    <>
      <span className="econ-kpi__label">{label}</span>
      <div className="econ-kpi__value-row">
        <span className="econ-kpi__value">{value}</span>
        {delta ? (
          <span className="econ-kpi__delta" data-trend={trend}>
            {delta}
          </span>
        ) : null}
      </div>
      {note ? <span className="econ-kpi__note">{note}</span> : null}
    </>
  );

  if (tooltip) {
    return (
      <Tooltip delay={100}>
        <TooltipTrigger
          className={cn("econ-kpi", className)}
          data-accent={accent}
          data-interactive=""
          render={
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 8 }}
              tabIndex={0}
              transition={{ duration: 0.28, ease: econEase }}
            />
          }
          {...(props as Omit<
            React.ComponentProps<typeof TooltipTrigger>,
            "children" | "className" | "render"
          >)}
        >
          {inner}
        </TooltipTrigger>
        <TooltipContent
          className="econ-kpi-tooltip"
          side="bottom"
          sideOffset={8}
        >
          <div className="econ-kpi-tooltip__header">
            <strong className="econ-kpi-tooltip__title">{label}</strong>
            <span className="econ-kpi-tooltip__value">{value}</span>
          </div>
          <div className="econ-kpi-tooltip__body">{tooltip}</div>
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={cn("econ-kpi", className)}
      data-accent={accent}
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.28, ease: econEase }}
      {...(props as React.ComponentProps<typeof motion.div>)}
    >
      {inner}
    </motion.div>
  );
}
