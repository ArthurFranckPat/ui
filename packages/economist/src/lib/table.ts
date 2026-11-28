export type TableColumn = {
  key: string;
  label: string;
  align?: "left" | "right";
  /** Autorise le tri interactif sur cette colonne (actif si `DataTable sortable`). */
  sortable?: boolean;
  /** Affiche une barre proportionnelle intégrée dans la cellule (style Guide 2017). */
  bar?: {
    max?: number;
    color?: string;
    valueKey?: string;
  };
};

export type TableRow = Record<string, string | number | undefined>;

export type TableModel = {
  caption?: string;
  columns: TableColumn[];
  rows: TableRow[];
};

function escapeCsvCell(value: string | number | undefined): string {
  const str = String(value ?? "");
  if (/[;"\n\r,]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/** Sérialise un `TableModel` en CSV UTF-8 (séparateur `;`, compatible Excel FR). */
export function tableToCsv(model: TableModel, separator = ";"): string {
  const header = model.columns
    .map((c) => escapeCsvCell(c.label))
    .join(separator);
  const body = model.rows.map((row) =>
    model.columns.map((c) => escapeCsvCell(row[c.key])).join(separator),
  );
  return [header, ...body].join("\n");
}
