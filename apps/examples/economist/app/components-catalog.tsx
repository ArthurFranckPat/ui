"use client";

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  Avatar,
  AvatarFallback,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeader,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardTitle,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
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
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
  DatePicker,
  DatePickerClear,
  DatePickerContent,
  DatePickerHint,
  DatePickerInput,
  DatePickerPreset,
  DatePickerTrigger,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Field,
  FieldDescription,
  FieldLabel,
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
  Group,
  GroupText,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Input,
  Kbd,
  KbdGroup,
  Kicker,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
  Separator,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SideSheet,
  SideSheetClose,
  SideSheetContent,
  SideSheetDescription,
  SideSheetFooter,
  SideSheetHeader,
  SideSheetTitle,
  SideSheetTrigger,
  Skeleton,
  Spinner,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Toggle,
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
  toast,
} from "@coss/economist";
import * as React from "react";

const RUBRIQUES = [
  { label: "Graphic Detail", value: "graphic-detail" },
  { label: "Finance & Economics", value: "finance" },
  { label: "Business & Supply Chain", value: "business" },
  { label: "Science & Technology", value: "science" },
  { label: "Europe", value: "europe" },
  { label: "Leaders", value: "leaders" },
];

const FOURNISSEURS = [
  "Acier Rhône-Alpes",
  "Axion Industriel",
  "Borealis Plastiques",
  "Delta Mécanique",
  "Electro-Composants Lyon",
  "Hydra Fluides",
  "Nordic Vent",
  "Sodimetal",
  "VAM Précision",
];

const EDITIONS_ARCHIVE = Array.from({ length: 14 }, (_, idx) => ({
  date: `Semaine ${48 - idx} · 2026`,
  id: `ed-${48 - idx}`,
  otd: `${(92.4 - idx * 0.3).toFixed(1).replace(".", ",")} %`,
  title: `Édition comité #${48 - idx}`,
}));

const SECTIONS_SOMMAIRE = [
  { badge: "6", id: "synthese", label: "Synthèse mensuelle" },
  { badge: "73", id: "retards", label: "Analyse des retards" },
  { badge: "5", id: "familles", label: "Délais par famille" },
  { badge: "16", id: "reliquat", label: "Carnet non expédié" },
] as const;

