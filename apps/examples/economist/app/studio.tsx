"use client";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  Badge,
  BarRows,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChartSwitch,
  Checkbox,
  CheckboxGroup,
  Columns,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  contrastingInk,
  DataTable,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Dumbbell,
  delayRamp,
  EconomistMotionProvider,
  EditorialCallout,
  equalLuminanceRamps,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Figure,
  FigureBody,
  FigureCaption,
  FigureFootnote,
  FigureHeader,
  FigureLegend,
  FigureMeta,
  FigureSource,
  FigureSubtitle,
  FigureTag,
  FigureTitle,
  formatCount,
  formatDays,
  formatPercent,
  Histogram,
  Input,
  InputClear,
  InputGroup,
  Kbd,
  KbdGroup,
  Kicker,
  Kpi,
  KpiRow,
  Label,
  LineChart,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
  Meter,
  NumberBlock,
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  OverlayHost,
  Pagination,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  Progress,
  palette,
  Radio,
  RadioGroup,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
  StackedBars,
  Switch,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Textarea,
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
  Toaster,
  Toggle,
  ToggleGroup,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  toast,
} from "@coss/economist";
import { useEffect, useState } from "react";
import { ComponentsParityCatalog } from "./components-catalog";
import {
  croissanceAnnuelle,
  delaisParFamille,
  distributionRetards,
  ecartPromesse,
  jalonsRevue,
  kpisByScope,
  otdMoisLabels,
  otdSeriesByScope,
  retardsParClient,
  type ScopeKey,
  tableauFamilles,
} from "./data";

const pct1 = (v: number) => formatPercent(v, { decimals: 1 });
const pct0 = (v: number) => formatPercent(v, { decimals: 0 });

const brandTokens = [
  {
    hex: palette.brand,
    name: "Econ Red",
    role: "Tag, filet, rubrique (jamais série)",
  },
  {
    hex: palette.ink,
    name: "Ink",
    role: "Titres, règle zéro, encre principale",
  },
  {
    hex: palette.body,
    name: "Editorial Body",
    role: "Texte courant éditorial",
  },
  {
    hex: palette.text,
    name: "Slate Text",
    role: "Axes, étiquettes, sous-titres",
  },
  {
    hex: palette.grid,
    name: "Grid",
    role: "Grilles fines, connecteurs, bordures",
  },
  {
    hex: palette.box,
    name: "Highlight Box",
    role: "Panneaux, fonds d’encadrés",
  },
  {
    hex: palette.newsprint,
    name: "Newsprint",
    role: "Fond de page éditorial chaud",
  },
  { hex: palette.paper, name: "Paper", role: "Surface des figures et cartes" },
];

const seriesTokens = [
  { hex: palette.blue, name: "1 · Blue", role: "Série principale / à l’heure" },
  {
    hex: palette.cyan,
    name: "2 · Cyan",
    role: "Série secondaire / surbrillance",
  },
  { hex: palette.green, name: "3 · Green", role: "Série 3 / optimum" },
  { hex: palette.yellow, name: "4 · Yellow", role: "Série 4 / vigilance" },
  { hex: palette.olive, name: "5 · Olive", role: "Série 5" },
  { hex: palette.purple, name: "6 · Purple", role: "Série 6" },
  { hex: palette.red, name: "Series Red", role: "Retards, négatifs, alerte" },
  { hex: palette.grey, name: "Other Grey", role: "Autres / non expédié" },
];

