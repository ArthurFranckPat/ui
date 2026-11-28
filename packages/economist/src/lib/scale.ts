/**
 * Échelles linéaires et graduations « rondes », sans dépendance de tracé.
 * Les composants positionnent en pourcentage : l'axe des valeurs est à droite,
 * le zéro est toujours inclus quand les valeurs ne sont pas toutes du même signe.
 */

export type Scale = {
  /** Fraction 0 → 1 de la hauteur (0 = bas de la zone de tracé). */
  fraction: (value: number) => number;
  /** Position du zéro, pour dessiner la règle noire. */
  zero: number;
  ticks: number[];
  min: number;
  max: number;
};

const NICE_STEPS = [1, 2, 2.5, 5, 10];

function niceStep(raw: number): number {
  if (!Number.isFinite(raw) || raw <= 0) {
    return 1;
  }
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const normalized = raw / magnitude;
  const step = NICE_STEPS.find((candidate) => candidate >= normalized) ?? 10;
  return step * magnitude;
}

function decimalsOf(step: number): number {
  const text = step.toString();
  const dot = text.indexOf(".");
  return dot === -1 ? 0 : text.length - dot - 1;
}

export type ScaleOptions = {
  min?: number;
  max?: number;
  /** Nombre de graduations visées (4 par défaut). */
  count?: number;
  /** Forcer l'inclusion du zéro (vrai par défaut : les barres partent de zéro). */
  includeZero?: boolean;
};

export function buildScale(
  values: number[],
  options: ScaleOptions = {},
): Scale {
  const { count = 4, includeZero = true } = options;
  const finite = values.filter((value) => Number.isFinite(value));

  let min =
    options.min ?? (includeZero ? Math.min(0, ...finite) : Math.min(...finite));
  let max =
    options.max ?? (includeZero ? Math.max(0, ...finite) : Math.max(...finite));

  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    min = 0;
    max = 1;
  }
  if (min === max) {
    if (max === 0) {
      max = 1;
    } else if (max > 0) {
      min = 0;
    } else {
      max = 0;
    }
  }

  const step = niceStep((max - min) / count);
  const decimals = decimalsOf(step);
  const round = (value: number): number =>
    Number(value.toFixed(Math.max(decimals, 0)));

  const domainMin = options.min ?? round(Math.floor(min / step) * step);
  const domainMax = options.max ?? round(Math.ceil(max / step) * step);
  const span = domainMax - domainMin || 1;

  const ticks: number[] = [];
  for (let value = domainMin; value <= domainMax + step / 2; value += step) {
    ticks.push(round(value));
  }

  const fraction = (value: number): number => {
    if (!Number.isFinite(value)) {
      return 0;
    }
    return Math.min(1, Math.max(0, (value - domainMin) / span));
  };

  return {
    fraction,
    max: domainMax,
    min: domainMin,
    ticks,
    zero: fraction(0),
  };
}

export function maxOf(values: number[]): number {
  const finite = values.filter((value) => Number.isFinite(value));
  return finite.length > 0 ? Math.max(...finite) : 0;
}
