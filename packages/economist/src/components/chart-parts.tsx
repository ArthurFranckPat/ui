import type React from "react";
import type { Scale } from "../lib/scale";

/**
 * Styles calculés : les variables `--econ-*` se posent par composant, jamais par
 * un sélecteur global, pour que deux planches coexistent sur la même page.
 */
export function cssVars(
  vars: Record<string, string | number | undefined>,
): React.CSSProperties {
  const style: Record<string, string> = {};
  for (const [name, value] of Object.entries(vars)) {
    if (value === undefined) {
      continue;
    }
    style[name] = typeof value === "number" ? `${value}px` : value;
  }
  return style as React.CSSProperties;
}

export function percent(fraction: number): string {
  return `${(fraction * 100).toFixed(3)}%`;
}

export type ValueAxisProps = {
  scale: Scale;
  format: (value: number) => string;
  /** Unité affichée au-dessus de l'axe, à droite (« % », « jours »). */
  unit?: string;
  /** Masquer la graduation du zéro quand une règle noire la porte déjà. */
  hideZero?: boolean;
};

/** Axe des valeurs à droite, comme dans le guide (l'œil entre par la droite). */
export function ValueAxis({
  scale,
  format,
  unit,
  hideZero = false,
}: ValueAxisProps): React.ReactElement {
  return (
    <div aria-hidden="true" className="econ-chart__axis">
      {unit && !scale.ticks.some((tick) => format(tick).includes(unit)) ? (
        <span className="econ-chart__unit">{unit}</span>
      ) : null}
      {scale.ticks
        .filter((tick) => !(hideZero && tick === 0))
        .map((tick) => (
          <span
            className="econ-chart__tick"
            key={tick}
            style={{ bottom: percent(scale.fraction(tick)) }}
          >
            {format(tick)}
          </span>
        ))}
    </div>
  );
}

export type ValueGridProps = {
  scale: Scale;
};

/** Grille fine + règle du zéro en noir. */
export function ValueGrid({ scale }: ValueGridProps): React.ReactElement {
  return (
    <div aria-hidden="true" className="econ-chart__grid">
      {scale.ticks
        .filter((tick) => tick !== 0)
        .map((tick) => (
          <div
            className="econ-chart__gridline"
            key={tick}
            style={{ bottom: percent(scale.fraction(tick)) }}
          />
        ))}
      <div
        className="econ-chart__zero"
        style={{ bottom: percent(scale.zero) }}
      />
    </div>
  );
}