export function EconomistStudio() {
  const [scope, setScope] = useState<ScopeKey>("tous");
  const [horizon, setHorizon] = useState<"6" | "11">("11");
  const [showBarValues, setShowBarValues] = useState(false);
  const [threshold, setThreshold] = useState<number[]>([90]);
  const [currentPage, setCurrentPage] = useState(2);
  const [showGridMenu, setShowGridMenu] = useState(true);
  const [noteEmail, setNoteEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [activeTab, setActiveTab] = useState("edition");
  const [darkMode, setDarkMode] = useState(false);
  const [globalCommandOpen, setGlobalCommandOpen] = useState(false);
  const [highlightedColumnSeries, setHighlightedColumnSeries] = useState<
    string | null
  >(null);
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.dataset.theme = "dark";
    } else {
      delete root.dataset.theme;
    }
  }, [darkMode]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setGlobalCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const sliceStart = horizon === "6" ? 5 : 0;
  const activeLabels = otdMoisLabels.slice(sliceStart);
  const activeSeries = otdSeriesByScope[scope];
  const demandeeSlice = activeSeries.demandee.slice(sliceStart);
  const accepteeSlice = activeSeries.acceptee.slice(sliceStart);
  const objectifSlice = activeSeries.objectif.slice(sliceStart);

  const columnsData = activeLabels.map((label, i) => ({
    label,
    values: [demandeeSlice[i] ?? 0, accepteeSlice[i] ?? 0],
  }));

  const copyToken = (name: string, hex: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => undefined);
    }
    toast.success(`${name} copié`, {
      description: `Valeur hexadécimale ${hex.toUpperCase()} prête à coller.`,
    });
  };

  const handleDispatch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!noteEmail.includes("@")) {
      setEmailError("Renseignez une adresse professionnelle valide.");
      return;
    }
    setEmailError("");
    toast.success("Note diffusée au comité", {
      description: `Synthèse envoyée à ${noteEmail}.`,
    });
    setNoteEmail("");
  };

  return (
    <EconomistMotionProvider>
      <OverlayHost />
      <Toaster />

      {/* =================================================================
          MASTHEAD ÉDITORIAL
         ================================================================= */}
      <header className="masthead">
        <div className="masthead__inner">
          <div className="masthead__top">
            <div className="masthead__brand">
              <span className="masthead__flag">
                <span>The</span>
                <span>Economist</span>
              </span>
              <div className="masthead__meta">
                <span className="masthead__edition">
                  Design System · @coss/economist · @ui-sdk/react
                </span>
                <p className="masthead__subtitle">
                  Bibliothèque complète de composants UI accessibles et de
                  visualisations SVG fidèles au guide visuel de la rédaction.
                </p>
              </div>
            </div>

            <div className="masthead__actions">
              <Button
                onClick={() => setGlobalCommandOpen(true)}
                size="sm"
                variant="outline"
              >
                <span>Rechercher…</span>
                <KbdGroup>
                  <Kbd>⌘</Kbd>
                  <Kbd>K</Kbd>
                </KbdGroup>
              </Button>

              <Button
                aria-pressed={darkMode}
                onClick={() => setDarkMode((prev) => !prev)}
                size="sm"
                variant="outline"
              >
                {darkMode ? "☀ Mode clair" : "☾ Mode sombre"}
              </Button>

              <Menu>
                <MenuTrigger
                  className="econ-button"
                  data-size="sm"
                  data-variant="outline"
                >
                  Actions éditoriales ▾
                </MenuTrigger>
                <MenuContent align="end">
                  <MenuGroup>
                    <MenuGroupLabel>Édition</MenuGroupLabel>
                    <MenuItem
                      onSelect={() =>
                        toast.info("Export CSV préparé", {
                          description: "981 lignes jugées · encodage UTF-8.",
                        })
                      }
                    >
                      Exporter les données CSV
                      <MenuShortcut>⌘E</MenuShortcut>
                    </MenuItem>
                    <MenuCheckboxItem
                      checked={showGridMenu}
                      onCheckedChange={setShowGridMenu}
                      value="show-grid"
                    >
                      Afficher la grille de lecture
                    </MenuCheckboxItem>
                  </MenuGroup>
                  <MenuSeparator />
                  <MenuItem
                    destructive
                    onSelect={() =>
                      toast.error("Verrouillage éditorial requis", {
                        description:
                          "La réinitialisation du mois clos est protégée.",
                      })
                    }
                  >
                    Réinitialiser la maquette
                  </MenuItem>
                </MenuContent>
              </Menu>

              <Drawer side="right">
                <DrawerTrigger
                  className="econ-button"
                  data-size="sm"
                  data-variant="primary"
                >
                  Note de cadrage
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <Kicker rule>Briefing éditorial</Kicker>
                    <DrawerTitle>
                      Pourquoi cette grammaire graphique fonctionne
                    </DrawerTitle>
                    <DrawerDescription>
                      Chaque composant UI et chaque graphique obéit aux mêmes
                      règles : autorité typographique, filets noirs précis,
                      rouge réservé aux repères et zéro décoration superflue.
                    </DrawerDescription>
                  </DrawerHeader>

                  <Separator variant="hairline" />

                  <EditorialCallout
                    title="Règle cardinale du rouge #E3120B"
                    tone="brand"
                  >
                    Le rouge de marque sert exclusivement au tag, aux filets
                    éditoriaux, à l’indicateur d’onglet actif et aux actions
                    majeures. Les séries de données utilisent bleu, cyan, vert,
                    jaune, olive et violet.
                  </EditorialCallout>

                  <Timeline aria-label="Jalons de la revue">
                    {jalonsRevue.map((item) => (
                      <TimelineItem key={item.title} status={item.status}>
                        <TimelineMarker />
                        <TimelineConnector />
                        <TimelineTitle>{item.title}</TimelineTitle>
                        <TimelineTime>{item.time}</TimelineTime>
                        <TimelineDescription>
                          {item.description}
                        </TimelineDescription>
                      </TimelineItem>
                    ))}
                  </Timeline>

                  <DrawerFooter>
                    <DrawerClose
                      className="econ-button"
                      data-size="md"
                      data-variant="outline"
                    >
                      Fermer
                    </DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            </div>
          </div>

          <div className="masthead__hero">
            <div>
              <Kicker rule>Graphic Detail &amp; Interface System</Kicker>
              <h1 className="masthead__headline">
                La rigueur de la presse data, portée par ui-sdk
              </h1>
            </div>
            <p className="masthead__deck">
              Vingt-neuf composants assemblables : boutons, formulaires, menus,
              modales top-layer, tiroirs, chronologies et sept primitives de
              dataviz SVG accessibles, construits sur <code>@ui-sdk/react</code>{" "}
              sans dépendance de tracé externe.
            </p>
          </div>
        </div>
      </header>

      {/* =================================================================
          STUDIO INTERACTIF (4 CHAPITRES PAR ONGLETS @UI-SDK/REACT)
         ================================================================= */}
      <main className="studio">
        <Tabs
          onValueChange={(v) => {
            if (v) {
              setActiveTab(v);
            }
          }}
          value={activeTab}
        >
          <div className="studio__nav">
            <TabsList>
              <TabsTab value="edition">
                <NumberBlock tone="brand">1</NumberBlock>
                Édition « Graphic Detail »
              </TabsTab>
              <TabsTab value="components">
                <NumberBlock tone="ink">2</NumberBlock>
                Composants UI (@ui-sdk/react)
              </TabsTab>
              <TabsTab value="dataviz">
                <NumberBlock>3</NumberBlock>
                Catalogue Data Viz
              </TabsTab>
              <TabsTab value="foundations">
                <NumberBlock>4</NumberBlock>
                Fondations &amp; Tokens
              </TabsTab>
            </TabsList>
          </div>

          {/* ---------------------------------------------------------------
              ONGLET 1 : ÉDITION COMPLÈTE « GRAPHIC DETAIL »
             --------------------------------------------------------------- */}
          <TabsPanel value="edition">
            <div className="section-stack">
              {/* Barre de pilotage interactive (Select + SegmentedControl + Switch) */}
              <div className="control-bar">
                <div className="control-bar__group">
                  <Select
                    onValueChange={(value) => {
                      if (
                        value === "tous" ||
                        value === "france" ||
                        value === "export"
                      ) {
                        setScope(value);
                      }
                    }}
                    value={scope}
                  >
                    <SelectTrigger aria-label="Périmètre géographique">
                      <SelectValue placeholder="Périmètre" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tous">
                        Tous marchés (981 lignes)
                      </SelectItem>
                      <SelectItem value="france">
                        France (639 lignes)
                      </SelectItem>
                      <SelectItem value="export">
                        Export (342 lignes)
                      </SelectItem>
                    </SelectContent>
                  </Select>

                  <SegmentedControl
                    aria-label="Horizon temporel"
                    onValueChange={(v) => {
                      if (v === "6" || v === "11") {
                        setHorizon(v);
                      }
                    }}
                    value={horizon}
                  >
                    <SegmentedControlItem value="6">
                      6 derniers mois
                    </SegmentedControlItem>
                    <SegmentedControlItem value="11">
                      Année 2026 (11 mois)
                    </SegmentedControlItem>
                  </SegmentedControl>
                </div>

                <div className="control-bar__group">
                  <Label>
                    <Switch
                      checked={showBarValues}
                      onCheckedChange={setShowBarValues}
                    />
                    Étiquettes sur les barres
                  </Label>
                  <Badge tone="blue">Novembre 2026 clos</Badge>
                </div>
              </div>

              {/* Bandeau KPI */}
              <section className="paper" style={{ padding: "24px 28px" }}>
                <KpiRow>
                  {kpisByScope[scope].map((kpi) => (
                    <Kpi
                      accent={kpi.accent}
                      delta={kpi.delta}
                      key={kpi.label}
                      label={kpi.label}
                      note={kpi.note}
                      tooltip={kpi.tooltip}
                      trend={kpi.trend}
                      value={kpi.value}
                    />
                  ))}
                </KpiRow>
              </section>

              {/* Figure vedette pleine largeur : Daily Chart (LineChart) */}
              <section className="paper" style={{ padding: "32px 36px" }}>
                <Figure>
                  <FigureTag />
                  <FigureHeader>
                    <FigureTitle size="l">
                      La promesse tient de nouveau, après le trou d’air estival
                    </FigureTitle>
                    <FigureSubtitle>
                      Taux de service clients (OTD) mensuel, en % des lignes
                      jugées · périmètre «{" "}
                      {scope === "tous"
                        ? "Tous marchés"
                        : scope === "france"
                          ? "France"
                          : "Export"}
                      » · passez la souris sur la courbe pour lire chaque mois
                    </FigureSubtitle>
                  </FigureHeader>
                  <FigureBody>
                    <ChartSwitch
                      chart={
                        <LineChart
                          bands={
                            horizon === "11"
                              ? [
                                  {
                                    fromIndex: 5,
                                    label: "*Tensions été",
                                    toIndex: 7,
                                  },
                                ]
                              : []
                          }
                          formatTick={pct0}
                          formatValue={pct1}
                          height={285}
                          includeZero={false}
                          labels={activeLabels}
                          max={96}
                          min={75}
                          series={[
                            {
                              color: palette.blue,
                              label: "Demandée",
                              values: demandeeSlice,
                            },
                            {
                              color: palette.cyan,
                              label: "Acceptée",
                              values: accepteeSlice,
                            },
                            {
                              color: palette.grey,
                              dashed: true,
                              label: "Objectif",
                              values: objectifSlice,
                            },
                          ]}
                          unit="%"
                          width={960}
                        />
                      }
                      table={{
                        caption: "OTD mensuel — date demandée vs acceptée",
                        columns: [
                          { key: "mois", label: "Mois" },
                          {
                            align: "right",
                            key: "demandee",
                            label: "Date demandée",
                          },
                          {
                            align: "right",
                            key: "acceptee",
                            label: "Date acceptée",
                          },
                          {
                            align: "right",
                            key: "ecart",
                            label: "Écart",
                          },
                        ],
                        rows: activeLabels.map((mois, idx) => {
                          const d = demandeeSlice[idx] ?? 0;
                          const a = accepteeSlice[idx] ?? 0;
                          return {
                            acceptee: pct1(a),
                            demandee: pct1(d),
                            ecart: formatPercent(d - a, {
                              decimals: 1,
                              signed: true,
                            }),
                            mois,
                          };
                        }),
                      }}
                      toolbar={
                        <Tooltip>
                          <TooltipTrigger
                            className="econ-button"
                            data-size="sm"
                            data-variant="ghost"
                          >
                            Méthode ⓘ
                          </TooltipTrigger>
                          <TooltipContent>
                            Une ligne est à l’heure si expédiée au plus tard à
                            la date demandée (tolérance 0 jour).
                          </TooltipContent>
                        </Tooltip>
                      }
                    />
                  </FigureBody>
                  <FigureCaption>
                    <p>
                      L’écart entre date demandée et date acceptée se resserre
                      depuis septembre : les confirmations commerciales collent
                      davantage à la capacité réelle d’expédition.
                    </p>
                    <FigureMeta>
                      <FigureSource>
                        Source : données factices inspirées de la revue clients
                        Sage X3
                      </FigureSource>
                      <FigureFootnote>
                        *Fermetures fournisseurs et congés d’été (juin–août)
                      </FigureFootnote>
                    </FigureMeta>
                  </FigureCaption>
                </Figure>
              </section>

              {/* Planche 2 colonnes : 4 graphiques SVG + barres empilées + tableau barres intégrées */}
              <section className="paper">
                <Sheet columns={2}>
                  {/* 1. Colonnes appariées */}
                  <Figure>
                    <FigureTag />
                    <FigureHeader>
                      <FigureTitle>Où la promesse tient encore</FigureTitle>
                      <FigureSubtitle>
                        OTD clients par mois, en % des lignes jugées · barres à
                        partir de zéro
                      </FigureSubtitle>
                      <FigureLegend
                        activeLabel={highlightedColumnSeries}
                        items={[
                          { color: palette.blue, label: "Date demandée" },
                          { color: palette.cyan, label: "Date acceptée" },
                        ]}
                        onHighlight={setHighlightedColumnSeries}
                      />
                    </FigureHeader>
                    <FigureBody>
                      <Columns
                        data={columnsData}
                        formatTick={pct0}
                        formatValue={pct1}
                        highlightedSeries={highlightedColumnSeries}
                        max={100}
                        series={[
                          { label: "Date demandée" },
                          { label: "Date acceptée" },
                        ]}
                        showValues={showBarValues ? true : "auto"}
                        ticks={4}
                        unit="%"
                      />
                    </FigureBody>
                    <FigureCaption>
                      <p>
                        En échelle complète (zéro inclus), la progression reste
                        régulière sans exagérer les variations mensuelles.
                      </p>
                      <FigureSource>
                        Source : revue clients · données factices
                      </FigureSource>
                    </FigureCaption>
                  </Figure>

                  {/* 2. Barres horizontales (axe en haut, surbrillance cyan) */}
                  <Figure>
                    <FigureTag />
                    <FigureHeader>
                      <FigureTitle>Huit clients font le retard</FigureTitle>
                      <FigureSubtitle>
                        Retard moyen des lignes livrées en retard, en jours ·
                        clients à au moins trois lignes en retard
                      </FigureSubtitle>
                    </FigureHeader>
                    <FigureBody>
                      <BarRows
                        data={retardsParClient}
                        formatTick={(v) => `${v}`}
                        formatValue={(v) => formatDays(v, true)}
                        labelWidth={132}
                        max={8}
                        unit="jours"
                      />
                    </FigureBody>
                    <FigureCaption>
                      <p>
                        <strong>Groupe Axion</strong> (en cyan) et Sodimetal
                        concentrent 14 des 73 lignes en retard, avec un OTD
                        inférieur à 82 %.
                      </p>
                      <FigureSource>
                        Source : revue clients · données factices
                      </FigureSource>
                    </FigureCaption>
                  </Figure>

                  {/* 3. Distribution / Histogramme */}
                  <Figure>
                    <FigureTag />
                    <FigureHeader>
                      <FigureTitle>
                        La queue est courte, mais elle coûte cher
                      </FigureTitle>
                      <FigureSubtitle>
                        Distribution des 73 lignes livrées en retard par classe
                        de jours · novembre 2026
                      </FigureSubtitle>
                    </FigureHeader>
                    <FigureBody>
                      <Histogram
                        bins={distributionRetards}
                        formatValue={(v) => formatCount(v)}
                        markers={[
                          { label: "Médiane 4 j", tone: "ink", value: 4 },
                          { label: "Moyenne 5,9 j", tone: "brand", value: 6 },
                          {
                            label: "9 sur 10 ≤ 21 j",
                            tone: "brand",
                            value: 20,
                          },
                        ]}
                      />
                    </FigureBody>
                    <FigureCaption>
                      <p>
                        58 % des retards durent une semaine ou moins, mais les
                        trois lignes au-delà de 30 jours pèsent 22 % des jours
                        de retard.
                      </p>
                      <FigureSource>
                        Source : revue clients · données factices
                      </FigureSource>
                    </FigureCaption>
                  </Figure>

                  {/* 4. Dumbbell */}
                  <Figure>
                    <FigureTag />
                    <FigureHeader>
                      <FigureTitle>
                        Le délai promis n’est pas le délai réel
                      </FigureTitle>
                      <FigureSubtitle>
                        Délai commande → date demandée et commande → expédition,
                        en jours · cinq familles clés
                      </FigureSubtitle>
                      <FigureLegend
                        items={[
                          {
                            color: palette.cyan,
                            label: "Délai promis",
                            shape: "dot",
                          },
                          {
                            color: palette.blue,
                            label: "Délai réel",
                            shape: "dot",
                          },
                        ]}
                      />
                    </FigureHeader>
                    <FigureBody>
                      <Dumbbell
                        colors={[palette.cyan, palette.blue]}
                        data={delaisParFamille}
                        formatTick={(v) => `${v}`}
                        formatValue={(v) => formatDays(v, true)}
                        fromLabel="Promis"
                        labelWidth={102}
                        max={80}
                        toLabel="Réel"
                        unit="jours"
                      />
                    </FigureBody>
                    <FigureCaption>
                      <p>
                        La famille VAM 3/4 promet 12 jours et en prend 69 : cinq
                        lignes seulement, mais l’essentiel du dérapage mensuel.
                      </p>
                      <FigureSource>
                        Source : revue clients · données factices
                      </FigureSource>
                    </FigureCaption>
                  </Figure>

                  {/* 5. Barres empilées 100 % (contraste WCAG automatique) */}
                  <Figure>
                    <FigureTag />
                    <FigureHeader>
                      <FigureTitle>Ce qui manque au rendez-vous</FigureTitle>
                      <FigureSubtitle>
                        Répartition à 100 % des lignes jugées sur trois mois
                        glissants
                      </FigureSubtitle>
                      <FigureLegend
                        items={[
                          { color: palette.blue, label: "À l’heure" },
                          {
                            color: delayRamp[1] ?? palette.red,
                            label: "1–7 j",
                          },
                          {
                            color: delayRamp[4] ?? palette.red,
                            label: "8–30 j",
                          },
                          {
                            color: delayRamp[7] ?? palette.red,
                            label: "> 30 j",
                          },
                          { color: palette.grey, label: "Non expédié" },
                        ]}
                      />
                    </FigureHeader>
                    <FigureBody>
                      <StackedBars
                        data={ecartPromesse}
                        labelWidth={112}
                        segments={[
                          {
                            color: palette.blue,
                            key: "heure",
                            label: "À l’heure",
                          },
                          {
                            color: delayRamp[1] ?? palette.red,
                            key: "j1_7",
                            label: "1–7 j",
                          },
                          {
                            color: delayRamp[4] ?? palette.red,
                            key: "j8_30",
                            label: "8–30 j",
                          },
                          {
                            color: delayRamp[7] ?? palette.red,
                            key: "j30",
                            label: "> 30 j",
                          },
                          {
                            color: palette.grey,
                            key: "nonExpedie",
                            label: "Non expédié",
                          },
                        ]}
                      />
                    </FigureBody>
                    <FigureCaption>
                      <p>
                        Chaque segment calcule automatiquement son contraste
                        d’encre (blanc sur foncé, noir sur clair) et le dernier
                        absorbe le reste exact sans dérive d’arrondi.
                      </p>
                      <FigureSource>
                        Source : revue clients · données factices
                      </FigureSource>
                    </FigureCaption>
                  </Figure>

                  {/* 6. Tableau typographique avec barres intégrées (Guide 2017) */}
                  <Figure>
                    <FigureTag />
                    <FigureHeader>
                      <FigureTitle>
                        Poids des familles dans le retard cumulé
                      </FigureTitle>
                      <FigureSubtitle>
                        Tableau typographique avec barres proportionnelles
                        intégrées (modèle Guide 2017)
                      </FigureSubtitle>
                    </FigureHeader>
                    <FigureBody>
                      <DataTable model={tableauFamilles} />
                    </FigureBody>
                    <FigureCaption>
                      <p>
                        Le tri par jours cumulés fait immédiatement remonter les
                        familles à faible volume mais très fort décalage.
                      </p>
                      <FigureSource>
                        Source : revue clients · données factices
                      </FigureSource>
                    </FigureCaption>
                  </Figure>
                </Sheet>
              </section>
            </div>
          </TabsPanel>

          {/* ---------------------------------------------------------------
              ONGLET 2 : COMPOSANTS UI (@UI-SDK/REACT)
             --------------------------------------------------------------- */}
          <TabsPanel value="components">
            <div className="section-stack">
              <div className="grid-2">
                {/* Actions & Toggles */}
                <Card variant="accent">
                  <CardHeader>
                    <Kicker>Actions &amp; Contrôles</Kicker>
                    <CardTitle>Boutons, Toggles et Segments</CardTitle>
                    <CardDescription>
                      Primitives <code>@ui-sdk/react/button</code>,{" "}
                      <code>toggle</code> et <code>segmented-control</code>.
                      Focus visible net, coins vifs 2 px.
                    </CardDescription>
                  </CardHeader>
                  <CardBody>
                    <div className="demo-row">
                      <Button variant="primary">Publier l’édition</Button>
                      <Button variant="brand">Action de marque</Button>
                      <Button variant="outline">Comparer</Button>
                      <Button variant="secondary">Archiver</Button>
                      <Button variant="ghost">Annuler</Button>
                      <Button variant="destructive">Supprimer</Button>
                    </div>
                    <Separator />
                    <div className="demo-row">
                      <Button size="sm" variant="outline">
                        Petit
                      </Button>
                      <Button size="md" variant="outline">
                        Standard
                      </Button>
                      <Button size="lg" variant="outline">
                        Large
                      </Button>
                      <Button disabled variant="primary">
                        Désactivé
                      </Button>
                      <Button
                        loading={isPublishing}
                        onClick={() => {
                          setIsPublishing(true);
                          window.setTimeout(() => {
                            setIsPublishing(false);
                            toast.success("Édition publiée");
                          }, 1200);
                        }}
                        variant="brand"
                      >
                        {isPublishing ? "Publication…" : "Tester loading"}
                      </Button>
                    </div>
                    <Separator />
                    <div className="demo-row">
                      <ToggleGroup
                        aria-label="Affichage des séries"
                        defaultValue={["demandee"]}
                      >
                        <Toggle value="demandee">Demandée</Toggle>
                        <Toggle value="acceptee">Acceptée</Toggle>
                        <Toggle value="objectif">Objectif</Toggle>
                      </ToggleGroup>

                      <SegmentedControl aria-label="Unité" defaultValue="pct">
                        <SegmentedControlItem value="pct">
                          %
                        </SegmentedControlItem>
                        <SegmentedControlItem value="lignes">
                          Lignes
                        </SegmentedControlItem>
                        <SegmentedControlItem value="jours">
                          Jours
                        </SegmentedControlItem>
                      </SegmentedControl>
                    </div>
                  </CardBody>
                </Card>

                {/* Superpositions top-layer */}
                <Card variant="boxed">
                  <CardHeader>
                    <Kicker>Couche supérieure (Top-Layer)</Kicker>
                    <CardTitle>Dialog, AlertDialog, Popover, Toast</CardTitle>
                    <CardDescription>
                      Transitions top-layer modernes (
                      <code>@starting-style</code> + <code>overlay</code>) sans
                      portail DOM manuel.
                    </CardDescription>
                  </CardHeader>
                  <CardBody>
                    <div className="demo-row">
                      <Dialog>
                        <DialogTrigger
                          className="econ-button"
                          data-size="md"
                          data-variant="primary"
                        >
                          Ouvrir un Dialog
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <Kicker rule>Publication comité</Kicker>
                            <DialogTitle>
                              Valider la planche novembre 2026
                            </DialogTitle>
                            <DialogDescription>
                              Les six figures et leurs tableaux accessibles
                              seront figés pour diffusion au comité mensuel.
                            </DialogDescription>
                          </DialogHeader>
                          <EditorialCallout tone="info">
                            981 lignes jugées · écart contrôlé à 0,0 % contre le
                            journal des expéditions.
                          </EditorialCallout>
                          <DialogFooter>
                            <DialogClose
                              className="econ-button"
                              data-size="md"
                              data-variant="outline"
                            >
                              Revenir
                            </DialogClose>
                            <DialogClose
                              className="econ-button"
                              data-size="md"
                              data-variant="brand"
                              onClick={() => toast.success("Planche validée")}
                            >
                              Confirmer &amp; figer
                            </DialogClose>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      <AlertDialog>
                        <AlertDialogTrigger
                          className="econ-button"
                          data-size="md"
                          data-variant="destructive"
                        >
                          AlertDialog critique
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <DialogHeader>
                            <Kicker>Confirmation requise</Kicker>
                            <AlertDialogTitle>
                              Écarter les lignes non expédiées ?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              Cette action exclut les 16 lignes en reliquat du
                              calcul d’OTD. Elle peut être annulée depuis les
                              paramètres de périmètre.
                            </AlertDialogDescription>
                          </DialogHeader>
                          <DialogFooter>
                            <AlertDialogClose
                              className="econ-button"
                              data-size="md"
                              data-variant="outline"
                            >
                              Conserver
                            </AlertDialogClose>
                            <AlertDialogClose
                              className="econ-button"
                              data-size="md"
                              data-variant="brand"
                              onClick={() => toast.warning("16 lignes exclues")}
                            >
                              Exclure du calcul
                            </AlertDialogClose>
                          </DialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>

                      <Popover>
                        <PopoverTrigger
                          className="econ-button"
                          data-size="md"
                          data-variant="outline"
                        >
                          Popover source
                        </PopoverTrigger>
                        <PopoverContent>
                          <PopoverTitle>Traçabilité des chiffres</PopoverTitle>
                          <PopoverDescription>
                            Calculé sur les lignes closes entre le 1er et le 30
                            novembre 2026, hors catégories techniques X/Z.
                          </PopoverDescription>
                          <PopoverClose
                            className="econ-button"
                            data-size="sm"
                            data-variant="secondary"
                          >
                            Compris
                          </PopoverClose>
                        </PopoverContent>
                      </Popover>
                    </div>

                    <Separator />

                    <div className="demo-row">
                      <Button
                        onClick={() =>
                          toast.info("Mise à jour disponible", {
                            description: "Nouvelle extraction prête à 11:30.",
                          })
                        }
                        size="sm"
                        variant="outline"
                      >
                        Toast info
                      </Button>
                      <Button
                        onClick={() =>
                          toast.success("Charte conforme", {
                            description:
                              "Contraste WCAG AA vérifié sur 100 % des barres.",
                          })
                        }
                        size="sm"
                        variant="outline"
                      >
                        Toast succès
                      </Button>
                      <Button
                        onClick={() =>
                          toast.warning("Seuil OTD frôlé", {
                            description: "Export à 89,4 % pour cible 90 %.",
                          })
                        }
                        size="sm"
                        variant="outline"
                      >
                        Toast vigilance
                      </Button>
                      <Button
                        onClick={() =>
                          toast.error("Retard critique VAM 3/4", {
                            action: {
                              label: "Voir les 5 lignes",
                              onAction: () =>
                                toast.info("Filtre VAM 3/4 appliqué"),
                            },
                            description: "5 lignes dépassent 60 jours.",
                          })
                        }
                        size="sm"
                        variant="outline"
                      >
                        Toast alerte + action
                      </Button>
                    </div>
                  </CardBody>
                </Card>

                {/* Formulaire complet */}
                <Card variant="boxed">
                  <CardHeader>
                    <Kicker>Formulaires &amp; Validation</Kicker>
                    <CardTitle>
                      Field, Input, Select, NumberInput, Slider
                    </CardTitle>
                    <CardDescription>
                      Association automatique label / description / erreur par{" "}
                      <code>@ui-sdk/react/field</code>.
                    </CardDescription>
                  </CardHeader>
                  <CardBody>
                    <form
                      className="econ-field-group"
                      noValidate
                      onSubmit={handleDispatch}
                    >
                      <Field invalid={Boolean(emailError) || undefined}>
                        <FieldLabel>Destinataire de la note</FieldLabel>
                        <InputGroup>
                          <Input
                            onValueChange={(v) => {
                              setNoteEmail(v);
                              if (emailError) {
                                setEmailError("");
                              }
                            }}
                            placeholder="redaction@economist-demo.fr"
                            type="email"
                            value={noteEmail}
                          />
                          {noteEmail ? <InputClear /> : null}
                        </InputGroup>
                        <FieldDescription>
                          Reçoit le PDF de la planche et le fichier CSV.
                        </FieldDescription>
                        {emailError ? (
                          <FieldError>{emailError}</FieldError>
                        ) : null}
                      </Field>

                      <div className="demo-row" style={{ alignItems: "end" }}>
                        <Field>
                          <FieldLabel>Seuil minimal (lignes)</FieldLabel>
                          <NumberInput defaultValue={3} max={50} min={1}>
                            <NumberInputGroup>
                              <NumberInputDecrement />
                              <NumberInputControl />
                              <NumberInputIncrement />
                            </NumberInputGroup>
                          </NumberInput>
                        </Field>

                        <Field style={{ flex: 1, minWidth: 180 }}>
                          <Slider
                            max={100}
                            min={70}
                            onValueChange={(next) =>
                              setThreshold(Array.isArray(next) ? next : [next])
                            }
                            value={threshold}
                          >
                            <div className="econ-slider__header">
                              <FieldLabel>Cible OTD</FieldLabel>
                              <SliderValue>
                                {`${threshold[0] ?? 90}\u00a0%`}
                              </SliderValue>
                            </div>
                            <SliderControl>
                              <SliderTrack>
                                <SliderIndicator />
                                <SliderThumb aria-label="Cible OTD" />
                              </SliderTrack>
                            </SliderControl>
                          </Slider>
                        </Field>
                      </div>

                      <Field>
                        <FieldLabel>Commentaire de comité</FieldLabel>
                        <Textarea placeholder="Résumez le fait saillant en deux phrases chiffrées…" />
                      </Field>

                      <div className="demo-row">
                        <Button type="submit" variant="primary">
                          Diffuser la synthèse
                        </Button>
                        <Button
                          onClick={() => {
                            setNoteEmail("invalide");
                            setEmailError(
                              "Renseignez une adresse professionnelle valide.",
                            );
                          }}
                          type="button"
                          variant="ghost"
                        >
                          Simuler une erreur
                        </Button>
                      </div>
                    </form>
                  </CardBody>
                </Card>

                {/* Sélection, Jauge, Accordéon, Pagination */}
                <Card variant="boxed">
                  <CardHeader>
                    <Kicker>Sélection, Jauges &amp; Navigation</Kicker>
                    <CardTitle>
                      Checkbox, Radio, Progress, Meter, Accordion
                    </CardTitle>
                    <CardDescription>
                      Toutes les interactions clavier (flèches, Espace, Origine,
                      Fin) sont gérées par <code>@ui-sdk/react</code>.
                    </CardDescription>
                  </CardHeader>
                  <CardBody>
                    <FieldSet>
                      <FieldLegend>Options de publication</FieldLegend>
                      <CheckboxGroup
                        defaultValue={["table", "source"]}
                        orientation="horizontal"
                      >
                        <Label>
                          <Checkbox value="table" />
                          Tableau accessible
                        </Label>
                        <Label>
                          <Checkbox value="source" />
                          Ligne de source
                        </Label>
                        <Label>
                          <Checkbox value="notes" />
                          Notes (*, †)
                        </Label>
                      </CheckboxGroup>

                      <RadioGroup defaultValue="web" orientation="horizontal">
                        <Label>
                          <Radio value="web" />
                          Format web (595 px)
                        </Label>
                        <Label>
                          <Radio value="print" />
                          Planche comité (1 480 px)
                        </Label>
                      </RadioGroup>
                    </FieldSet>

                    <Separator />

                    <Progress
                      label="Avancement des expéditions du mois"
                      value={84}
                    />
                    <Meter
                      label="Santé OTD globale (optimum ≥ 90 %)"
                      max={100}
                      min={0}
                      tone="optimum"
                      value={91.8}
                    />
                    <Meter
                      label="Famille VAM 3/4 (zone d’alerte)"
                      max={100}
                      min={0}
                      tone="danger"
                      value={68}
                    />

                    <Separator />

                    <Pagination
                      onPageChange={setCurrentPage}
                      page={currentPage}
                      pageCount={5}
                    >
                      <PaginationList>
                        <PaginationItem>
                          <PaginationPrevious />
                        </PaginationItem>
                        {[1, 2, 3, 4, 5].map((p) => (
                          <PaginationItem key={p}>
                            <PaginationLink page={p}>{p}</PaginationLink>
                          </PaginationItem>
                        ))}
                        <PaginationItem>
                          <PaginationNext />
                        </PaginationItem>
                      </PaginationList>
                    </Pagination>
                  </CardBody>
                </Card>
              </div>

              {/* Accordéon + Badges + Callouts + Timeline */}
              <div className="grid-2">
                <Card variant="ruled">
                  <CardHeader>
                    <Kicker>Notes méthodologiques</Kicker>
                    <CardTitle>Accordéon éditorial</CardTitle>
                  </CardHeader>
                  <CardBody>
                    <Accordion defaultValue={["q1"]}>
                      <AccordionItem value="q1">
                        <AccordionHeader>
                          <AccordionTrigger>
                            Pourquoi l’axe des ordonnées est-il placé à droite ?
                          </AccordionTrigger>
                        </AccordionHeader>
                        <AccordionPanel>
                          Dans les graphiques de The Economist, le lecteur lit
                          une évolution temporelle de gauche à droite et arrive
                          sur la valeur la plus récente à droite : placer les
                          graduations à droite réduit le mouvement oculaire au
                          point le plus important.
                        </AccordionPanel>
                      </AccordionItem>
                      <AccordionItem value="q2">
                        <AccordionHeader>
                          <AccordionTrigger>
                            Quand peut-on couper l’axe à une valeur non nulle ?
                          </AccordionTrigger>
                        </AccordionHeader>
                        <AccordionPanel>
                          Jamais sur des barres ou des colonnes (qui encodent la
                          longueur). C’est autorisé sur les courbes et les
                          haltères, en veillant à laisser au moins un tiers de
                          zone libre sous la série.
                        </AccordionPanel>
                      </AccordionItem>
                      <AccordionItem value="q3">
                        <AccordionHeader>
                          <AccordionTrigger>
                            Comment est garantie l’accessibilité des graphiques
                            ?
                          </AccordionTrigger>
                        </AccordionHeader>
                        <AccordionPanel>
                          Chaque primitive SVG marque le dessin{" "}
                          <code>aria-hidden=&quot;true&quot;</code> et génère un{" "}
                          <code>&lt;table&gt;</code> sémantique en{" "}
                          <code>sr-only</code>. Avec <code>ChartSwitch</code>,
                          ce même tableau devient consultable visuellement d’un
                          clic.
                        </AccordionPanel>
                      </AccordionItem>
                    </Accordion>
                  </CardBody>
                </Card>

                <Card variant="tinted">
                  <CardHeader>
                    <Kicker>Repères &amp; Chronologie</Kicker>
                    <CardTitle>Badges, NumberBlocks &amp; Timeline</CardTitle>
                  </CardHeader>
                  <CardBody>
                    <div className="demo-row">
                      <Badge tone="brand">À la une</Badge>
                      <Badge tone="ink">Comité</Badge>
                      <Badge tone="blue">À l’heure</Badge>
                      <Badge tone="cyan">Focus</Badge>
                      <Badge tone="green">Optimum</Badge>
                      <Badge tone="yellow">À surveiller</Badge>
                      <Badge tone="red">Critique</Badge>
                      <Badge tone="outline">Archive</Badge>
                    </div>
                    <div className="demo-row">
                      <NumberBlock>1</NumberBlock>
                      <NumberBlock tone="ink">2</NumberBlock>
                      <NumberBlock tone="brand">3</NumberBlock>
                      <NumberBlock tone="blue">4</NumberBlock>
                      <span className="econ-field-description">
                        « Number blocks » du Guide 2017 pour lier texte et
                        graphique.
                      </span>
                    </div>
                    <Separator />
                    <Timeline aria-label="Chronologie éditoriale">
                      {jalonsRevue.slice(0, 3).map((item) => (
                        <TimelineItem key={item.title} status={item.status}>
                          <TimelineMarker />
                          <TimelineConnector />
                          <TimelineTitle>{item.title}</TimelineTitle>
                          <TimelineTime>{item.time}</TimelineTime>
                          <TimelineDescription>
                            {item.description}
                          </TimelineDescription>
                        </TimelineItem>
                      ))}
                    </Timeline>
                  </CardBody>
                </Card>
              </div>

              <ComponentsParityCatalog />
            </div>
          </TabsPanel>

          {/* ---------------------------------------------------------------
              ONGLET 3 : CATALOGUE DATA VIZ (CAS SPÉCIAUX DU GUIDE 2017)
             --------------------------------------------------------------- */}
          <TabsPanel value="dataviz">
            <div className="section-stack">
              <EditorialCallout
                title="Un graphique, un message — fidèle au Guide 2017"
                tone="info"
              >
                Toutes les primitives de <code>@coss/economist</code> sont
                rendues en SVG pur, sans dépendance lourde, avec graduations
                rondes, règle zéro en noir <code>#0C0C0C</code> et tableau
                alternatif généré automatiquement.
              </EditorialCallout>

              <section className="paper">
                <Sheet columns={2}>
                  <Figure>
                    <FigureTag />
                    <FigureHeader>
                      <FigureTitle>
                        Colonnes positives, négatives et estimations
                      </FigureTitle>
                      <FigureSubtitle>
                        Croissance annuelle, variation en % sur un an · négatif
                        en rouge série, estimations en cyan
                      </FigureSubtitle>
                    </FigureHeader>
                    <FigureBody>
                      <Columns
                        data={croissanceAnnuelle}
                        formatTick={(v) => `${v}`}
                        formatValue={(v) =>
                          formatPercent(v, { decimals: 1, signed: true })
                        }
                        max={8}
                        min={-4}
                        showValues
                        ticks={4}
                        unit="%"
                      />
                    </FigureBody>
                    <FigureCaption>
                      <p>
                        Reproduit le gabarit <code>colonnes.svg</code> du guide
                        : ligne zéro noire au milieu, barre négative en{" "}
                        <code>#DB444B</code>, estimations 2025–2026 en{" "}
                        <code>#3EBCD2</code>.
                      </p>
                      <FigureMeta>
                        <FigureSource>
                          Source : données fictives d’illustration
                        </FigureSource>
                        <FigureFootnote>*Estimation</FigureFootnote>
                      </FigureMeta>
                    </FigureCaption>
                  </Figure>

                  <Figure>
                    <FigureTag />
                    <FigureHeader>
                      <FigureTitle>
                        Deux séries temporelles étiquetées en direct
                      </FigureTitle>
                      <FigureSubtitle>
                        Indice de fiabilité livraisons, base 100 · sans légende
                        séparée
                      </FigureSubtitle>
                    </FigureHeader>
                    <FigureBody>
                      <LineChart
                        bands={[
                          {
                            fromIndex: 3,
                            label: "*Réorg. entrepôt",
                            toIndex: 5,
                          },
                        ]}
                        formatTick={(v) => `${v}`}
                        formatValue={(v) => `${v.toFixed(1)}`}
                        includeZero={false}
                        labels={[
                          "T1 24",
                          "T2",
                          "T3",
                          "T4",
                          "T1 25",
                          "T2",
                          "T3",
                          "T4",
                          "T1 26",
                          "T2",
                        ]}
                        max={120}
                        min={85}
                        series={[
                          {
                            color: palette.blue,
                            label: "France",
                            values: [
                              100, 102.4, 104.1, 101.2, 99.6, 103.5, 107.8,
                              110.2, 113.4, 115.6,
                            ],
                          },
                          {
                            color: palette.cyan,
                            label: "Export",
                            values: [
                              100, 99.2, 100.8, 96.4, 94.8, 97.1, 101.5, 104.9,
                              106.2, 108.4,
                            ],
                          },
                        ]}
                        unit="base 100"
                      />
                    </FigureBody>
                    <FigureCaption>
                      <p>
                        Les noms des séries sont placés directement à droite des
                        points terminaux avec anti-collision verticale.
                      </p>
                      <FigureMeta>
                        <FigureSource>
                          Source : données fictives d’illustration
                        </FigureSource>
                        <FigureFootnote>*Période de bascule WMS</FigureFootnote>
                      </FigureMeta>
                    </FigureCaption>
                  </Figure>
                </Sheet>
              </section>
            </div>
          </TabsPanel>

          {/* ---------------------------------------------------------------
              ONGLET 4 : FONDATIONS & TOKENS
             --------------------------------------------------------------- */}
          <TabsPanel value="foundations">
            <div className="section-stack">
              <Card variant="accent">
                <CardHeader>
                  <Kicker rule>Palette officielle (Guide web v1.2)</Kicker>
                  <CardTitle>
                    Marque, neutres éditoriaux &amp; ordre des séries
                  </CardTitle>
                  <CardDescription>
                    Cliquez sur une teinte pour copier son code hexadécimal.
                  </CardDescription>
                </CardHeader>
                <CardBody>
                  <div className="swatch-grid">
                    {brandTokens.map((t) => (
                      <button
                        className="swatch"
                        key={t.name}
                        onClick={() => copyToken(t.name, t.hex)}
                        type="button"
                      >
                        <span
                          className="swatch__chip"
                          style={{
                            background: t.hex,
                            borderBottom: "1px solid var(--econ-rule)",
                          }}
                        />
                        <span className="swatch__meta">
                          <span className="swatch__name">{t.name}</span>
                          <span className="swatch__hex">
                            {t.hex.toUpperCase()}
                          </span>
                          <span className="swatch__role">{t.role}</span>
                        </span>
                      </button>
                    ))}
                  </div>

                  <Separator />

                  <div className="swatch-grid">
                    {seriesTokens.map((t) => (
                      <button
                        className="swatch"
                        key={t.name}
                        onClick={() => copyToken(t.name, t.hex)}
                        type="button"
                      >
                        <span
                          className="swatch__chip"
                          style={{ background: t.hex }}
                        />
                        <span className="swatch__meta">
                          <span className="swatch__name">{t.name}</span>
                          <span className="swatch__hex">
                            {t.hex.toUpperCase()}
                          </span>
                          <span className="swatch__role">{t.role}</span>
                        </span>
                      </button>
                    ))}
                  </div>

                  <Separator />

                  <div className="section-stack" style={{ gap: 12 }}>
                    <span className="econ-label">
                      Rampes à luminosité égale (Guide 2017) &amp; rampe des
                      retards
                    </span>
                    {(
                      [
                        ["Retards (8 paliers)", delayRamp],
                        ["Bleu (6 teintes)", equalLuminanceRamps.blue],
                        ["Cyan (6 teintes)", equalLuminanceRamps.cyan],
                        ["Rouge (6 teintes)", equalLuminanceRamps.red],
                        ["Vert (6 teintes)", equalLuminanceRamps.green],
                      ] as const
                    ).map(([label, ramp]) => (
                      <div key={label}>
                        <div
                          className="econ-field-description"
                          style={{ marginBottom: 4 }}
                        >
                          {label}
                        </div>
                        <div className="ramp-strip">
                          {ramp.map((hex) => (
                            <button
                              className="ramp-strip__cell"
                              key={hex}
                              onClick={() => copyToken(label, hex)}
                              style={{
                                background: hex,
                                color: contrastingInk(hex),
                              }}
                              type="button"
                            >
                              {hex.slice(1).toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>

              <Card variant="boxed">
                <CardHeader>
                  <Kicker>Hiérarchie typographique &amp; Filets</Kicker>
                  <CardTitle>
                    Dialogue Serif éditorial × Sans condensé
                  </CardTitle>
                  <CardDescription>
                    Chiffres tabulaires (<code>tabular-nums</code>), ponctuation
                    française typographiée (’ – − « ») et filets architecturaux.
                  </CardDescription>
                </CardHeader>
                <CardBody>
                  <div className="type-row">
                    <div className="type-row__meta">
                      --econ-font-serif
                      <br />
                      Newsreader 700 · 34 px
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--econ-font-serif)",
                        fontSize: 34,
                        fontWeight: 700,
                        lineHeight: 1.1,
                      }}
                    >
                      Où la chaîne d’approvisionnement retrouve son souffle
                    </div>
                  </div>
                  <div className="type-row">
                    <div className="type-row__meta">
                      --econ-font-title
                      <br />
                      Roboto 700 · 22 px
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--econ-font-title)",
                        fontSize: 22,
                        fontWeight: 700,
                      }}
                    >
                      OTD clients par mois · 91,8 % (+1,0 pt)
                    </div>
                  </div>
                  <div className="type-row">
                    <div className="type-row__meta">
                      --econ-font-text
                      <br />
                      Roboto Condensed · 14 px
                    </div>
                    <div
                      style={{
                        color: "var(--econ-text)",
                        fontFamily: "var(--econ-font-text)",
                        fontSize: 14,
                      }}
                    >
                      Sous-titre, contrôles UI, axes et légendes · 1–7 j · −2,4
                      % · 6 696 lignes
                    </div>
                  </div>
                  <div className="type-row" style={{ borderBottom: 0 }}>
                    <div className="type-row__meta">
                      Separator variants
                      <br />
                      hairline / ink / double / brand
                    </div>
                    <div className="section-stack" style={{ gap: 14 }}>
                      <Separator variant="hairline" />
                      <Separator variant="ink" />
                      <Separator variant="double" />
                      <Separator variant="brand" />
                    </div>
                  </div>
                </CardBody>
                <CardFooter>
                  <span className="econ-figure__source">
                    Couches CSS :{" "}
                    <code>
                      @layer ui-sdk, econ-tokens, econ-base, econ-components,
                      econ-charts
                    </code>
                  </span>
                  <Badge tone="ink">0 dépendance Tailwind</Badge>
                </CardFooter>
              </Card>
            </div>
          </TabsPanel>
        </Tabs>

        <footer className="studio-footer">
          <span>
            <strong>@coss/economist</strong> — Système de design éditorial bâti
            sur <code>@ui-sdk/react</code> et <code>motion</code>.
          </span>
          <span>
            Toutes les données de démonstration sont factices · aucune lecture
            ERP.
          </span>
        </footer>
      </main>
      <CommandDialog
        onOpenChange={setGlobalCommandOpen}
        open={globalCommandOpen}
        title="Navigation globale du design system"
      >
        <Command>
          <CommandInput placeholder="Aller à un onglet, changer de thème ou exporter…" />
          <CommandList>
            <CommandEmpty>Aucune action trouvée.</CommandEmpty>
            <CommandGroup>
              <CommandGroupLabel>Chapitres du studio</CommandGroupLabel>
              <CommandItem
                onSelect={() => {
                  setActiveTab("edition");
                  setGlobalCommandOpen(false);
                }}
                value="tab-edition"
              >
                <span>1 · Édition « Graphic Detail »</span>
                <CommandShortcut>1</CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  setActiveTab("components");
                  setGlobalCommandOpen(false);
                }}
                value="tab-components"
              >
                <span>2 · Composants UI (@ui-sdk/react)</span>
                <CommandShortcut>2</CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  setActiveTab("dataviz");
                  setGlobalCommandOpen(false);
                }}
                value="tab-dataviz"
              >
                <span>3 · Catalogue Data Viz</span>
                <CommandShortcut>3</CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  setActiveTab("foundations");
                  setGlobalCommandOpen(false);
                }}
                value="tab-foundations"
              >
                <span>4 · Fondations &amp; Tokens</span>
                <CommandShortcut>4</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup>
              <CommandGroupLabel>Apparence &amp; Actions</CommandGroupLabel>
              <CommandItem
                onSelect={() => {
                  setDarkMode((prev) => !prev);
                  setGlobalCommandOpen(false);
                }}
                value="toggle-theme"
              >
                <span>
                  {darkMode
                    ? "Basculer en mode clair (papier)"
                    : "Basculer en mode sombre (encre ardoise)"}
                </span>
                <CommandShortcut>T</CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  setGlobalCommandOpen(false);
                  toast.success("Contrôle contraste WCAG AA conforme");
                }}
                value="check-wcag"
              >
                <span>Vérifier la conformité WCAG AA</span>
                <CommandShortcut>W</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </EconomistMotionProvider>
  );
}
