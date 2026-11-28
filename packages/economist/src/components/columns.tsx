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

export type ColumnSeries = { label: string; color?: string };

export type ColumnDatum = {
  label: string;
  values: number[];
  /** Met en évidence une période (ex. estimation en cyan). */
  highlight?: boolean;
};

export type ColumnsProps = {
  data: ColumnDatum[];
  series?: ColumnSeries[];
  min?: number;
  max?: number;
  ticks?: number;
  width?: number;
  height?: number;
  unit?: string;
  showValues?: boolean | "auto";
  colors?: readonly string[];
  formatValue?: (value: number) => string;
  formatTick?: (value: number) => string;
  caption?: string;
  table?: TableModel;
  /** Série mise en avant (synchronisable avec `FigureLegend`). */
  highlightedSeries?: string | null;
  className?: string;
};

/**
 * Colonnes simples ou appariées en SVG, animées depuis la ligne zéro `#0C0C0C`
 * par `motion/react`.
 */
export function Columns({
  data,
  series,
  min,
  max,
  ticks = 4,
  width = 620,
  height = 260,
  unit,
  showValues = "auto",
  colors,
  formatValue = (value) => formatPercent(value, { decimals: 0 }),
  formatTick = (value) => formatPercent(value, { decimals: 0 }),
  caption,
  table,
  highlightedSeries = null,
  className,
}: ColumnsProps): React.ReactElement {
  const [hoveredGroup, setHoveredGroup] = useState<number | null>(null);

  const seriesCount = Math.max(
    1,
    series?.length ?? 0,
    ...data.map((datum) => datum.values.length),
  );
  const scale = buildScale(
    data.flatMap((datum) => datum.values),
    { count: ticks, includeZero: true, max, min },
  );

  const padTop = 26;
  const padBottom = 32;
  const padLeft = 6;
  const axisGutter = 44;
  const plotRight = width - axisGutter;
  const axisRight = width - 2;
  const plotW = Math.max(120, plotRight - padLeft);
  const plotH = Math.max(100, height - padTop - padBottom);

  const yFor = (value: number) => padTop + (1 - scale.fraction(value)) * plotH;
  const zeroY = yFor(0);

  const groupCount = Math.max(1, data.length);
  const slotW = plotW / groupCount;
  const groupPad = Math.max(6, slotW * 0.22);
  const innerW = Math.max(8, slotW - groupPad);
  const barGap = seriesCount > 1 ? Math.min(4, innerW * 0.14) : 0;
  const barW = Math.min(
    36,
    Math.max(4, (innerW - barGap * (seriesCount - 1)) / seriesCount),
  );
  const clusterW = barW * seriesCount + barGap * (seriesCount - 1);

  const renderInlineValues =
    showValues === true || (showValues === "auto" && barW >= 24);

  // Largeur approchée d'une étiquette en 11 px gras (≈ 6,2 px par caractère).
  // Quand elle dépasse l'écart entre deux étiquettes voisines, on omit d'abord
  // l'unité (déjà portée par l'axe), puis on décale une série sur deux.
  const formattedValues = data.flatMap((datum) =>
    Array.from({ length: seriesCount }, (_, index) =>
      formatValue(datum.values[index] ?? 0),
    ),
  );
  const labelPitch = seriesCount > 1 ? barW + barGap : slotW;
  const widestLabel =
    Math.max(0, ...formattedValues.map((text) => text.length)) * 6.2;
  const dropUnit = Boolean(unit) && widestLabel > labelPitch;
  const inlineLabel = (text: string) =>
    dropUnit && unit && text.endsWith(unit)
      ? text.slice(0, -unit.length).trimEnd()
      : text;
  const widestInline = dropUnit
    ? Math.max(0, ...formattedValues.map((text) => inlineLabel(text).length)) *
      6.2
    : widestLabel;
  const staggerValues = seriesCount > 1 && widestInline > labelPitch;

  const unitInTicks = unit
    ? scale.ticks.some((tick) => formatTick(tick).includes(unit))
    : false;

  const tableModel: TableModel =
    table ??
    ({
      caption,
      columns: [
        { key: "label", label: "" },
        ...Array.from({ length: seriesCount }, (_, index) => ({
          align: "right" as const,
          key: `series-${index}`,
          label: series?.[index]?.label ?? `Série ${index + 1}`,
        })),
      ],
      rows: data.map((datum) => {
        const row: TableRow = { label: datum.label };
        for (let index = 0; index < seriesCount; index += 1) {
          row[`series-${index}`] = formatValue(datum.values[index] ?? 0);
        }
        return row;
      }),
    } satisfies TableModel);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (data.length === 0) return;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setHoveredGroup((prev) => (prev === null ? 0 : (prev + 1) % data.length));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setHoveredGroup((prev) =>
        prev === null
          ? data.length - 1
          : (prev - 1 + data.length) % data.length,
      );
    } else if (event.key === "Escape") {
      setHoveredGroup(null);
    }
  };

  return (
    <div
      aria-label={
        caption ?? "Graphique en colonnes — utilisez les flèches pour explorer"
      }
      className={cn("econ-svg-wrap", className)}
      onBlur={() => setHoveredGroup(null)}
      onKeyDown={handleKeyDown}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard navigation across chart groups
      tabIndex={0}
    >
      <svg
        aria-hidden="true"
        className="econ-svg"
        onMouseLeave={() => setHoveredGroup(null)}
        viewBox={`0 0 ${width} ${height}`}
      >
        {scale.ticks.map((tick) => {
          const y = yFor(tick);
          const isZero = tick === 0;
          return (
            <g key={tick}>
              <line
                stroke={isZero ? palette.ink : palette.grid}
                strokeWidth={isZero ? 1.3 : 0.8}
                x1={padLeft}
                x2={axisRight}
                y1={y}
                y2={y}
              />
              <text
                fill={isZero ? palette.ink : palette.text}
                fontSize="11.5"
                textAnchor="end"
                x={axisRight}
                y={y - 4}
              >
                {formatTick(tick)}
              </text>
            </g>
          );
        })}

        {unit && !unitInTicks ? (
          <text
            fill={palette.muted}
            fontSize="11"
            fontWeight="700"
            textAnchor="end"
            x={axisRight}
            y={11}
          >
            {unit}
          </text>
        ) : null}

        {data.map((datum, groupIdx) => {
          const groupCenter = padLeft + slotW * (groupIdx + 0.5);
          const clusterStart = groupCenter - clusterW / 2;
          const isHovered = hoveredGroup === groupIdx;

          return (
            <g
              className="econ-columns__group"
              key={datum.label}
              onMouseEnter={() => setHoveredGroup(groupIdx)}
            >
              <rect
                fill={isHovered ? palette.box : "transparent"}
                height={plotH}
                opacity={isHovered ? 0.45 : 0}
                width={slotW}
                x={padLeft + slotW * groupIdx}
                y={padTop}
              />

              {Array.from({ length: seriesCount }, (_, seriesIdx) => {
                const value = datum.values[seriesIdx] ?? 0;
                const valY = yFor(value);
                const topY = Math.min(valY, zeroY);
                const barH = Math.max(1.5, Math.abs(valY - zeroY));
                const x = clusterStart + seriesIdx * (barW + barGap);
                const labelLift = staggerValues && seriesIdx % 2 === 1 ? 12 : 0;
                const baseColor =
                  value < 0 && seriesCount === 1
                    ? palette.red
                    : datum.highlight && seriesCount === 1
                      ? palette.cyan
                      : (series?.[seriesIdx]?.color ??
                        seriesColor(seriesIdx, colors));

                const seriesLabel = series?.[seriesIdx]?.label;
                const dimmed =
                  Boolean(highlightedSeries) &&
                  Boolean(seriesLabel) &&
                  highlightedSeries !== seriesLabel;

                return (
                  <g key={seriesLabel ?? `s-${seriesIdx}`}>
                    <motion.rect
                      animate={{
                        height: barH,
                        opacity: dimmed ? 0.22 : 1,
                        y: topY,
                      }}
                      className="econ-columns__bar"
                      data-value={value}
                      fill={baseColor}
                      initial={{ height: 0, opacity: 1, y: zeroY }}
                      rx={1}
                      transition={{
                        ...econChartTransition,
                        delay: groupIdx * 0.025 + seriesIdx * 0.04,
                      }}
                      width={barW}
                      x={x}
                    />
                    {renderInlineValues ? (
                      <motion.text
                        animate={{ opacity: 1 }}
                        className="econ-columns__value"
                        fill={palette.text}
                        fontSize="11"
                        fontWeight="700"
                        initial={{ opacity: 0 }}
                        textAnchor="middle"
                        transition={{
                          delay: 0.25 + groupIdx * 0.025,
                          duration: 0.22,
                          ease: econEase,
                        }}
                        x={x + barW / 2}
                        y={
                          value < 0
                            ? topY + barH + 12 + labelLift
                            : topY - 5 - labelLift
                        }
                      >
                        {inlineLabel(formatValue(value))}
                      </motion.text>
                    ) : null}
                  </g>
                );
              })}

              <line
                stroke={palette.ink}
                strokeWidth={0.9}
                x1={groupCenter}
                x2={groupCenter}
                y1={padTop + plotH}
                y2={padTop + plotH + 4}
              />
              <text
                className="econ-columns__label"
                fill={isHovered ? palette.ink : palette.text}
                fontSize="11.5"
                fontWeight={isHovered ? "700" : "600"}
                textAnchor="middle"
                x={groupCenter}
                y={padTop + plotH + 19}
              >
                {datum.label}
              </text>
            </g>
          );
        })}

        <line
          stroke={palette.ink}
          strokeWidth={1.3}
          x1={padLeft}
          x2={axisRight}
          y1={zeroY}
          y2={zeroY}
        />
      </svg>

      {hoveredGroup !== null && data[hoveredGroup] ? (
        <ChartTooltip
          items={Array.from({ length: seriesCount }, (_, seriesIdx) => {
            const val = data[hoveredGroup]?.values[seriesIdx] ?? 0;
            const color =
              series?.[seriesIdx]?.color ?? seriesColor(seriesIdx, colors);
            return {
              color,
              label: series?.[seriesIdx]?.label ?? `Série ${seriesIdx + 1}`,
              value: formatValue(val),
            };
          })}
          subtitle={unit ? `Unité : ${unit}` : undefined}
          title={data[hoveredGroup].label}
          xPercent={((padLeft + slotW * (hoveredGroup + 0.5)) / width) * 100}
          yPercent={14}
        />
      ) : null}

      <DataTable model={tableModel} srOnly />
    </div>
  );
}
