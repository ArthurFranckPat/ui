"use client";

import { motion } from "motion/react";
import type React from "react";
import { cn } from "../lib/cn";
import { econEase } from "../lib/motion";

export type ChartTooltipItem = {
  label: string;
  value: string;
  color?: string;
  highlight?: boolean;
};

export type ChartTooltipProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  items: ChartTooltipItem[];
  footer?: React.ReactNode;
  /** Coordonnée horizontale du point survolé en % du conteneur (0..100). */
  xPercent?: number;
  /** Coordonnée verticale du point survolé en % du conteneur (0..100). */
  yPercent?: number;
  className?: string;
};

/**
 * Carte d’infobulle flottante unifiée pour tous les graphiques The Economist.
 * Positionnée en absolu (`pointer-events: none`) : zéro décalage de mise en page.
 */
export function ChartTooltip({
  title,
  subtitle,
  items,
  footer,
  xPercent = 50,
  yPercent = 18,
  className,
}: ChartTooltipProps): React.ReactElement {
  const alignLeft = xPercent > 55;
  const clampedX = Math.max(4, Math.min(96, xPercent));
  const clampedY = Math.max(4, Math.min(82, yPercent));

  return (
    <motion.div
      animate={{ opacity: 1, scale: 1 }}
      aria-live="polite"
      className={cn("econ-chart-tooltip", className)}
      data-align={alignLeft ? "left" : "right"}
      data-slot="chart-tooltip"
      initial={{ opacity: 0, scale: 0.96 }}
      style={{
        left: `${clampedX.toFixed(1)}%`,
        top: `${clampedY.toFixed(1)}%`,
      }}
      transition={{ duration: 0.14, ease: econEase }}
    >
      <div className="econ-chart-tooltip__header">
        <strong className="econ-chart-tooltip__title">{title}</strong>
        {subtitle ? (
          <span className="econ-chart-tooltip__subtitle">{subtitle}</span>
        ) : null}
      </div>
      <ul className="econ-chart-tooltip__list">
        {items.map((item) => (
          <li
            className="econ-chart-tooltip__row"
            data-highlight={item.highlight ? "" : undefined}
            key={`${item.label}-${item.value}`}
          >
            <span className="econ-chart-tooltip__label">
              {item.color ? (
                <span
                  aria-hidden="true"
                  className="econ-chart-tooltip__swatch"
                  style={{ background: item.color }}
                />
              ) : null}
              <span>{item.label}</span>
            </span>
            <strong className="econ-chart-tooltip__value">{item.value}</strong>
          </li>
        ))}
      </ul>
      {footer ? (
        <div className="econ-chart-tooltip__footer">{footer}</div>
      ) : null}
    </motion.div>
  );
}