export function ComponentsParityCatalog(): React.ReactElement {
  const [selectedRange, setSelectedRange] = React.useState<
    [string, string] | null
  >(["2026-11-16", "2026-11-20"]);
  const [pickerDate, setPickerDate] = React.useState("2026-11-28");
  const [commandOpen, setCommandOpen] = React.useState(false);
  const [sortOrder, setSortOrder] = React.useState("retards");
  const [showGridlines, setShowGridlines] = React.useState(true);
  const [showZeroLine, setShowZeroLine] = React.useState(true);
  const [otpValue, setOtpValue] = React.useState("482910");
  const [activeSidebarItem, setActiveSidebarItem] =
    React.useState<string>("synthese");
  const [boldOn, setBoldOn] = React.useState(true);
  const [italicOn, setItalicOn] = React.useState(false);
  const [monoOn, setMonoOn] = React.useState(false);

  return (
    <>
      {/* Calendrier & DatePicker */}
      <div className="grid-2">
        <Card variant="accent">
          <CardHeader>
            <Kicker>Temps &amp; Planification</Kicker>
            <CardTitle>Calendar &amp; DatePicker</CardTitle>
            <CardDescription>
              Primitives <code>@ui-sdk/react/calendar</code> et{" "}
              <code>date-picker</code> : sélection de période (début – fin),
              navigation clavier et raccourcis.
            </CardDescription>
          </CardHeader>
          <CardBody>
            <div
              className="demo-row"
              style={{ alignItems: "flex-start", gap: 20 }}
            >
              <Calendar
                locale="fr-FR"
                mode="range"
                onValueChange={(next) => {
                  setSelectedRange(
                    Array.isArray(next) && next.length === 2
                      ? [next[0], next[1]]
                      : null,
                  );
                }}
                value={selectedRange}
              >
                <CalendarHeader>
                  <CalendarPrevious aria-label="Mois précédent" />
                  <CalendarHeading />
                  <CalendarNext aria-label="Mois suivant" />
                </CalendarHeader>
                <CalendarGrid>
                  <CalendarWeekdays>
                    {(index) => <CalendarWeekday index={index} />}
                  </CalendarWeekdays>
                  <CalendarWeeks>
                    {(cell) => <CalendarDay value={cell.date} />}
                  </CalendarWeeks>
                </CalendarGrid>
              </Calendar>

              <div
                style={{
                  display: "flex",
                  flex: "1 1 220px",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <Badge tone="ink">
                  Période :{" "}
                  {selectedRange
                    ? `${selectedRange[0]} – ${selectedRange[1]}`
                    : "aucune"}
                </Badge>

                <Field>
                  <FieldLabel>Date de clôture de revue</FieldLabel>
                  <DatePicker
                    locale="fr-FR"
                    onValueChange={(next) => {
                      if (typeof next === "string") setPickerDate(next);
                    }}
                    value={pickerDate}
                  >
                    <div className="econ-date-picker__row">
                      <DatePickerInput aria-label="Date de clôture" />
                      <DatePickerClear aria-label="Effacer la date" />
                      <DatePickerTrigger aria-label="Ouvrir le calendrier" />
                    </div>
                    <DatePickerHint />
                    <DatePickerContent>
                      <CalendarHeader>
                        <CalendarPrevious aria-label="Mois précédent" />
                        <CalendarHeading />
                        <CalendarNext aria-label="Mois suivant" />
                      </CalendarHeader>
                      <CalendarGrid>
                        <CalendarWeekdays>
                          {(index) => <CalendarWeekday index={index} />}
                        </CalendarWeekdays>
                        <CalendarWeeks>
                          {(cell) => <CalendarDay value={cell.date} />}
                        </CalendarWeeks>
                      </CalendarGrid>
                      <div className="demo-row">
                        <DatePickerPreset value="2026-11-30">
                          Fin nov.
                        </DatePickerPreset>
                        <DatePickerPreset value="2026-12-31">
                          Fin d’année
                        </DatePickerPreset>
                      </div>
                    </DatePickerContent>
                  </DatePicker>
                </Field>

                <Collapsible defaultOpen>
                  <CollapsibleTrigger>
                    Note sur les jours ouvrés
                  </CollapsibleTrigger>
                  <CollapsiblePanel>
                    Le calcul OTD retient les dates d’expédition réelles en
                    jours calendaires, sans lissage des ponts fériés.
                  </CollapsiblePanel>
                </Collapsible>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Menus, ContextMenu, HoverCard & SideSheet */}
        <Card variant="boxed">
          <CardHeader>
            <Kicker>Menus &amp; Prévisualisations</Kicker>
            <CardTitle>Menu, ContextMenu, HoverCard &amp; SideSheet</CardTitle>
            <CardDescription>
              Sous-menus imbriqués, clic droit contextuel, carte d’aperçu au
              survol et tiroir latéral éditorial.
            </CardDescription>
          </CardHeader>
          <CardBody>
            <div className="demo-row">
              <Menu>
                <MenuTrigger
                  className="econ-button"
                  data-size="md"
                  data-variant="primary"
                >
                  Menu éditorial ▾
                </MenuTrigger>
                <MenuContent>
                  <MenuGroup>
                    <MenuGroupLabel>Tri des familles</MenuGroupLabel>
                    <MenuRadioGroup
                      onValueChange={(v) => setSortOrder(v)}
                      value={sortOrder}
                    >
                      <MenuRadioItem value="retards">
                        Par jours de retard
                      </MenuRadioItem>
                      <MenuRadioItem value="otd">
                        Par OTD croissant
                      </MenuRadioItem>
                      <MenuRadioItem value="volume">
                        Par volume de lignes
                      </MenuRadioItem>
                    </MenuRadioGroup>
                  </MenuGroup>
                  <MenuSeparator />
                  <MenuSub>
                    <MenuSubTrigger>Exporter la planche</MenuSubTrigger>
                    <MenuSubContent>
                      <MenuItem
                        onSelect={() => toast.success("Export SVG prêt")}
                      >
                        SVG vectoriel
                      </MenuItem>
                      <MenuItem
                        onSelect={() => toast.success("Export CSV prêt")}
                      >
                        Données CSV (UTF-8)
                      </MenuItem>
                      <MenuItem
                        onSelect={() => toast.info("PDF comité généré")}
                      >
                        PDF 1480 px
                      </MenuItem>
                    </MenuSubContent>
                  </MenuSub>
                  <MenuSeparator />
                  <MenuCheckboxItem
                    checked={showGridlines}
                    onCheckedChange={setShowGridlines}
                    value="gridlines"
                  >
                    Quadrillage horizontal
                  </MenuCheckboxItem>
                  <MenuCheckboxItem
                    checked={showZeroLine}
                    onCheckedChange={setShowZeroLine}
                    value="zero-line"
                  >
                    Règle zéro encre #0C0C0C
                  </MenuCheckboxItem>
                </MenuContent>
              </Menu>

              <SideSheet side="right">
                <SideSheetTrigger
                  className="econ-button"
                  data-size="md"
                  data-variant="outline"
                >
                  Ouvrir SideSheet
                </SideSheetTrigger>
                <SideSheetContent>
                  <SideSheetHeader>
                    <Kicker rule>Détail de série</Kicker>
                    <SideSheetTitle>Fiche famille VAM 3/4</SideSheetTitle>
                    <SideSheetDescription>
                      Panneau latéral basé sur <code>@ui-sdk/react/drawer</code>{" "}
                      et animé avec ressort <code>motion</code>.
                    </SideSheetDescription>
                  </SideSheetHeader>
                  <Alert variant="warning">
                    <AlertTitle>Écart de délai de +57 jours</AlertTitle>
                    <AlertDescription>
                      Délai promis 12 j contre 69 j constatés sur 5 lignes.
                    </AlertDescription>
                  </Alert>
                  <SideSheetFooter>
                    <SideSheetClose
                      className="econ-button"
                      data-size="md"
                      data-variant="primary"
                    >
                      Fermer le panneau
                    </SideSheetClose>
                  </SideSheetFooter>
                </SideSheetContent>
              </SideSheet>

              <HoverCard>
                <HoverCardTrigger
                  href="#graphic-detail"
                  onClick={(e) => e.preventDefault()}
                >
                  @redaction-data
                </HoverCardTrigger>
                <HoverCardContent>
                  <div
                    style={{ display: "flex", gap: 12, alignItems: "center" }}
                  >
                    <Avatar size="lg">
                      <AvatarFallback>GD</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="econ-popover__title">
                        Équipe Graphic Detail
                      </div>
                      <p className="econ-popover__description">
                        Data-journalisme, contrôle qualité OTD et graphiques
                        édités selon le Guide 2017.
                      </p>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
            </div>

            <Separator />

            <ContextMenu>
              <ContextMenuTrigger className="econ-context-zone">
                <strong>Zone de clic droit (ContextMenu)</strong>
                <span>
                  Faites un clic droit ici pour ouvrir le menu contextuel
                  éditorial.
                </span>
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuGroup>
                  <ContextMenuGroupLabel>Actions rapides</ContextMenuGroupLabel>
                  <ContextMenuItem
                    onSelect={() => toast.info("Figure dupliquée")}
                  >
                    <span>Dupliquer la figure</span>
                    <ContextMenuShortcut>⌘D</ContextMenuShortcut>
                  </ContextMenuItem>
                  <ContextMenuItem
                    onSelect={() => toast.success("Lien de partage copié")}
                  >
                    <span>Copier le lien permanent</span>
                    <ContextMenuShortcut>⌘L</ContextMenuShortcut>
                  </ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuSeparator />
                <ContextMenuCheckboxItem
                  checked={showGridlines}
                  onCheckedChange={setShowGridlines}
                  value="context-gridlines"
                >
                  Afficher les repères de grille
                </ContextMenuCheckboxItem>
              </ContextMenuContent>
            </ContextMenu>
          </CardBody>
        </Card>
      </div>

      {/* Combobox, Autocomplete & Command Palette */}
      <div className="grid-2">
        <Card variant="boxed">
          <CardHeader>
            <Kicker>Recherche &amp; Saisie assistée</Kicker>
            <CardTitle>Combobox, Autocomplete &amp; OTPInput</CardTitle>
            <CardDescription>
              Filtrage instantané, suggestions libres et code de validation à 6
              chiffres avec collage automatique.
            </CardDescription>
          </CardHeader>
          <CardBody>
            <div className="econ-field-group">
              <Combobox defaultValue="graphic-detail">
                <Field>
                  <ComboboxLabel>Rubrique de publication</ComboboxLabel>
                  <div className="econ-combobox__row">
                    <ComboboxInput placeholder="Rechercher une rubrique…" />
                    <ComboboxClear aria-label="Effacer" />
                    <ComboboxTrigger aria-label="Afficher les rubriques" />
                  </div>
                </Field>
                <ComboboxContent>
                  <ComboboxEmpty>Aucune rubrique trouvée.</ComboboxEmpty>
                  <ComboboxList>
                    {RUBRIQUES.map((rubrique) => (
                      <ComboboxItem key={rubrique.value} value={rubrique.value}>
                        {rubrique.label}
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>

              <Autocomplete>
                <Field>
                  <AutocompleteLabel>
                    Filtrer un fournisseur (saisie libre)
                  </AutocompleteLabel>
                  <AutocompleteInput placeholder="Ex. Axion, Sodimetal…" />
                </Field>
                <AutocompleteContent>
                  <AutocompleteEmpty>Aucune suggestion.</AutocompleteEmpty>
                  <AutocompleteList>
                    {FOURNISSEURS.map((name) => (
                      <AutocompleteItem key={name} value={name}>
                        {name}
                      </AutocompleteItem>
                    ))}
                  </AutocompleteList>
                </AutocompleteContent>
              </Autocomplete>

              <Field>
                <FieldLabel>Code de visa comité (OTPInput)</FieldLabel>
                <OTPInput
                  maxLength={6}
                  onValueChange={setOtpValue}
                  value={otpValue}
                >
                  <OTPInputGroup>
                    <OTPInputSlot index={0} />
                    <OTPInputSlot index={1} />
                    <OTPInputSlot index={2} />
                  </OTPInputGroup>
                  <OTPInputSeparator />
                  <OTPInputGroup>
                    <OTPInputSlot index={3} />
                    <OTPInputSlot index={4} />
                    <OTPInputSlot index={5} />
                  </OTPInputGroup>
                </OTPInput>
                <FieldDescription>
                  Code saisi : <code>{otpValue || "—"}</code> (collez un code à
                  6 chiffres pour tester).
                </FieldDescription>
              </Field>
            </div>
          </CardBody>
        </Card>

        {/* Command Palette (inline + modal ⌘K) */}
        <Card variant="boxed">
          <CardHeader>
            <Kicker>Navigation rapide</Kicker>
            <CardTitle>Command &amp; CommandDialog</CardTitle>
            <CardDescription>
              Palette de commandes filtrable inline ou en modale via{" "}
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
              .
            </CardDescription>
          </CardHeader>
          <CardBody>
            <div className="demo-row" style={{ marginBottom: 10 }}>
              <Button
                onClick={() => setCommandOpen(true)}
                size="sm"
                variant="primary"
              >
                Ouvrir la palette ⌘K
              </Button>
              <span className="econ-field-description">
                Ou tapez directement ci-dessous :
              </span>
            </div>

            <Command>
              <CommandInput placeholder="Chercher une planche, une action ou un export…" />
              <CommandList>
                <CommandEmpty>Aucune commande correspondante.</CommandEmpty>
                <CommandGroup>
                  <CommandGroupLabel>Planches du mois</CommandGroupLabel>
                  <CommandItem
                    onSelect={() => toast.info("Navigation : OTD mensuel")}
                    value="otd-mensuel"
                  >
                    <span>Courbe OTD demandée vs acceptée</span>
                    <CommandShortcut>G O</CommandShortcut>
                  </CommandItem>
                  <CommandItem
                    onSelect={() => toast.info("Navigation : Retards clients")}
                    value="retards-clients"
                  >
                    <span>Classement des clients en retard</span>
                    <CommandShortcut>G R</CommandShortcut>
                  </CommandItem>
                  <CommandItem
                    onSelect={() => toast.info("Navigation : Distribution")}
                    value="distribution"
                  >
                    <span>Histogramme &amp; queue de distribution</span>
                    <CommandShortcut>G H</CommandShortcut>
                  </CommandItem>
                </CommandGroup>
                <CommandSeparator />
                <CommandGroup>
                  <CommandGroupLabel>Exports</CommandGroupLabel>
                  <CommandItem
                    onSelect={() => toast.success("Pack CSV généré")}
                    value="export-csv"
                  >
                    <span>Télécharger les données CSV</span>
                    <CommandShortcut>⌘E</CommandShortcut>
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>

            <CommandDialog onOpenChange={setCommandOpen} open={commandOpen}>
              <Command>
                <CommandInput placeholder="Aller à une section du design system…" />
                <CommandList>
                  <CommandEmpty>Aucun résultat.</CommandEmpty>
                  <CommandGroup>
                    <CommandGroupLabel>Actions globales</CommandGroupLabel>
                    <CommandItem
                      onSelect={() => {
                        setCommandOpen(false);
                        toast.success("Planche prête pour impression");
                      }}
                      value="print"
                    >
                      <span>Préparer l’édition imprimable</span>
                      <CommandShortcut>⌘P</CommandShortcut>
                    </CommandItem>
                    <CommandItem
                      onSelect={() => {
                        setCommandOpen(false);
                        toast.info("Contraste vérifié (WCAG AA)");
                      }}
                      value="audit"
                    >
                      <span>Lancer le contrôle contraste WCAG</span>
                      <CommandShortcut>⌘A</CommandShortcut>
                    </CommandItem>
                  </CommandGroup>
                </CommandList>
              </Command>
            </CommandDialog>
          </CardBody>
        </Card>
      </div>

      {/* Toolbar, Breadcrumb, Group, Avatar, Alert, Kbd, Skeleton, Spinner */}
      <div className="grid-2">
        <Card variant="boxed">
          <CardHeader>
            <Kicker>Barres d’outils &amp; Repères</Kicker>
            <CardTitle>Toolbar, Breadcrumb, Group, Avatar &amp; Kbd</CardTitle>
            <CardDescription>
              Roving tabindex (flèches gauche/droite) sur la barre d’outils et
              composants structurels alignés sur la grille éditoriale.
            </CardDescription>
          </CardHeader>
          <CardBody>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href="#editions"
                    onClick={(e) => e.preventDefault()}
                  >
                    Éditions
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href="#revue"
                    onClick={(e) => e.preventDefault()}
                  >
                    Revue Clients
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Novembre 2026</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <Separator />

            <Toolbar aria-label="Mise en forme éditoriale">
              <ToolbarGroup>
                <Toggle
                  aria-label="Gras"
                  onPressedChange={setBoldOn}
                  pressed={boldOn}
                >
                  <strong>G</strong>
                </Toggle>
                <Toggle
                  aria-label="Italique"
                  onPressedChange={setItalicOn}
                  pressed={italicOn}
                >
                  <em>I</em>
                </Toggle>
                <Toggle
                  aria-label="Chiffres tabulaires"
                  onPressedChange={setMonoOn}
                  pressed={monoOn}
                >
                  <code>09</code>
                </Toggle>
              </ToolbarGroup>
              <ToolbarSeparator />
              <ToolbarButton onClick={() => toast.info("Annotation ajoutée")}>
                Annoter
              </ToolbarButton>
              <ToolbarLink href="#guide" onClick={(e) => e.preventDefault()}>
                Guide 2017
              </ToolbarLink>
              <ToolbarSeparator />
              <ToolbarInput
                aria-label="Filtrer la planche"
                placeholder="Filtrer…"
              />
            </Toolbar>

            <Separator />

            <div className="demo-row">
              <Group>
                <GroupText>https://</GroupText>
                <Input
                  aria-label="Domaine"
                  defaultValue="economist.coss.local"
                  style={{ width: 190 }}
                />
                <Button size="md" variant="outline">
                  Copier
                </Button>
              </Group>

              <div className="demo-row" style={{ gap: 8 }}>
                <Avatar size="sm">
                  <AvatarFallback>AB</AvatarFallback>
                </Avatar>
                <Avatar size="md">
                  <AvatarFallback>GD</AvatarFallback>
                </Avatar>
                <Avatar shape="circle" size="lg">
                  <AvatarFallback>EC</AvatarFallback>
                </Avatar>
              </div>
            </div>

            <Separator />

            <div className="demo-row">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
              <div style={{ flex: 1, display: "grid", gap: 6, minWidth: 160 }}>
                <Skeleton style={{ height: 14, width: "68%" }} />
                <Skeleton style={{ height: 12, width: "92%" }} />
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Alerts, Frame, Empty & ScrollArea */}
        <Card variant="boxed">
          <CardHeader>
            <Kicker>Alertes, Cadres &amp; Défilement</Kicker>
            <CardTitle>Alert, Frame, ScrollArea &amp; Empty</CardTitle>
            <CardDescription>
              Messages de statut éditoriaux, dossier encadré, zone défilante
              stylée et état vide explicite.
            </CardDescription>
          </CardHeader>
          <CardBody>
            <div style={{ display: "grid", gap: 10 }}>
              <Alert variant="info">
                <AlertTitle>Clôture de novembre validée</AlertTitle>
                <AlertDescription>
                  Les 981 lignes ont été rapprochées du journal Sage X3.
                </AlertDescription>
                <AlertAction>
                  <Button
                    onClick={() => toast.info("Rapport ouvert")}
                    size="sm"
                    variant="outline"
                  >
                    Détails
                  </Button>
                </AlertAction>
              </Alert>

              <Alert variant="error">
                <AlertTitle>Alerte famille VAM 3/4</AlertTitle>
                <AlertDescription>
                  Délai réel médian supérieur de 4,7× au délai commercial.
                </AlertDescription>
              </Alert>
            </div>

            <Separator />

            <Frame>
              <FrameHeader>
                <FrameTitle>Archives des éditions hebdomadaires</FrameTitle>
                <FrameDescription>
                  ScrollArea natif avec barre de défilement personnalisée.
                </FrameDescription>
              </FrameHeader>
              <FramePanel style={{ padding: 0 }}>
                <ScrollArea style={{ border: 0, height: 148 }}>
                  <ScrollAreaViewport
                    aria-label="Archives des éditions"
                    role="region"
                  >
                    <ScrollAreaContent>
                      <Table>
                        <TableCaption className="econ-sr-only">
                          Historique des éditions hebdomadaires
                        </TableCaption>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Édition</TableHead>
                            <TableHead>Période</TableHead>
                            <TableHead data-align="right">OTD</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {EDITIONS_ARCHIVE.map((ed) => (
                            <TableRow key={ed.id}>
                              <TableCell>{ed.title}</TableCell>
                              <TableCell>{ed.date}</TableCell>
                              <TableCell data-align="right">{ed.otd}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </ScrollAreaContent>
                  </ScrollAreaViewport>
                  <ScrollAreaScrollbar>
                    <ScrollAreaThumb />
                  </ScrollAreaScrollbar>
                </ScrollArea>
              </FramePanel>
              <FrameFooter>14 éditions archivées · tri décroissant</FrameFooter>
            </Frame>
          </CardBody>
        </Card>
      </div>

      {/* Sidebar repliable + Empty state */}
      <div className="grid-2">
        <Card variant="ruled">
          <CardHeader>
            <Kicker>Navigation latérale</Kicker>
            <CardTitle>Sidebar éditoriale repliable</CardTitle>
            <CardDescription>
              Largeur et repère actif rouge <code>#E3120B</code> animés avec{" "}
              <code>motion</code> (<code>layoutId</code> + ressort).
            </CardDescription>
          </CardHeader>
          <CardBody>
            <SidebarProvider>
              <Sidebar>
                <SidebarHeader>
                  <span
                    style={{
                      fontFamily: "var(--econ-font-title)",
                      fontSize: 13,
                      fontWeight: 700,
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Sommaire
                  </span>
                  <SidebarTrigger />
                </SidebarHeader>
                <SidebarContent>
                  <SidebarGroup>
                    <SidebarGroupLabel>Revue Nov. 2026</SidebarGroupLabel>
                    <SidebarMenu>
                      {SECTIONS_SOMMAIRE.map((item) => (
                        <SidebarMenuItem key={item.id}>
                          <SidebarMenuButton
                            active={activeSidebarItem === item.id}
                            badge={item.badge}
                            onClick={() => setActiveSidebarItem(item.id)}
                          >
                            {item.label}
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>Édition #48</SidebarFooter>
              </Sidebar>

              <div
                style={{
                  display: "flex",
                  flex: 1,
                  flexDirection: "column",
                  gap: 10,
                  padding: 18,
                }}
              >
                <Kicker rule>Rubrique active</Kicker>
                <div className="econ-card__title">
                  {
                    SECTIONS_SOMMAIRE.find((s) => s.id === activeSidebarItem)
                      ?.label
                  }
                </div>
                <p className="econ-card__description">
                  Cliquez sur la flèche dans l’en-tête du sommaire pour replier
                  la colonne latérale, ou changez de section pour voir glisser
                  le repère éditorial rouge.
                </p>
              </div>
            </SidebarProvider>
          </CardBody>
        </Card>

        <Card variant="ruled">
          <CardHeader>
            <Kicker>États vides</Kicker>
            <CardTitle>Empty State éditorial</CardTitle>
            <CardDescription>
              Utilisé lorsqu’un filtre ne retourne aucune ligne ou qu’un dossier
              attend son premier jeu de données.
            </CardDescription>
          </CardHeader>
          <CardBody>
            <Empty>
              <EmptyMedia>
                <svg
                  aria-hidden="true"
                  fill="none"
                  height="20"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                  width="20"
                >
                  <path d="M4 19h16M7 15V9m5 6V5m5 10v-4" />
                </svg>
              </EmptyMedia>
              <EmptyHeader>
                <EmptyTitle>Aucune ligne en retard sur ce filtre</EmptyTitle>
                <EmptyDescription>
                  Toutes les commandes expédiées sur le périmètre sélectionné
                  respectent la date demandée. Réinitialisez les filtres pour
                  afficher l’ensemble du carnet.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  onClick={() => toast.info("Filtres réinitialisés")}
                  size="sm"
                  variant="primary"
                >
                  Réinitialiser les filtres
                </Button>
                <Button size="sm" variant="outline">
                  Voir les archives
                </Button>
              </EmptyContent>
            </Empty>
          </CardBody>
        </Card>
      </div>
    </>
  );
}
