"use client";

import { motion } from "motion/react";
import type React from "react";
import { useState } from "react";
import { cn } from "../lib/cn";
import { formatPercent } from "../lib/format";
import { econChartTransition, econEase } from "../lib/motion";
import { palette, seriesColor } from "../lib/palette";
import { buildScale } from "../lib/scale";
import type { TableModel, TableRow } from "../lib/table";
import { ChartTooltip } from "./chart-tooltip";
import { DataTable } from "./data-table";

export type BarRowDatum = {
  label: string;
  value: number;
  secondary?: string;
  highlight?: boolean;
  color?: string;
};

export type BarRowsProps = {
  data: BarRowDatum[];
  max?: number;
  ticks?: number;
  unit?: string;
  formatValue?: (value: number) => string;
  formatTick?: (value: number) => string;
  labelWidth?: number;
  width?: number;
  colors?: readonly string[];
  caption?: string;
  table?: TableModel;
  className?: string;
};

/**
 * Barres horizontales de classement en SVG (axe des valeurs en haut),
 * animées de gauche à droite depuis la ligne zéro par `motion/react`.
 */
export function BarRows({
  data,
  max,
  ticks = 4,
  unit,
  formatValue = (value) => formatPercent(value, { decimals: 1 }),
  formatTick = (value) => formatPercent(value, { decimals: 0 }),
  labelWidth = 152,
  width = 620,
  colors,
  caption,
  table,
  className,
}: BarRowsProps): React.ReactElement {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const scale = buildScale(
    data.map((d) => d.value),
    { count: ticks, includeZero: true, max, min: 0 },
  );

  const hasSecondary = data.some((d) => Boolean(d.secondary));
  const valueColumnW = hasSecondary ? 154 : 68;
  const padTop = 28;
  const padBottom = 10;
  const rowHeight = 32;
  const barHeight = 20;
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
        { align: "right", key: "value", label: "Valeur" },
        ...(hasSecondary ? [{ key: "secondary", label: "Détail" }] : []),
      ],
      rows: data.map((datum) => {
        const row: TableRow = {
          label: datum.label,
          value: formatValue(datum.value),
        };
        if (datum.secondary) {
          row.secondary = datum.secondary;
        }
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
        caption ?? "Barres horizontales — utilisez les flèches pour explorer"
      }
      className={cn("econ-svg-wrap", className)}
      onBlur={() => setHoveredRow(null)}
      onKeyDown={handleKeyDown}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard navigation across bar rows
      tabIndex={0}
    >
      <svg
        aria-hidden="true"
        className="econ-svg"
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
            textAnchor="start"
            x={plotRight + 10}
            y={padTop - 10}
          >
            {unit}
          </text>
        ) : null}

        {data.map((datum, idx) => {
          const rowTop = padTop + idx * rowHeight;
          const barY = rowTop + (rowHeight - barHeight) / 2;
          const midY = rowTop + rowHeight / 2;
          const barW = Math.max(2, xFor(datum.value) - plotLeft);
          const fill =
            datum.color ??
            (datum.highlight ? palette.cyan : seriesColor(0, colors));
          const isHovered = hoveredRow === idx;
          const bold = Boolean(datum.highlight) || isHovered;

          return (
            <g
              className="econ-barrows__row"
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
                className="econ-barrows__label"
                fill={bold ? palette.ink : palette.text}
                fontSize="12.5"
                fontWeight={bold ? "700" : "400"}
                x={0}
                y={midY + 4}
              >
                {datum.label}
              </text>
              <motion.rect
                animate={{ width: barW }}
                className="econ-barrows__bar"
                data-value={datum.value}
                fill={fill}
                height={barHeight}
                initial={{ width: 0 }}
                rx={1.5}
                transition={{
                  ...econChartTransition,
                  delay: idx * 0.035,
                }}
                x={plotLeft}
                y={barY}
              />
              <motion.text
                animate={{ opacity: 1 }}
                className="econ-barrows__value"
                fill={palette.ink}
                fontSize="12"
                fontWeight="700"
                initial={{ opacity: 0 }}
                transition={{
                  delay: 0.18 + idx * 0.035,
                  duration: 0.24,
                  ease: econEase,
                }}
                x={plotRight + 10}
                y={midY + 4}
              >
                {formatValue(datum.value)}
                {datum.secondary ? (
                  <tspan fill={palette.muted} fontSize="11.5" fontWeight="400">
                    {"  "}
                    {datum.secondary}
                  </tspan>
                ) : null}
              </motion.text>
            </g>
          );
        })}

        <line
          stroke={palette.ink}
          strokeWidth={1.3}
          x1={plotLeft}
          x2={plotLeft}
          y1={padTop - 4}
          y2={totalHeight - padBottom}
        />
      </svg>

      {hoveredRow !== null && data[hoveredRow] ? (
        <ChartTooltip
          footer={data[hoveredRow].secondary}
          items={[
            {
              color:
                data[hoveredRow].color ??
                (data[hoveredRow].highlight
                  ? palette.cyan
                  : seriesColor(0, colors)),
              highlight: true,
              label: unit ? `Mesure (${unit})` : "Valeur",
              value: formatValue(data[hoveredRow].value),
            },
          ]}
          subtitle={`Rang #${hoveredRow + 1} sur ${data.length}`}
          title={data[hoveredRow].label}
          xPercent={(xFor(data[hoveredRow].value) / width) * 100}
          yPercent={((padTop + hoveredRow * rowHeight) / totalHeight) * 100}
        />
      ) : null}

      <DataTable model={tableModel} srOnly />
    </div>
  );
}
