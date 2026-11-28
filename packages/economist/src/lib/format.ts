/**
 * Nombres, pourcentages et dates typographiés à la française :
 * virgule décimale, espace fine insécable pour les milliers (« 6 696 »),
 * espace insécable avant « % », vrai signe moins typographique (« − »).
 */

const NARROW_SPACE = "\u202f";
const NBSP = "\u00a0";
const MINUS = "\u2212";

const nf = (decimals: number, signed = false): Intl.NumberFormat =>
  new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
    signDisplay: signed ? "exceptZero" : "auto",
  });

function typographicSign(text: string): string {
  return text.replace(/-/g, MINUS);
}

export function formatNumber(
  value: number,
  {
    decimals = 0,
    signed = false,
  }: { decimals?: number; signed?: boolean } = {},
): string {
  if (!Number.isFinite(value)) {
    return "—";
  }
  return typographicSign(
    nf(decimals, signed)
      .format(value)
      .replace(/\u202f|\u00a0/g, NARROW_SPACE),
  );
}

/** Part déjà exprimée en pourcentage (87.6 → « 87,6 % »). */
export function formatPercent(
  value: number,
  {
    decimals = 1,
    signed = false,
    hideZero = false,
  }: { decimals?: number; signed?: boolean; hideZero?: boolean } = {},
): string {
  if (!Number.isFinite(value)) {
    return "—";
  }
  if (hideZero && value > 0 && value < 1) {
    return `<${NBSP}1${NBSP}%`;
  }
  return `${formatNumber(value, { decimals, signed })}${NBSP}%`;
}

/** Part exprimée en fraction (0.876 → « 87,6 % »). */
export function formatRatio(
  value: number,
  { decimals = 1 }: { decimals?: number } = {},
): string {
  return formatPercent(value * 100, { decimals });
}

/** Entier avec espaces fines pour les milliers. */
export function formatCount(value: number): string {
  return formatNumber(value, { decimals: 0 });
}

export function formatDateFr(iso: string | Date): string {
  const date = typeof iso === "string" ? new Date(iso) : iso;
  if (Number.isNaN(date.getTime())) {
    return typeof iso === "string" ? iso : "—";
  }
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

/** « 3 jours », « 1 jour », « 12 j » quand `compact`. */
export function formatDays(value: number, compact = false): string {
  const amount = formatNumber(value, {
    decimals: Number.isInteger(value) ? 0 : 1,
  });
  if (compact) {
    return `${amount}${NBSP}j`;
  }
  return `${amount}${NBSP}${Math.abs(value) > 1 ? "jours" : "jour"}`;
}
