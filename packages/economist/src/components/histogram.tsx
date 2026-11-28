"use client";

import { motion } from "motion/react";
import type React from "react";
import { useState } from "react";
import { cn } from "../lib/cn";
import { formatNumber, formatPercent } from "../lib/format";
import { econChartTransition, econEase } from "../lib/motion";
import { delayRamp, palette, rampColor } from "../lib/palette";
import { buildScale } from "../lib/scale";
import type { TableModel, TableRow } from "../lib/table";
import { ChartTooltip } from "./chart-tooltip";
import { DataTable } from "./data-table";

export type HistogramBin = {
  label: string;
  value: number;
  from: number;
  to: number;
};

export type HistogramMarker = {
  label: string;
  value: number;
  tone?: "ink" | "brand";
};

export type HistogramProps = {
  bins: HistogramBin[];
  markers?: HistogramMarker[];
  formatValue?: (value: number) => string;
  width?: number;
  height?: number;
  ramp?: readonly string[];
  caption?: string;
  table?: TableModel;
  className?: string;
};

/**
 * Histogramme de distribution en SVG, classes animées depuis zéro + repères
 * verticaux pointillés (médiane, moyenne, P90) animés par `motion/react`.
 */
export function Histogram({
  bins,
  markers = [],
  formatValue = (value) => formatNumber(value),
  width = 620,
  height = 250,
  ramp = delayRamp,
  caption,
  table,
  className,
}: HistogramProps): React.ReactElement {
  const [hoveredBin, setHoveredBin] = useState<number | null>(null);
  const totalCount = bins.reduce((sum, b) => sum + Math.max(0, b.value), 0);

  const scale = buildScale(
    bins.map((b) => b.value),
    { count: 4, includeZero: true, min: 0 },
  );

  const hasMarkers = markers.length > 0;
  const padTop = hasMarkers ? 38 : 22;
  const padBottom = 34;
  const padLeft = 8;
  const padRight = 8;
  const plotW = Math.max(120, width - padLeft - padRight);
  const plotH = Math.max(90, height - padTop - padBottom);
  const count = Math.max(1, bins.length);
  const slotW = plotW / count;
  const gap = 4;
  const barW = Math.max(6, slotW - gap);

  const yFor = (value: number) => padTop + (1 - scale.fraction(value)) * plotH;
  const baseY = padTop + plotH;

  const placedMarkers = markers
    .map((marker) => {
      const idx = bins.findIndex(
        (bin) => marker.value >= bin.from && marker.value <= bin.to,
      );
      if (idx === -1) {
        return null;
      }
      return {
        binIndex: idx,
        label: marker.label,
        tone: marker.tone ?? "brand",
        x: padLeft + slotW * (idx + 0.5),
      };
    })
    .filter((m): m is NonNullable<typeof m> => m !== null)
    .sort((a, b) => a.x - b.x);

  const tableModel: TableModel =
    table ??
    ({
      caption,
      columns: [
        { key: "label", label: "Classe" },
        { align: "right", key: "value", label: "Effectif" },
      ],
      rows: bins.map((bin) => {
        const row: TableRow = {
          label: bin.label,
          value: formatValue(bin.value),
        };
        return row;
      }),
    } satisfies TableModel);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (bins.length === 0) return;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setHoveredBin((prev) => (prev === null ? 0 : (prev + 1) % bins.length));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setHoveredBin((prev) =>
        prev === null
          ? bins.length - 1
          : (prev - 1 + bins.length) % bins.length,
      );
    } else if (event.key === "Escape") {
      setHoveredBin(null);
    }
  };

  return (
    <div
      aria-label={caption ?? "Histogramme — utilisez les flèches pour explorer"}
      className={cn("econ-svg-wrap", className)}
      onBlur={() => setHoveredBin(null)}
      onKeyDown={handleKeyDown}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard navigation across histogram bins
      tabIndex={0}
    >
      <svg
        aria-hidden="true"
        className="econ-svg econ-histogram"
        onMouseLeave={() => setHoveredBin(null)}
        viewBox={`0 0 ${width} ${height}`}
      >
        {scale.ticks
          .filter((t) => t !== 0)
          .map((tick) => {
            const y = yFor(tick);
            return (
              <line
                key={tick}
                stroke={palette.rule}
                strokeWidth={0.9}
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
              />
            );
          })}

        {bins.map((bin, idx) => {
          const x = padLeft + idx * slotW + gap / 2;
          const topY = yFor(bin.value);
          const barH = Math.max(1.5, baseY - topY);
          const fill = rampColor(
            ramp,
            bins.length > 1 ? idx / (bins.length - 1) : 1,
          );
          const isHovered = hoveredBin === idx;
          return (
            <g key={bin.label} onMouseEnter={() => setHoveredBin(idx)}>
              <rect
                fill={isHovered ? palette.zebra : "transparent"}
                height={plotH}
                width={slotW}
                x={padLeft + idx * slotW}
                y={padTop}
              />
              <motion.rect
                animate={{ height: barH, y: topY }}
                className="econ-histogram__bar"
                data-value={bin.value}
                fill={fill}
                initial={{ height: 0, y: baseY }}
                rx={1}
                stroke={isHovered ? palette.ink : "none"}
                strokeWidth={isHovered ? 1.5 : 0}
                transition={{
                  ...econChartTransition,
                  delay: idx * 0.035,
                }}
                width={barW}
                x={x}
              />
              <motion.text
                animate={{ opacity: 1 }}
                className="econ-histogram__value"
                fill={palette.text}
                fontSize="11.5"
                fontWeight="700"
                initial={{ opacity: 0 }}
                textAnchor="middle"
                transition={{
                  delay: 0.22 + idx * 0.035,
                  duration: 0.22,
                  ease: econEase,
                }}
                x={x + barW / 2}
                y={topY - 6}
              >
                {formatValue(bin.value)}
              </motion.text>
              <text
                className="econ-histogram__label"
                fill={palette.text}
                fontSize="11.5"
                fontWeight="600"
                textAnchor="middle"
                x={x + barW / 2}
                y={baseY + 18}
              >
                {bin.label}
              </text>
            </g>
          );
        })}

        {placedMarkers.map((marker, idx) => {
          const stroke = marker.tone === "brand" ? palette.brand : palette.ink;
          const prev = placedMarkers[idx - 1];
          const closeToPrev = prev && Math.abs(marker.x - prev.x) < 92;
          const labelY = closeToPrev ? 25 : 12;
          const lineTop = labelY + 4;
          return (
            <motion.g
              animate={{ opacity: 1 }}
              className="econ-histogram__marker"
              data-bin={marker.binIndex}
              initial={{ opacity: 0 }}
              key={marker.label}
              transition={{
                delay: 0.35 + idx * 0.06,
                duration: 0.25,
                ease: econEase,
              }}
            >
              <line
                stroke={stroke}
                strokeDasharray="3 3"
                strokeWidth={1.2}
                x1={marker.x}
                x2={marker.x}
                y1={lineTop}
                y2={baseY}
              />
              <text
                fill={stroke}
                fontSize="11"
                fontWeight="700"
                textAnchor="middle"
                x={marker.x}
                y={labelY}
              >
                {marker.label}
              </text>
            </motion.g>
          );
        })}

        <line
          stroke={palette.ink}
          strokeWidth={1.3}
          x1={padLeft}
          x2={width - padRight}
          y1={baseY}
          y2={baseY}
        />
      </svg>

      {hoveredBin !== null && bins[hoveredBin] ? (
        <ChartTooltip
          items={[
            {
              color: rampColor(
                ramp,
                bins.length > 1 ? hoveredBin / (bins.length - 1) : 1,
              ),
              highlight: true,
              label: "Effectif",
              value: formatValue(bins[hoveredBin].value),
            },
            {
              label: "Part du total",
              value: formatPercent(
                totalCount > 0
                  ? (bins[hoveredBin].value / totalCount) * 100
                  : 0,
                { decimals: 1 },
              ),
            },
            {
              label: "Cumul jusqu’à cette classe",
              value: formatPercent(
                totalCount > 0
                  ? (bins
                      .slice(0, hoveredBin + 1)
                      .reduce((s, b) => s + Math.max(0, b.value), 0) /
                      totalCount) *
                      100
                  : 0,
                { decimals: 1 },
              ),
            },
          ]}
          subtitle={`Total : ${formatValue(totalCount)}`}
          title={`Classe ${bins[hoveredBin].label}`}
          xPercent={((padLeft + slotW * (hoveredBin + 0.5)) / width) * 100}
          yPercent={16}
        />
      ) : null}

      <DataTable model={tableModel} srOnly />
    </div>
  );
}
