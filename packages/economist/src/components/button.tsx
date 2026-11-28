"use client";

import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { motion } from "motion/react";
import type React from "react";
import { mergeClassName } from "../lib/cn";
import { econSpring } from "../lib/motion";
import { Spinner } from "./loading";

export type ButtonVariant =
  | "primary"
  | "brand"
  | "outline"
  | "secondary"
  | "ghost"
  | "destructive";

export type ButtonSize = "sm" | "md" | "lg" | "icon" | "icon-sm";

export type ButtonProps = Omit<
  React.ComponentProps<typeof ButtonPrimitive>,
  "children"
> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Affiche un indicateur de chargement tout en conservant la largeur du bouton. */
  loading?: boolean;
  children?: React.ReactNode;
};

/**
 * Bouton éditorial The Economist, construit sur `@ui-sdk/react/button`
 * avec détente mécanique `motion/react` (sans rebond) et état `loading` sans saut de largeur.
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled,
  loading = false,
  className,
  render,
  children,
  ...props
}: ButtonProps): React.ReactElement {
  const isDisabled = Boolean(disabled) || loading;

  return (
    <ButtonPrimitive
      aria-busy={loading || undefined}
      className={mergeClassName("econ-button", className)}
      data-loading={loading ? "" : undefined}
      data-size={size}
      data-variant={variant}
      disabled={isDisabled}
      render={
        render ?? (
          <motion.button
            transition={econSpring}
            whileTap={isDisabled ? undefined : { scale: 0.975 }}
          />
        )
      }
      {...props}
    >
      {loading ? (
        <>
          <span className="econ-button__label">{children}</span>
          <Spinner
            className="econ-button__spinner"
            label="Chargement en cours"
            size="sm"
          />
        </>
      ) : (
        children
      )}
    </ButtonPrimitive>
  );
}
