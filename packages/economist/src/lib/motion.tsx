"use client";

import { MotionConfig, type Transition } from "motion/react";
import type React from "react";

/**
 * Grammaire de mouvement The Economist :
 * précision mécanique de presse éditoriale — départ vif, atterrissage net,
 * zéro rebond « gelée ». Respecte automatiquement `prefers-reduced-motion`.
 */

export const econEase = [0.22, 1, 0.36, 1] as const;

export const econFastTransition: Transition = {
  duration: 0.16,
  ease: econEase,
};

export const econEditorialTransition: Transition = {
  duration: 0.24,
  ease: econEase,
};

export const econSpring: Transition = {
  damping: 38,
  mass: 0.8,
  stiffness: 520,
  type: "spring",
};

export const econGentleSpring: Transition = {
  damping: 34,
  mass: 0.9,
  stiffness: 380,
  type: "spring",
};

export const econChartTransition: Transition = {
  duration: 0.55,
  ease: econEase,
};

/**
 * Enveloppe recommandée à la racine d’une application `@coss/economist` :
 * applique `reducedMotion="user"` et la courbe éditoriale par défaut à tous
 * les composants animés avec `motion/react`.
 */
export function EconomistMotionProvider({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <MotionConfig reducedMotion="user" transition={econEditorialTransition}>
      {children}
    </MotionConfig>
  );
}
