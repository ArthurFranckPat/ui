"use client";

import { motion } from "motion/react";
import type React from "react";
import { useId, useMemo, useState } from "react";
import { cn } from "../lib/cn";
import { econChartTransition } from "../lib/motion";
import { palette } from "../lib/palette";
import type { TableModel, TableRow } from "../lib/table";

function parseSortableNumber(raw: string | number | undefined): number | null {
  if (typeof raw === "number") {
    return Number.isFinite(raw) ? raw : null;
  }
  if (raw === undefined) {
    return null;
  }
  const normalized = raw
    .replace(/\u2212/g, "-")
    .replace(/[\s\u00a0\u202f]/g, "")
    .replace(",", ".")
    .replace(/[%€$£]/g, "")
    .replace(/j$/i, "")
    .replace(/pt$/i, "")
    .trim();
  if (!/^-?\d+(\.\d+)?$/.test(normalized)) {
    return null;
  }
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

function compareCells(
  a: string | number | undefined,
  b: string | number | undefined,
): number {
  const na = parseSortableNumber(a);
  const nb = parseSortableNumber(b);
  if (na !== null && nb !== null) {
    return na - nb;
  }
  return String(a ?? "").localeCompare(String(b ?? ""), "fr", {
    numeric: true,
    sensitivity: "base",
  });
}

/**
 * Tableau typographique The Economist : filets noirs d'en-tête et de pied,
 * zébrage léger `#F5F7F8`, tri interactif optionnel (`aria-sort`), chiffres
 * tabulaires alignés à droite et barres proportionnelles intégrées animées.
 */
export function DataTable({
  model,
  srOnly = false,
  sortable = true,
  className,
  ...props
}: Omit<React.ComponentProps<"table">, "children"> & {
  model: TableModel;
  srOnly?: boolean;
  /** Active le tri interactif au clic sur les en-têtes de colonnes. */
  sortable?: boolean;
}): React.ReactElement {
  const captionId = useId();
  const [sort, setSort] = useState<{
    key: string;
    dir: "asc" | "desc";
  } | null>(null);

  const displayRows: TableRow[] = useMemo(() => {
    if (!sort || srOnly) {
      return model.rows;
    }
    const col = model.columns.find((c) => c.key === sort.key);
    const sourceKey = col?.bar?.valueKey ?? sort.key;
    const factor = sort.dir === "asc" ? 1 : -1;
    return [...model.rows].sort(
      (ra, rb) => factor * compareCells(ra[sourceKey], rb[sourceKey]),
    );
  }, [model.columns, model.rows, sort, srOnly]);

  const toggleSort = (key: string) => {
    setSort((prev) => {
      if (!prev || prev.key !== key) {
        return { dir: "desc", key };
      }
      if (prev.dir === "desc") {
        return { dir: "asc", key };
      }
      return null;
    });
  };

  const barMaxByKey = new Map<string, number>();
  for (const column of model.columns) {
    if (!column.bar) {
      continue;
    }
    if (column.bar.max !== undefined) {
      barMaxByKey.set(column.key, column.bar.max);
      continue;
    }
    const sourceKey = column.bar.valueKey ?? column.key;
    const maxVal = Math.max(
      1,
      ...model.rows.map((row) => {
        const raw = row[sourceKey];
        if (typeof raw === "number") {
          return raw;
        }
        const parsed = Number.parseFloat(
          String(raw ?? "0")
            .replace(/\s+/g, "")
            .replace(",", "."),
        );
        return Number.isFinite(parsed) ? parsed : 0;
      }),
    );
    barMaxByKey.set(column.key, maxVal);
  }

  const table = (
    <table
      className={cn("econ-table", srOnly && "econ-sr-only", className)}
      {...props}
    >
      {model.caption ? <caption id={captionId}>{model.caption}</caption> : null}
      <thead>
        <tr>
          {model.columns.map((column) => {
            const canSort =
              !srOnly &&
              sortable &&
              column.sortable !== false &&
              Boolean(column.label);
            const isSorted = sort?.key === column.key;
            const ariaSort = isSorted
              ? sort.dir === "asc"
                ? "ascending"
                : "descending"
              : canSort
                ? "none"
                : undefined;

            return (
              <th
                aria-sort={ariaSort}
                data-align={column.align ?? "left"}
                key={column.key}
                scope="col"
              >
                {canSort ? (
                  <button
                    className="econ-table__sort-btn"
                    data-sorted={isSorted ? sort.dir : undefined}
                    onClick={() => toggleSort(column.key)}
                    type="button"
                  >
                    <span>{column.label}</span>
                    <span aria-hidden="true" className="econ-table__sort-icon">
                      {isSorted ? (sort.dir === "asc" ? "▲" : "▼") : "⇅"}
                    </span>
                  </button>
                ) : (
                  column.label
                )}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {displayRows.map((row, index) => (
          <tr key={`${row[model.columns[0]?.key ?? ""] ?? index}-${index}`}>
            {model.columns.map((column, columnIndex) => {
              const value = row[column.key] ?? "";
              if (columnIndex === 0) {
                return (
                  <th data-align="left" key={column.key} scope="row">
                    {value}
                  </th>
                );
              }
              if (column.bar) {
                const sourceKey = column.bar.valueKey ?? column.key;
                const raw = row[sourceKey];
                const numeric =
                  typeof raw === "number"
                    ? raw
                    : Number.parseFloat(
                        String(raw ?? "0")
                          .replace(/\s+/g, "")
                          .replace(",", "."),
                      );
                const maxVal = barMaxByKey.get(column.key) ?? 1;
                const pct = Number.isFinite(numeric)
                  ? Math.min(100, Math.max(0, (numeric / maxVal) * 100))
                  : 0;
                return (
                  <td data-align={column.align ?? "right"} key={column.key}>
                    <span className="econ-table__bar-cell">
                      <span
                        aria-hidden="true"
                        className="econ-table__bar-track"
                      >
                        <motion.span
                          animate={{ scaleX: 1 }}
                          className="econ-table__bar-fill"
                          initial={{ scaleX: 0 }}
                          style={{
                            background: column.bar.color ?? palette.blue,
                            transformOrigin: "left",
                            width: `${pct.toFixed(1)}%`,
                          }}
                          transition={{
                            ...econChartTransition,
                            delay: index * 0.04,
                          }}
                        />
                      </span>
                      <span>{value}</span>
                    </span>
                  </td>
                );
              }
              return (
                <td data-align={column.align ?? "left"} key={column.key}>
                  {value}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );

  if (srOnly) {
    return table;
  }

  return (
    <div
      aria-label={model.caption ? undefined : "Tableau de données"}
      aria-labelledby={model.caption ? captionId : undefined}
      className="econ-table-wrap"
      role="region"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-scrollable table region per WAI-ARIA responsive table pattern
      tabIndex={0}
    >
      {table}
    </div>
  );
}
