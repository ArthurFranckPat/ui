# @coss/economist

Système de design éditorial inspiré de **The Economist**, construit sur les
primitives accessibles **`@ui-sdk/react`**, animé avec **`motion`** (`motion/react`),
et accompagné de visualisations SVG autonomes fidèles au guide visuel de la
rédaction (v1.2).

Aucune dépendance Tailwind ni bibliothèque de graphiques externe : CSS moderne
en couches (`@layer ui-sdk, econ-tokens, econ-base, econ-components, econ-charts`),
tokens `--econ-*` surchargeables sur `:root` ou sur un conteneur `.econ-theme`.

## Installation

```sh
bun add @coss/economist
```

```tsx
import "@coss/economist/styles.css";
import { Button, Figure, FigureTag, FigureTitle, LineChart } from "@coss/economist";
```

## Inventaire du design system (parité complète `@coss/ui`)

### Composants UI interactifs (`@ui-sdk/react` + `motion`)

| Module | Exports | Primitive `@ui-sdk/react` |
| --- | --- | --- |
| `accordion` | `Accordion`, `AccordionItem`, `AccordionHeader`, `AccordionTrigger`, `AccordionPanel` | `accordion` |
| `avatar` | `Avatar`, `AvatarImage`, `AvatarFallback` | `avatar` |
| `button` | `Button` (`primary`, `brand`, `outline`, `secondary`, `ghost`, `destructive`) | `button` |
| `calendar` | `Calendar*`, `DatePicker*` (mois, sélecteur, raccourcis) | `calendar`, `date-picker` |
| `collapsible` | `Collapsible`, `CollapsibleTrigger`, `CollapsiblePanel` | `collapsible` |
| `combobox` | `Combobox*` (filtres, chips) & `Autocomplete*` | `combobox`, `autocomplete` |
| `command` | `Command*`, `CommandDialog` (palette `⌘K`) | `command` |
| `dialog` | `Dialog*`, `AlertDialog*` (top-layer, filet supérieur rouge `#E3120B`) | `dialog`, `alert-dialog` |
| `drawer` | `Drawer*`, `SideSheet*` (feuille latérale / briefing éditorial) | `drawer` |
| `feedback` | `Separator`, `Progress`, `Meter`, `Pagination*`, `Timeline*`, `ToastRegion`, `Toaster`, `OverlayHost`, `toast` | `separator`, `progress`, `meter`, `pagination`, `timeline`, `toast`, `overlays` |
| `field` | `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldSet`, `FieldLegend`, `FieldGroup`, `Label` | `field`, `label` |
| `input` | `Input`, `InputGroup`, `InputClear`, `Textarea`, `NumberInput*` / `NumberField*` | `input`, `textarea`, `number-input` |
| `otp-field` | `OTPInput*` / `OTPField*` | `otp-input` |
| `overlays` | `Popover*`, `Tooltip*`, `Menu*`, `MenuSub*`, `ContextMenu*`, `HoverCard*` / `PreviewCard*` | `popover`, `tooltip`, `menu`, `hover-card` |
| `scroll-area` | `ScrollArea`, `ScrollAreaViewport`, `ScrollAreaContent`, `ScrollAreaScrollbar`, `ScrollAreaThumb`, `ScrollAreaCorner` | `scroll-area` |
| `segmented-control` | `SegmentedControl`, `SegmentedControlItem` | `segmented-control` |
| `select` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup*`, `SelectSeparator` | `select` |
| `selection` | `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Switch` | `checkbox`, `radio`, `switch` |
| `slider` | `Slider`, `SliderControl`, `SliderTrack`, `SliderIndicator`, `SliderThumb`, `SliderValue` | `slider` |
| `tabs` | `Tabs`, `TabsList` (`underline` / `boxed`), `TabsTab`, `TabsIndicator`, `TabsPanel` | `tabs` |
| `toggle` | `Toggle`, `ToggleGroup` | `toggle` |
| `toolbar` | `Toolbar`, `ToolbarButton`, `ToolbarLink`, `ToolbarGroup`, `ToolbarSeparator`, `ToolbarInput` | `toolbar` |

### Composants structurels & éditoriaux

| Module | Exports |
| --- | --- |
| `alert` | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction` |
| `badge` / `card` | `Badge`, `Kicker`, `NumberBlock`, `EditorialCallout`, `Card*` |
| `breadcrumb` | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` |
| `empty` | `Empty`, `EmptyMedia`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyContent` |
| `kbd` | `Kbd`, `KbdGroup` |
| `layout` | `Frame*`, `Group*`, `Form` |
| `loading` | `Skeleton`, `Spinner` |
| `sidebar` | `SidebarProvider`, `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarGroup*`, `SidebarMenu*`, `SidebarTrigger` |
| `table` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption` |

### Visualisations SVG & tableaux

| Module | Rôle |
| --- | --- |
| `figure` | `Figure`, `FigureTag`, `FigureHeader`, `FigureTitle`, `FigureSubtitle`, `FigureBody`, `FigureCaption`, `FigureMeta`, `FigureSource`, `FigureFootnote`, `FigureLegend`, `Sheet` |
| `line-chart` | Courbe multi-séries « Daily chart » (traits 2,5 px, étiquettes directes anti-collision, bandes grisées `*`, survol interactif) |
| `columns` | Colonnes simples ou appariées en SVG, zéro noir `#0C0C0C`, négatifs en `#DB444B`, axe à droite |
| `bar-rows` | Barres horizontales en SVG avec axe des valeurs en haut, grille verticale, surbrillance cyan |
| `histogram` | Distribution par classes en SVG + lignes pointillées verticales (médiane, moyenne, P90) |
| `dumbbell` | Haltères en SVG avec axe en haut, grille verticale, connecteur `#B7C6CF` et lecture `départ → arrivée` |
| `stacked-bars` | Barres empilées 100 % ou absolues sans dérive d’arrondi, contraste texte WCAG automatique |
| `data-table` | Tableau typographique responsive (`role="region"`, `tabIndex={0}`), zébrage et barres intégrées dans les cellules |
| `kpi` | `KpiRow`, `Kpi` (filet supérieur, valeur tabulaire, delta et tendance) |
| `chart-switch` | Bascule Graphique / Tableau sur `Tabs` avec `hiddenUntilFound` |

## Vérification

```sh
bun test ./packages/economist/test/components/economist.dom.tsx
bunx tsc --noEmit -p packages/economist
```

Démo complète dans `apps/examples/economist` (`bun dev`, port 4003).
