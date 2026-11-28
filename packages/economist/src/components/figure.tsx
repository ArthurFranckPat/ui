"use client";

import { motion } from "motion/react";
import type React from "react";
import { cn } from "../lib/cn";
import { econEase } from "../lib/motion";

/**
 * Cadre de figure conforme à l'anatomie The Economist :
 * rectangle rouge qui se trace de gauche à droite, titre gras concis,
 * sous-titre précisant grandeur et unité, corps, puis `<figcaption>`.
 */

export function Figure({
  className,
  ...props
}: React.ComponentProps<"figure">): React.ReactElement {
  return (
    <motion.figure
      animate={{ opacity: 1, y: 0 }}
      className={cn("econ-figure", className)}
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.32, ease: econEase }}
      {...(props as React.ComponentProps<typeof motion.figure>)}
    />
  );
}

export function FigureTag({
  className,
  ...props
}: React.ComponentProps<"span">): React.ReactElement {
  return (
    <motion.span
      animate={{ scaleX: 1 }}
      aria-hidden="true"
      className={cn("econ-figure__tag", className)}
      initial={{ scaleX: 0 }}
      style={{ transformOrigin: "left" }}
      transition={{ duration: 0.32, ease: econEase }}
      {...(props as React.ComponentProps<typeof motion.span>)}
    />
  );
}

export function FigureHeader({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return <div className={cn("econ-figure__header", className)} {...props} />;
}

export type FigureTitleProps = React.ComponentProps<"h3"> & {
  as?: "h2" | "h3" | "h4" | "p";
  size?: "s" | "m" | "l";
};

const TITLE_SIZES = { l: "28px", m: "22px", s: "18px" } as const;

export function FigureTitle({
  as: Component = "h3",
  size = "m",
  className,
  style,
  ...props
}: FigureTitleProps): React.ReactElement {
  return (
    <Component
      className={cn("econ-figure__title", className)}
      style={
        {
          "--econ-title-size": TITLE_SIZES[size],
          ...style,
        } as React.CSSProperties
      }
      {...props}
    />
  );
}

export function FigureSubtitle({
  className,
  ...props
}: React.ComponentProps<"p">): React.ReactElement {
  return <p className={cn("econ-figure__subtitle", className)} {...props} />;
}

export function FigureBody({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return <div className={cn("econ-figure__body", className)} {...props} />;
}

export function FigureCaption({
  className,
  ...props
}: React.ComponentProps<"figcaption">): React.ReactElement {
  return (
    <figcaption className={cn("econ-figure__caption", className)} {...props} />
  );
}

export function FigureMeta({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return <div className={cn("econ-figure__meta", className)} {...props} />;
}

export function FigureSource({
  className,
  ...props
}: React.ComponentProps<"p">): React.ReactElement {
  return <p className={cn("econ-figure__source", className)} {...props} />;
}

export function FigureFootnote({
  className,
  ...props
}: React.ComponentProps<"p">): React.ReactElement {
  return <p className={cn("econ-figure__footnote", className)} {...props} />;
}

export type LegendItem = {
  label: string;
  color: string;
  shape?: "box" | "line" | "dot";
};

export function FigureLegend({
  items,
  activeLabel,
  onHighlight,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  items: LegendItem[];
  /** Série mise en avant (les autres s’atténuent). */
  activeLabel?: string | null;
  /** Rend les éléments de légende interactifs au survol et au clic. */
  onHighlight?: (label: string | null) => void;
}): React.ReactElement {
  const interactive = Boolean(onHighlight);

  return (
    <div className={cn("econ-legend", className)} {...props}>
      {items.map((item) => {
        const isActive = activeLabel === item.label;
        const isDimmed = Boolean(activeLabel) && !isActive;

        if (interactive) {
          return (
            <button
              aria-pressed={isActive}
              className="econ-legend__item"
              data-active={isActive ? "" : undefined}
              data-dimmed={isDimmed ? "" : undefined}
              data-interactive=""
              key={item.label}
              onClick={() => onHighlight?.(isActive ? null : item.label)}
              onMouseEnter={() => onHighlight?.(item.label)}
              onMouseLeave={() => onHighlight?.(null)}
              type="button"
            >
              <span
                aria-hidden="true"
                className="econ-legend__swatch"
                data-shape={item.shape ?? "box"}
                style={{ background: item.color }}
              />
              {item.label}
            </button>
          );
        }

        return (
          <span
            className="econ-legend__item"
            data-active={isActive ? "" : undefined}
            data-dimmed={isDimmed ? "" : undefined}
            key={item.label}
          >
            <span
              aria-hidden="true"
              className="econ-legend__swatch"
              data-shape={item.shape ?? "box"}
              style={{ background: item.color }}
            />
            {item.label}
          </span>
        );
      })}
    </div>
  );
}

/** Planche éditoriale à 1 ou 2 colonnes responsives. */
export function Sheet({
  columns = 2,
  className,
  ...props
}: React.ComponentProps<"div"> & { columns?: 1 | 2 }): React.ReactElement {
  return (
    <div
      className={cn("econ-sheet", className)}
      data-columns={columns}
      {...props}
    />
  );
}
