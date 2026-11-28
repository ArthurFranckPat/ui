"use client";

import { motion } from "motion/react";
import type React from "react";
import { useState } from "react";
import { cn } from "../lib/cn";
import { formatNumber, formatPercent } from "../lib/format";
import { econChartTransition } from "../lib/motion";
import { contrastingInk, seriesColor } from "../lib/palette";
import type { TableModel, TableRow } from "../lib/table";
import { cssVars, percent } from "./chart-parts";
import { ChartTooltip } from "./chart-tooltip";
import { DataTable } from "./data-table";

export type StackSegment = { key: string; label: string; color?: string };

export type StackDatum = { label: string; values: Record<string, number> };

export type StackedBarsProps = {
  data: StackDatum[];
  segments: StackSegment[];
  mode?: "percent" | "absolute";
  showValues?: boolean;
  labelWidth?: number;
  height?: number;
  caption?: string;
  table?: TableModel;
  className?: string;
};

/**
 * Barres empilées 100 % ou absolues animées par `motion/react`, contraste WCAG
 * automatique, carte d’infobulle flottante au survol et zéro débordement.
 */
export function StackedBars({
  data,
  segments,
  mode = "percent",
  showValues = true,
  labelWidth = 140,
  height = 26,
  caption,
  table,
  className,
}: StackedBarsProps): React.ReactElement {
  const [hovered, setHovered] = useState<{
    rowIndex: number;
    segmentKey: string;
    xPercent: number;
  } | null>(null);

  const totals = data.map((datum) =>
    segments.reduce(
      (sum, segment) => sum + Math.max(0, datum.values[segment.key] ?? 0),
      0,
    ),
  );
  const domainMax = Math.max(1, ...totals);

  const tableModel: TableModel =
    table ??
    ({
      caption,
      columns: [
        { key: "label", label: "" },
        ...segments.map((segment) => ({
          align: "right" as const,
          key: segment.key,
          label: segment.label,
        })),
        { align: "right", key: "total", label: "Total" },
      ],
      rows: data.map((datum, rowIdx) => {
        const total = totals[rowIdx] || 1;
        const row: TableRow = { label: datum.label };
        for (const segment of segments) {
          const v = Math.max(0, datum.values[segment.key] ?? 0);
          row[segment.key] =
            mode === "percent"
              ? formatPercent((v / total) * 100, {
                  decimals: 1,
                  hideZero: true,
                })
              : formatPercent(v, { decimals: 1 });
        }
        row.total =
          mode === "percent"
            ? formatPercent(100, { decimals: 0 })
            : formatPercent(total, { decimals: 1 });
        return row;
      }),
    } satisfies TableModel);

  const hoveredDatum = hovered ? data[hovered.rowIndex] : undefined;
  const hoveredTotal = hovered ? (totals[hovered.rowIndex] ?? 0) : 0;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (data.length === 0 || segments.length === 0) return;
    const firstKey = segments[0]?.key ?? "";
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setHovered((prev) => {
        const nextRow = prev ? (prev.rowIndex + 1) % data.length : 0;
        return { rowIndex: nextRow, segmentKey: firstKey, xPercent: 45 };
      });
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setHovered((prev) => {
        const nextRow = prev
          ? (prev.rowIndex - 1 + data.length) % data.length
          : data.length - 1;
        return { rowIndex: nextRow, segmentKey: firstKey, xPercent: 45 };
      });
    } else if (event.key === "Escape") {
      setHovered(null);
    }
  };

  return (
    <div
      aria-label={
        caption ?? "Barres empilées — utilisez les flèches pour explorer"
      }
      className={cn("econ-svg-wrap", className)}
      onBlur={() => setHovered(null)}
      onKeyDown={handleKeyDown}
      onMouseLeave={() => setHovered(null)}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard navigation across stacked rows
      tabIndex={0}
    >
      <div
        aria-hidden="true"
        className="econ-stacked"
        style={cssVars({
          "--econ-stacked-height": `${height}px`,
          "--econ-stacked-label": `${labelWidth}px`,
        })}
      >
        {data.map((datum, rowIndex) => {
          const total = totals[rowIndex] ?? 0;
          const denominator = mode === "percent" ? total || 1 : domainMax;
          const active = segments
            .map((segment, segmentIndex) => ({
              color: segment.color ?? seriesColor(segmentIndex),
              segment,
              share: Math.max(0, datum.values[segment.key] ?? 0) / denominator,
            }))
            .filter((item) => item.share > 0);

          let consumed = 0;

          return (
            <div className="econ-stacked__row" key={datum.label}>
              <span className="econ-stacked__label">{datum.label}</span>
              <div className="econ-stacked__track">
                {active.map(({ segment, color, share }, idx) => {
                  const isLast = idx === active.length - 1;
                  const widthFraction =
                    mode === "percent" && isLast
                      ? Math.max(0, 1 - consumed)
                      : share;
                  const segCenter = consumed + widthFraction / 2;
                  consumed += widthFraction;
                  const widthCss = percent(widthFraction);
                  const isHovered =
                    hovered?.rowIndex === rowIndex &&
                    hovered.segmentKey === segment.key;

                  return (
                    <motion.div
                      animate={{ width: widthCss }}
                      className="econ-stacked__segment"
                      data-hovered={isHovered ? "" : undefined}
                      initial={{ width: "0%" }}
                      key={segment.key}
                      onMouseEnter={() =>
                        setHovered({
                          rowIndex,
                          segmentKey: segment.key,
                          xPercent: 25 + segCenter * 70,
                        })
                      }
                      style={
                        {
                          "--econ-seg-bg": color,
                          "--econ-seg-fg": contrastingInk(color),
                          width: widthCss,
                        } as React.CSSProperties
                      }
                      transition={{
                        ...econChartTransition,
                        delay: rowIndex * 0.06,
                      }}
                    >
                      {showValues && share >= 0.08
                        ? formatPercent(share * 100, { decimals: 0 })
                        : null}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {hovered && hoveredDatum ? (
        <ChartTooltip
          footer={`Total : ${formatNumber(hoveredTotal, { decimals: 0 })}`}
          items={segments.map((seg, segIdx) => {
            const raw = Math.max(0, hoveredDatum.values[seg.key] ?? 0);
            const pct = hoveredTotal > 0 ? (raw / hoveredTotal) * 100 : 0;
            return {
              color: seg.color ?? seriesColor(segIdx),
              highlight: seg.key === hovered.segmentKey,
              label: seg.label,
              value: `${formatPercent(pct, { decimals: 1 })} (${formatNumber(raw, { decimals: 0 })})`,
            };
          })}
          title={hoveredDatum.label}
          xPercent={hovered.xPercent}
          yPercent={
            data.length > 1
              ? (hovered.rowIndex / Math.max(1, data.length)) * 75
              : 10
          }
        />
      ) : null}

      <DataTable model={tableModel} srOnly />
    </div>
  );
}
