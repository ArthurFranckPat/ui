"use client";

import type React from "react";
import { useState } from "react";
import { cn } from "../lib/cn";
import { type TableModel, tableToCsv } from "../lib/table";
import { Button } from "./button";
import { DataTable } from "./data-table";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./tabs";

/**
 * Bascule Graphique / Tableau construite sur les onglets `@ui-sdk/react/tabs`
 * (indicateur rouge glissant, `hiddenUntilFound`, et copie CSV en un clic).
 */
export function ChartSwitch({
  chart,
  table,
  chartLabel = "Graphique",
  tableLabel = "Tableau",
  allowCopyCsv = true,
  toolbar,
  className,
}: {
  chart: React.ReactNode;
  table: TableModel;
  chartLabel?: string;
  tableLabel?: string;
  /** Affiche un bouton discret « Copier CSV » dans la barre de bascule. */
  allowCopyCsv?: boolean;
  toolbar?: React.ReactNode;
  className?: string;
}): React.ReactElement {
  const [copied, setCopied] = useState(false);

  const handleCopyCsv = async () => {
    const csv = tableToCsv(table);
    try {
      await navigator.clipboard?.writeText(csv);
    } catch {
      // Clipboard API peut être restreinte hors contexte sécurisé.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Tabs
      className={cn("econ-chartswitch", className)}
      defaultValue="chart"
      hiddenUntilFound
    >
      <div className="econ-chartswitch__bar">
        <TabsList>
          <TabsTab value="chart">{chartLabel}</TabsTab>
          <TabsTab value="table">{tableLabel}</TabsTab>
        </TabsList>
        <div
          style={{
            alignItems: "center",
            display: "inline-flex",
            gap: 8,
          }}
        >
          {allowCopyCsv ? (
            <Button onClick={handleCopyCsv} size="sm" variant="ghost">
              {copied ? "CSV copié ✓" : "Copier CSV"}
            </Button>
          ) : null}
          {toolbar}
        </div>
      </div>
      <TabsPanel value="chart">{chart}</TabsPanel>
      <TabsPanel value="table">
        <DataTable model={table} />
      </TabsPanel>
    </Tabs>
  );
}
