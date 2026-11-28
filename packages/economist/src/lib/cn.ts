export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * Fusionne une classe de base avec un `className` de `@ui-sdk/react`, qui peut
 * être soit une chaîne, soit une fonction de l'état de la part.
 */
export function mergeClassName<S>(
  base: string,
  className?: string | ((state: S) => string | undefined),
): string | ((state: S) => string) {
  if (typeof className === "function") {
    return (state: S) => cn(base, className(state));
  }
  return cn(base, className);
}
