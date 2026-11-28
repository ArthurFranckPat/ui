"use client";

import { motion } from "motion/react";
import * as React from "react";
import { cn } from "../lib/cn";
import { econSpring } from "../lib/motion";

type SidebarContextValue = {
  collapsed: boolean;
  setCollapsed: (next: boolean) => void;
  toggle: () => void;
  indicatorId: string;
};

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function useSidebar(): SidebarContextValue {
  const ctx = React.useContext(SidebarContext);
  if (!ctx) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return ctx;
}

export type SidebarProviderProps = React.ComponentProps<"div"> & {
  defaultCollapsed?: boolean;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
};

export function SidebarProvider({
  defaultCollapsed = false,
  collapsed: controlled,
  onCollapsedChange,
  className,
  children,
  ...props
}: SidebarProviderProps): React.ReactElement {
  const [uncontrolled, setUncontrolled] = React.useState(defaultCollapsed);
  const indicatorId = React.useId();
  const collapsed = controlled ?? uncontrolled;

  const setCollapsed = React.useCallback(
    (next: boolean) => {
      if (controlled === undefined) setUncontrolled(next);
      onCollapsedChange?.(next);
    },
    [controlled, onCollapsedChange],
  );

  const toggle = React.useCallback(() => {
    setCollapsed(!collapsed);
  }, [collapsed, setCollapsed]);

  const value = React.useMemo(
    () => ({ collapsed, indicatorId, setCollapsed, toggle }),
    [collapsed, indicatorId, setCollapsed, toggle],
  );

  return (
    <SidebarContext.Provider value={value}>
      <div
        className={cn("econ-sidebar-layout", className)}
        data-collapsed={collapsed ? "" : undefined}
        data-slot="sidebar-provider"
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

export function Sidebar({
  className,
  children,
  ...props
}: React.ComponentProps<"aside">): React.ReactElement {
  const ctx = React.useContext(SidebarContext);
  const collapsed = ctx?.collapsed ?? false;

  return (
    <motion.aside
      animate={{ width: collapsed ? 56 : 236 }}
      className={cn("econ-sidebar", className)}
      data-collapsed={collapsed ? "" : undefined}
      data-slot="sidebar"
      initial={false}
      transition={econSpring}
      {...(props as React.ComponentProps<typeof motion.aside>)}
    >
      {children}
    </motion.aside>
  );
}

export function SidebarHeader({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-sidebar__header", className)}
      data-slot="sidebar-header"
      {...props}
    />
  );
}

export function SidebarContent({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-sidebar__content", className)}
      data-slot="sidebar-content"
      {...props}
    />
  );
}

export function SidebarFooter({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-sidebar__footer", className)}
      data-slot="sidebar-footer"
      {...props}
    />
  );
}

export function SidebarGroup({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-sidebar__group", className)}
      data-slot="sidebar-group"
      {...props}
    />
  );
}

export function SidebarGroupLabel({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("econ-sidebar__group-label", className)}
      data-slot="sidebar-group-label"
      {...props}
    />
  );
}

export function SidebarMenu({
  className,
  ...props
}: React.ComponentProps<"ul">): React.ReactElement {
  return (
    <ul
      className={cn("econ-sidebar__menu", className)}
      data-slot="sidebar-menu"
      {...props}
    />
  );
}

export function SidebarMenuItem({
  className,
  ...props
}: React.ComponentProps<"li">): React.ReactElement {
  return (
    <li
      className={cn("econ-sidebar__menu-item", className)}
      data-slot="sidebar-menu-item"
      {...props}
    />
  );
}

export type SidebarMenuButtonProps = React.ComponentProps<"button"> & {
  active?: boolean;
  badge?: React.ReactNode;
};

export function SidebarMenuButton({
  className,
  active = false,
  badge,
  children,
  type = "button",
  ...props
}: SidebarMenuButtonProps): React.ReactElement {
  const ctx = React.useContext(SidebarContext);
  const layoutId = ctx ? `econ-sidebar-active-${ctx.indicatorId}` : undefined;

  return (
    <button
      aria-current={active ? "page" : undefined}
      className={cn("econ-sidebar__button", className)}
      data-active={active ? "" : undefined}
      data-slot="sidebar-menu-button"
      type={type}
      {...props}
    >
      {active && layoutId ? (
        <motion.span
          aria-hidden="true"
          className="econ-sidebar__active-bar"
          layoutId={layoutId}
          transition={econSpring}
        />
      ) : null}
      <span className="econ-sidebar__button-label">{children}</span>
      {badge ? <span className="econ-sidebar__badge">{badge}</span> : null}
    </button>
  );
}

export function SidebarTrigger({
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<"button">): React.ReactElement {
  const ctx = React.useContext(SidebarContext);
  return (
    <button
      aria-label={
        ctx?.collapsed ? "Déplier le sommaire" : "Replier le sommaire"
      }
      className={cn("econ-button", className)}
      data-size="sm"
      data-slot="sidebar-trigger"
      data-variant="ghost"
      onClick={(event) => {
        ctx?.toggle();
        onClick?.(event);
      }}
      type="button"
      {...props}
    >
      {children ?? (ctx?.collapsed ? "→" : "←")}
    </button>
  );
}
