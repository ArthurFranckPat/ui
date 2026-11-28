"use client";

import { motion } from "motion/react";
import type React from "react";
import { useState } from "react";
import { cn } from "../lib/cn";
import { formatNumber } from "../lib/format";
import { econChartTransition, econEase, econSpring } from "../lib/motion";
import { palette } from "../lib/palette";
import { buildScale } from "../lib/scale";
import type { TableModel, TableRow } from "../lib/table";
import { ChartTooltip } from "./chart-tooltip";
import { DataTable } from "./data-table";

export type DumbbellDatum = { label: string; from: number; to: number };

export type DumbbellProps = {
  data: DumbbellDatum[];
  min?: number;
  max?: number;
  ticks?: number;
  unit?: string;
  formatValue?: (value: number) => string;
  formatTick?: (value: number) => string;
  fromLabel?: string;
  toLabel?: string;
  labelWidth?: number;
  width?: number;
  colors?: readonly [string, string];
  caption?: string;
  table?: TableModel;
  className?: string;
};

/**
 * Graphique en haltères (dumbbell) en SVG avec tracé progressif des segments
 * et mise en place ressort des points par `motion/react`.
 */
export function Dumbbell({
  data,
  min,
  max,
  ticks = 4,
  unit,
  formatValue = (value) => formatNumber(value),
  formatTick = (value) => formatNumber(value),
  fromLabel = "Départ",
  toLabel = "Arrivée",
  labelWidth = 130,
  width = 620,
  colors = [palette.cyan, palette.blue],
  caption,
  table,
  className,
}: DumbbellProps): React.ReactElement {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const scale = buildScale(
    data.flatMap((datum) => [datum.from, datum.to]),
    { count: ticks, includeZero: true, max, min },
  );

  const valueColumnW = 104;
  const padTop = 28;
  const padBottom = 10;
  const rowHeight = 34;
  const plotLeft = labelWidth;
  const plotRight = Math.max(plotLeft + 120, width - valueColumnW);
  const plotW = plotRight - plotLeft;
  const totalHeight = padTop + data.length * rowHeight + padBottom;

  const xFor = (v: number) => plotLeft + scale.fraction(v) * plotW;

  const tableModel: TableModel =
    table ??
    ({
      caption,
      columns: [
        { key: "label", label: "" },
        { align: "right", key: "from", label: fromLabel },
        { align: "right", key: "to", label: toLabel },
        { align: "right", key: "delta", label: "Écart" },
      ],
      rows: data.map((datum) => {
        const row: TableRow = {
          delta: formatValue(datum.to - datum.from),
          from: formatValue(datum.from),
          label: datum.label,
          to: formatValue(datum.to),
        };
        return row;
      }),
    } satisfies TableModel);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (data.length === 0) return;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setHoveredRow((prev) => (prev === null ? 0 : (prev + 1) % data.length));
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setHoveredRow((prev) =>
        prev === null
          ? data.length - 1
          : (prev - 1 + data.length) % data.length,
      );
    } else if (event.key === "Escape") {
      setHoveredRow(null);
    }
  };

  return (
    <div
      aria-label={
        caption ?? "Graphique en haltères — utilisez les flèches pour explorer"
      }
      className={cn("econ-svg-wrap", className)}
      onBlur={() => setHoveredRow(null)}
      onKeyDown={handleKeyDown}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard navigation across dumbbell rows
      tabIndex={0}
    >
      <svg
        aria-hidden="true"
        className="econ-svg econ-dumbbell"
        onMouseLeave={() => setHoveredRow(null)}
        viewBox={`0 0 ${width} ${totalHeight}`}
      >
        {scale.ticks.map((tick) => {
          const x = xFor(tick);
          const isZero = tick === 0;
          return (
            <g key={tick}>
              <line
                stroke={isZero ? palette.ink : palette.grid}
                strokeWidth={isZero ? 1.3 : 0.8}
                x1={x}
                x2={x}
                y1={padTop - 4}
                y2={totalHeight - padBottom}
              />
              <text
                fill={isZero ? palette.ink : palette.text}
                fontSize="11.5"
                textAnchor="middle"
                x={x}
                y={padTop - 10}
              >
                {formatTick(tick)}
              </text>
            </g>
          );
        })}

        {unit &&
        !scale.ticks.some((tick) => formatTick(tick).includes(unit)) ? (
          <text
            fill={palette.muted}
            fontSize="11"
            fontWeight="700"
            textAnchor="end"
            x={width}
            y={padTop - 10}
          >
            {unit}
          </text>
        ) : null}

        {data.map((datum, idx) => {
          const rowTop = padTop + idx * rowHeight;
          const cy = rowTop + rowHeight / 2;
          const xFrom = xFor(datum.from);
          const xTo = xFor(datum.to);
          const isHovered = hoveredRow === idx;
          return (
            <g
              className="econ-dumbbell__row"
              key={datum.label}
              onMouseEnter={() => setHoveredRow(idx)}
            >
              <rect
                fill={isHovered ? palette.zebra : "transparent"}
                height={rowHeight}
                width={width}
                x={0}
                y={rowTop}
              />
              <text
                className="econ-dumbbell__label"
                fill={palette.ink}
                fontSize="12.5"
                fontWeight={isHovered ? "700" : "600"}
                x={0}
                y={cy + 4}
              >
                {datum.label}
              </text>
              <motion.line
                animate={{ pathLength: 1 }}
                className="econ-dumbbell__connector"
                initial={{ pathLength: 0 }}
                stroke={palette.grid}
                strokeLinecap="round"
                strokeWidth={5}
                transition={{
                  ...econChartTransition,
                  delay: idx * 0.05,
                }}
                x1={xFrom}
                x2={xTo}
                y1={cy}
                y2={cy}
              />
              <motion.circle
                animate={{ scale: 1 }}
                className="econ-dumbbell__dot"
                cx={xFrom}
                cy={cy}
                fill={colors[0]}
                initial={{ scale: 0 }}
                r={5.5}
                stroke={palette.paper}
                strokeWidth={1.5}
                transition={{ ...econSpring, delay: idx * 0.05 }}
              />
              <motion.circle
                animate={{ scale: 1 }}
                className="econ-dumbbell__dot"
                cx={xTo}
                cy={cy}
                fill={colors[1]}
                initial={{ scale: 0 }}
                r={5.5}
                stroke={palette.paper}
                strokeWidth={1.5}
                transition={{ ...econSpring, delay: 0.14 + idx * 0.05 }}
              />
              <motion.text
                animate={{ opacity: 1 }}
                className="econ-dumbbell__values"
                fill={palette.text}
                fontSize="12"
                fontWeight="600"
                initial={{ opacity: 0 }}
                textAnchor="end"
                transition={{
                  delay: 0.2 + idx * 0.05,
                  duration: 0.22,
                  ease: econEase,
                }}
                x={width}
                y={cy + 4}
              >
                {formatValue(datum.from)} → {formatValue(datum.to)}
              </motion.text>
            </g>
          );
        })}
      </svg>

      {hoveredRow !== null && data[hoveredRow] ? (
        <ChartTooltip
          footer={`Écart (${toLabel} − ${fromLabel}) : ${data[hoveredRow].to >= data[hoveredRow].from ? "+" : ""}${formatValue(data[hoveredRow].to - data[hoveredRow].from)}`}
          items={[
            {
              color: colors[0],
              label: fromLabel,
              value: formatValue(data[hoveredRow].from),
            },
            {
              color: colors[1],
              highlight: true,
              label: toLabel,
              value: formatValue(data[hoveredRow].to),
            },
          ]}
          subtitle={unit ? `Unité : ${unit}` : undefined}
          title={data[hoveredRow].label}
          xPercent={
            (xFor(Math.max(data[hoveredRow].from, data[hoveredRow].to)) /
              width) *
            100
          }
          yPercent={((padTop + hoveredRow * rowHeight) / totalHeight) * 100}
        />
      ) : null}

      <DataTable model={tableModel} srOnly />
    </div>
  );
}
