"use client";

import { motion } from "motion/react";
import type React from "react";
import { useState } from "react";
import { cn } from "../lib/cn";
import { formatNumber } from "../lib/format";
import { econChartTransition, econEase, econSpring } from "../lib/motion";
import { palette, seriesColor } from "../lib/palette";
import { buildScale } from "../lib/scale";
import type { TableModel, TableRow } from "../lib/table";
import { ChartTooltip } from "./chart-tooltip";
import { DataTable } from "./data-table";

export type LineSeries = {
  label: string;
  values: number[];
  color?: string;
  dashed?: boolean;
};

export type HighlightBand = {
  fromIndex: number;
  toIndex: number;
  label?: string;
};

export type LineChartProps = {
  labels: string[];
  series: LineSeries[];
  min?: number;
  max?: number;
  includeZero?: boolean;
  ticks?: number;
  unit?: string;
  /** Bandes grisées de période (« highlight panels » du Guide 2017). */
  bands?: HighlightBand[];
  formatValue?: (value: number) => string;
  formatTick?: (value: number) => string;
  width?: number;
  height?: number;
  caption?: string;
  table?: TableModel;
  /** Série mise en avant (les autres s’atténuent — synchronisable avec `FigureLegend`). */
  highlightedSeries?: string | null;
  className?: string;
};

/**
 * Courbe multi-séries fidèle au format « Daily chart » de The Economist,
 * avec tracé progressif `pathLength` et points terminaux animés par `motion/react`.
 */
export function LineChart({
  labels,
  series,
  min,
  max,
  includeZero = true,
  ticks = 4,
  unit,
  bands = [],
  formatValue = (v) => formatNumber(v, { decimals: 1 }),
  formatTick = (v) => formatNumber(v, { decimals: 0 }),
  width = 620,
  height = 270,
  caption,
  table,
  highlightedSeries = null,
  className,
}: LineChartProps): React.ReactElement {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const allValues = series.flatMap((s) => s.values);
  const scale = buildScale(allValues, {
    count: ticks,
    includeZero,
    max,
    min,
  });

  const padTop = 26;
  const padBottom = 34;
  const padLeft = 8;
  const directLabelSpace = 86;
  const plotRight = width - directLabelSpace;
  const axisRight = width - 4;
  const plotW = Math.max(80, plotRight - padLeft);
  const plotH = Math.max(80, height - padTop - padBottom);

  const count = Math.max(labels.length, 1);
  const xFor = (i: number) =>
    count <= 1 ? padLeft + plotW / 2 : padLeft + (i / (count - 1)) * plotW;
  const yFor = (value: number) => padTop + (1 - scale.fraction(value)) * plotH;

  const endLabels = series
    .map((s, idx) => {
      const last = s.values[s.values.length - 1] ?? 0;
      const color = s.color ?? seriesColor(idx);
      return {
        color,
        idx,
        label: s.label,
        rawY: yFor(last),
        y: yFor(last),
      };
    })
    .sort((a, b) => a.rawY - b.rawY);

  const minLabelGap = 15;
  for (let i = 1; i < endLabels.length; i += 1) {
    const prev = endLabels[i - 1];
    const curr = endLabels[i];
    if (prev && curr && curr.y - prev.y < minLabelGap) {
      curr.y = prev.y + minLabelGap;
    }
  }

  const maxXTicks = Math.max(2, Math.floor(plotW / 68));
  const xStep = Math.max(1, Math.ceil(count / maxXTicks));

  const tableModel: TableModel =
    table ??
    ({
      caption,
      columns: [
        { key: "label", label: "" },
        ...series.map((s, idx) => ({
          align: "right" as const,
          key: `s-${idx}`,
          label: s.label,
        })),
      ],
      rows: labels.map((label, i) => {
        const row: TableRow = { label };
        series.forEach((s, idx) => {
          row[`s-${idx}`] = formatValue(s.values[i] ?? 0);
        });
        return row;
      }),
    } satisfies TableModel);

  const zeroY = yFor(0);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (count === 0) return;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setHoveredIndex((prev) => (prev === null ? 0 : (prev + 1) % count));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setHoveredIndex((prev) =>
        prev === null ? count - 1 : (prev - 1 + count) % count,
      );
    } else if (event.key === "Escape") {
      setHoveredIndex(null);
    }
  };

  return (
    <div
      aria-label={
        caption ?? "Graphique en courbes — utilisez les flèches pour explorer"
      }
      className={cn("econ-svg-wrap", className)}
      onBlur={() => setHoveredIndex(null)}
      onKeyDown={handleKeyDown}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard navigation across chart data points
      tabIndex={0}
    >
      <svg
        aria-hidden="true"
        className="econ-svg"
        onMouseLeave={() => setHoveredIndex(null)}
        viewBox={`0 0 ${width} ${height}`}
      >
        {/* Bandes grisées d'événement */}
        {bands.map((band) => {
          const x1 = xFor(Math.max(0, band.fromIndex));
          const x2 = xFor(Math.min(count - 1, band.toIndex));
          return (
            <g key={`${band.fromIndex}-${band.toIndex}`}>
              <motion.rect
                animate={{ opacity: 0.28 }}
                fill={palette.grid}
                height={plotH}
                initial={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: econEase }}
                width={Math.max(6, x2 - x1)}
                x={x1}
                y={padTop}
              />
              {band.label ? (
                <text
                  fill={palette.text}
                  fontSize="11.5"
                  fontWeight="700"
                  textAnchor="middle"
                  x={(x1 + x2) / 2}
                  y={padTop + 14}
                >
                  {band.label}
                </text>
              ) : null}
            </g>
          );
        })}

        {/* Grille horizontale + graduations à droite au-dessus du trait */}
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

        {unit &&
        !scale.ticks.some((tick) => formatTick(tick).includes(unit)) ? (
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

        {scale.min > 0 || scale.max < 0 ? (
          <line
            stroke={palette.ink}
            strokeWidth={1.1}
            x1={padLeft}
            x2={plotRight}
            y1={padTop + plotH}
            y2={padTop + plotH}
          />
        ) : null}

        {/* Courbes animées */}
        {series.map((s, idx) => {
          const color = s.color ?? seriesColor(idx);
          const points = s.values
            .map(
              (v, i) =>
                `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)} ${yFor(v).toFixed(1)}`,
            )
            .join(" ");
          const lastVal = s.values[s.values.length - 1] ?? 0;
          const endX = xFor(s.values.length - 1);
          const endY = yFor(lastVal);
          const dimmed =
            Boolean(highlightedSeries) && highlightedSeries !== s.label;
          return (
            <g key={s.label}>
              <motion.path
                animate={{ opacity: dimmed ? 0.22 : 1, pathLength: 1 }}
                d={points}
                fill="none"
                initial={{ opacity: 0.35, pathLength: 0 }}
                stroke={color}
                strokeDasharray={s.dashed ? "5 4" : undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={highlightedSeries === s.label ? 3.2 : 2.5}
                transition={{
                  ...econChartTransition,
                  delay: idx * 0.08,
                  duration: 0.65,
                }}
              />
              <motion.circle
                animate={{
                  cy: endY,
                  opacity: dimmed ? 0.22 : 1,
                  scale: 1,
                }}
                cx={endX}
                cy={endY}
                fill={color}
                initial={{ opacity: 0, scale: 0 }}
                r={3.8}
                transition={{ ...econSpring, delay: 0.35 + idx * 0.08 }}
              />
            </g>
          );
        })}

        {/* Étiquettes directes en bout de courbe */}
        {endLabels.map((item) => (
          <motion.text
            animate={{ opacity: 1, x: plotRight + 9, y: item.y + 4 }}
            fill={item.color === palette.cyan ? "#005f73" : item.color}
            fontSize="12"
            fontWeight="700"
            initial={{ opacity: 0, x: plotRight + 3, y: item.y + 4 }}
            key={item.label}
            transition={{ duration: 0.28, ease: econEase }}
          >
            {item.label}
          </motion.text>
        ))}

        {/* Graduations X */}
        {labels.map((label, i) => {
          const show = i % xStep === 0 || i === count - 1;
          if (!show) {
            return null;
          }
          const x = xFor(i);
          const baseY =
            scale.min <= 0 && scale.max >= 0 ? zeroY : padTop + plotH;
          return (
            <g key={`tick-${label}-${x.toFixed(1)}`}>
              <line
                stroke={palette.ink}
                strokeWidth={1}
                x1={x}
                x2={x}
                y1={baseY}
                y2={baseY + 5}
              />
              <text
                fill={palette.text}
                fontSize="11.5"
                textAnchor={
                  i === 0 ? "start" : i === count - 1 ? "end" : "middle"
                }
                x={x}
                y={padTop + plotH + 20}
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Repère interactif au survol */}
        {hoveredIndex !== null ? (
          <g pointerEvents="none">
            <motion.line
              animate={{ opacity: 1 }}
              initial={{ opacity: 0 }}
              stroke={palette.ink}
              strokeDasharray="2 2"
              strokeWidth={1}
              transition={{ duration: 0.12 }}
              x1={xFor(hoveredIndex)}
              x2={xFor(hoveredIndex)}
              y1={padTop}
              y2={padTop + plotH}
            />
            {series.map((s, idx) => {
              const v = s.values[hoveredIndex];
              if (v === undefined) {
                return null;
              }
              return (
                <motion.circle
                  animate={{ scale: 1 }}
                  cx={xFor(hoveredIndex)}
                  cy={yFor(v)}
                  fill={s.color ?? seriesColor(idx)}
                  initial={{ scale: 0.5 }}
                  key={s.label}
                  r={5}
                  stroke={palette.paper}
                  strokeWidth={2}
                  transition={econSpring}
                />
              );
            })}
          </g>
        ) : null}

        {/* Zones de survol invisibles */}
        {labels.map((label, i) => {
          const x = xFor(i);
          const stepW = count > 1 ? plotW / (count - 1) : plotW;
          return (
            <rect
              fill="transparent"
              height={plotH}
              key={`hit-${label}-${x.toFixed(1)}`}
              onMouseEnter={() => setHoveredIndex(i)}
              width={stepW}
              x={Math.max(padLeft, x - stepW / 2)}
              y={padTop}
            />
          );
        })}
      </svg>

      {hoveredIndex !== null ? (
        <ChartTooltip
          items={series.map((s, idx) => {
            const val = s.values[hoveredIndex];
            return {
              color: s.color ?? seriesColor(idx),
              label: s.label,
              value: val !== undefined ? formatValue(val) : "—",
            };
          })}
          subtitle={unit ? `Unité : ${unit}` : undefined}
          title={labels[hoveredIndex]}
          xPercent={(xFor(hoveredIndex) / width) * 100}
          yPercent={14}
        />
      ) : null}

      <DataTable model={tableModel} srOnly />
    </div>
  );
}
