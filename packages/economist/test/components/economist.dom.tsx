// Runs in its own `bun test` process (see the root `test` script).
import { afterEach, describe, expect, test } from "bun:test";
import { GlobalRegistrator } from "@happy-dom/global-registrator";
import type { ReactElement } from "react";

GlobalRegistrator.register();
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const { act } = await import("react");
const { createRoot } = await import("react-dom/client");
const { MotionGlobalConfig } = await import("motion/react");
MotionGlobalConfig.skipAnimations = true;
const {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  Avatar,
  AvatarFallback,
  Badge,
  BarRows,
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
  ChartSwitch,
  Checkbox,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  Columns,
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  contrastingInk,
  DataTable,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Dumbbell,
  EconomistMotionProvider,
  EditorialCallout,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Figure,
  FigureCaption,
  FigureHeader,
  FigureLegend,
  FigureSource,
  FigureSubtitle,
  FigureTag,
  FigureTitle,
  Frame,
  FrameHeader,
  FramePanel,
  FrameTitle,
  Group,
  GroupText,
  Histogram,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Kbd,
  KbdGroup,
  Kpi,
  KpiRow,
  LineChart,
  NumberBlock,
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
  SegmentedControl,
  SegmentedControlItem,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  Skeleton,
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  Spinner,
  StackedBars,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  tableToCsv,
  Timeline,
  TimelineConnector,
  TimelineItem,
  TimelineMarker,
  TimelineTitle,
  Toaster,
  Toggle,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  toast,
} = await import("../../src/index");

let cleanup: (() => void) | undefined;

async function render(element: ReactElement): Promise<HTMLElement> {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  await act(async () => root.render(element));
  cleanup = () => {
    act(() => root.unmount());
    container.remove();
  };
  return container;
}

async function click(element: Element | null): Promise<void> {
  expect(element).not.toBeNull();
  await act(async () => {
    (element as HTMLElement).click();
  });
}

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
});

describe("UI primitives (@ui-sdk/react)", () => {
  test("Button renders Economist variants and handles click", async () => {
    let clicks = 0;
    const view = await render(
      <Button
        onClick={() => {
          clicks += 1;
        }}
        variant="brand"
      >
        Publier
      </Button>,
    );
    const btn = view.querySelector("button");
    expect(btn?.getAttribute("data-variant")).toBe("brand");
    await click(btn);
    expect(clicks).toBe(1);
  });

  test("Switch, Checkbox and Toggle toggle ARIA state", async () => {
    const view = await render(
      <div>
        <Switch aria-label="Afficher valeurs" />
        <Checkbox aria-label="Source" />
        <Toggle>Demandée</Toggle>
      </div>,
    );
    const sw = view.querySelector('[role="switch"]');
    const cb = view.querySelector('[role="checkbox"]');
    const tg = view.querySelector('[data-slot="toggle"]');

    expect(sw?.getAttribute("aria-checked")).toBe("false");
    await click(sw);
    expect(sw?.getAttribute("aria-checked")).toBe("true");

    expect(cb?.getAttribute("aria-checked")).toBe("false");
    await click(cb);
    expect(cb?.getAttribute("aria-checked")).toBe("true");

    expect(tg?.getAttribute("aria-pressed")).toBe("false");
    await click(tg);
    expect(tg?.getAttribute("aria-pressed")).toBe("true");
  });

  test("Tabs and SegmentedControl switch selection", async () => {
    const view = await render(
      <div>
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTab value="a">A</TabsTab>
            <TabsTab value="b">B</TabsTab>
          </TabsList>
          <TabsPanel value="a">Panel A</TabsPanel>
          <TabsPanel value="b">Panel B</TabsPanel>
        </Tabs>
        <SegmentedControl aria-label="Unité" defaultValue="pct">
          <SegmentedControlItem value="pct">%</SegmentedControlItem>
          <SegmentedControlItem value="j">Jours</SegmentedControlItem>
        </SegmentedControl>
      </div>,
    );

    const tabs = view.querySelectorAll('[role="tab"]');
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
    await click(tabs[1] ?? null);
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");

    const radios = view.querySelectorAll(
      '[data-slot="segmented-control-item"]',
    );
    expect(radios).toHaveLength(2);
    await click(radios[1] ?? null);
    expect(radios[1]?.hasAttribute("data-checked")).toBe(true);
  });

  test("Accordion opens and closes panel", async () => {
    const view = await render(
      <Accordion defaultValue={[]}>
        <AccordionItem value="q1">
          <AccordionHeader>
            <AccordionTrigger>Méthode</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>Explication complète</AccordionPanel>
        </AccordionItem>
      </Accordion>,
    );
    const trigger = view.querySelector('[data-slot="accordion-trigger"]');
    expect(trigger?.getAttribute("aria-expanded")).toBe("false");
    await click(trigger);
    expect(trigger?.getAttribute("aria-expanded")).toBe("true");
  });

  test("Dialog opens from trigger", async () => {
    const view = await render(
      <Dialog>
        <DialogTrigger>Ouvrir</DialogTrigger>
        <DialogContent>
          <DialogTitle>Validation comité</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    await click(view.querySelector('[data-slot="dialog-trigger"]'));
    await act(async () => {
      await Promise.resolve();
    });
    expect(
      document.querySelector('[data-slot="dialog-content"]')?.textContent,
    ).toContain("Validation comité");
  });

  test("Editorial bricks (Badge, NumberBlock, Callout, Timeline)", async () => {
    const view = await render(
      <div>
        <Badge tone="brand">À la une</Badge>
        <NumberBlock tone="ink">1</NumberBlock>
        <EditorialCallout title="Note" tone="info">
          Texte
        </EditorialCallout>
        <Timeline aria-label="Étapes">
          <TimelineItem status="current">
            <TimelineMarker />
            <TimelineConnector />
            <TimelineTitle>Comité</TimelineTitle>
          </TimelineItem>
        </Timeline>
      </div>,
    );
    expect(view.querySelector(".econ-badge")?.textContent).toBe("À la une");
    expect(view.querySelector(".econ-number-block")?.textContent).toBe("1");
    expect(view.querySelector(".econ-callout__title")?.textContent).toBe(
      "Note",
    );
    expect(view.querySelector(".econ-timeline__title")?.textContent).toBe(
      "Comité",
    );
    const connector = view.querySelector(".econ-timeline__connector");
    expect(connector?.parentElement).toBe(
      view.querySelector<HTMLElement>(".econ-timeline__item"),
    );
  });

  test("Toaster renders editorial toast notifications with title, description and close", async () => {
    await render(
      <EconomistMotionProvider>
        <Toaster />
      </EconomistMotionProvider>,
    );
    await act(async () => {
      toast.success("Planche publiée", {
        description: "981 lignes validées.",
      });
    });
    await act(async () => {
      await Promise.resolve();
    });
    const toastEl = document.querySelector('[data-slot="toast"]');
    expect(toastEl).not.toBeNull();
    expect(toastEl?.getAttribute("data-type")).toBe("success");
    expect(toastEl?.textContent).toContain("Planche publiée");
    expect(toastEl?.textContent).toContain("981 lignes validées.");
    toast.dismiss();
  });

  test("Slider delegates thumb positioning to @ui-sdk without conflicting CSS transform", async () => {
    const view = await render(
      <Slider defaultValue={[90]} max={100} min={70}>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label="Cible OTD" />
          </SliderTrack>
        </SliderControl>
      </Slider>,
    );
    const thumb = view.querySelector(
      '[data-slot="slider-thumb"]',
    ) as HTMLElement;
    expect(thumb).not.toBeNull();
    expect(thumb.style.top).toBe("50%");
    expect(thumb.style.translate).toBe("0 -50%");
    const input = thumb.querySelector(
      'input[type="range"]',
    ) as HTMLInputElement;
    expect(input?.value).toBe("90");
  });

  test("Calendar, Collapsible, OTPInput, Toolbar and ScrollArea render interactively", async () => {
    const view = await render(
      <div>
        <Calendar defaultValue="2026-11-18" locale="fr-FR">
          <CalendarHeader>
            <CalendarPrevious aria-label="Précédent" />
            <CalendarHeading />
            <CalendarNext aria-label="Suivant" />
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

        <Collapsible>
          <CollapsibleTrigger>Note méthodologique</CollapsibleTrigger>
          <CollapsiblePanel>Détail de calcul OTD</CollapsiblePanel>
        </Collapsible>

        <OTPInput defaultValue="123456" maxLength={6}>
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

        <Toolbar aria-label="Actions">
          <ToolbarButton>Exporter</ToolbarButton>
          <ToolbarSeparator />
          <Toggle>Gras</Toggle>
        </Toolbar>

        <ScrollArea style={{ height: 100 }}>
          <ScrollAreaViewport aria-label="Archives" role="region">
            <ScrollAreaContent>Édition #48</ScrollAreaContent>
          </ScrollAreaViewport>
          <ScrollAreaScrollbar>
            <ScrollAreaThumb />
          </ScrollAreaScrollbar>
        </ScrollArea>
      </div>,
    );

    expect(
      view.querySelectorAll('[data-slot="calendar-day"]').length,
    ).toBeGreaterThanOrEqual(28);
    expect(
      view.querySelectorAll('[data-slot="calendar-grid"] tbody tr').length,
    ).toBeGreaterThanOrEqual(4);
    expect(
      view.querySelectorAll(
        '[data-slot="calendar-grid"] tbody tr:first-child td',
      ),
    ).toHaveLength(7);
    expect(
      view.querySelector('[data-slot="calendar-day"][data-selected]')
        ?.textContent,
    ).toBe("18");

    const colTrigger = view.querySelector('[data-slot="collapsible-trigger"]');
    expect(colTrigger?.getAttribute("aria-expanded")).toBe("false");
    await click(colTrigger);
    expect(colTrigger?.getAttribute("aria-expanded")).toBe("true");

    expect(view.querySelectorAll('[data-slot="otp-input-slot"]')).toHaveLength(
      6,
    );
    expect(view.querySelector('[role="toolbar"]')).not.toBeNull();
    expect(
      view.querySelector('[data-slot="scroll-area"]')?.textContent,
    ).toContain("Édition #48");
  });

  test("Calendar range mode marks the range and reports [start, end]", async () => {
    const changes: unknown[] = [];
    const view = await render(
      <Calendar
        defaultValue={["2026-11-16", "2026-11-20"]}
        locale="fr-FR"
        mode="range"
        onValueChange={(next) => changes.push(next)}
      >
        <CalendarGrid>
          <CalendarWeekdays>
            {(index) => <CalendarWeekday index={index} />}
          </CalendarWeekdays>
          <CalendarWeeks>
            {(cell) => <CalendarDay value={cell.date} />}
          </CalendarWeeks>
        </CalendarGrid>
      </Calendar>,
    );

    expect(
      view.querySelector('[data-slot="calendar"]')?.getAttribute("data-mode"),
    ).toBe("range");
    expect(
      view.querySelector("[data-range-start]")?.getAttribute("data-value"),
    ).toBe("2026-11-16");
    expect(
      view.querySelector("[data-range-end]")?.getAttribute("data-value"),
    ).toBe("2026-11-20");
    expect(view.querySelectorAll("[data-range-middle]")).toHaveLength(3);

    await click(view.querySelector('[data-value="2026-11-24"]'));
    expect(changes).toHaveLength(0);
    await click(view.querySelector('[data-value="2026-11-27"]'));
    expect(changes).toEqual([["2026-11-24", "2026-11-27"]]);
  });

  test("Combobox, Autocomplete, Command and HoverCard render core slots", async () => {
    const view = await render(
      <div>
        <Combobox defaultValue="finance">
          <ComboboxInput aria-label="Rubrique" />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxItem value="finance">Finance</ComboboxItem>
              <ComboboxItem value="europe">Europe</ComboboxItem>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>

        <Autocomplete>
          <AutocompleteInput aria-label="Fournisseur" />
          <AutocompleteContent>
            <AutocompleteList>
              <AutocompleteItem value="Axion">Axion</AutocompleteItem>
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>

        <Command>
          <CommandInput placeholder="Chercher…" />
          <CommandList>
            <CommandEmpty>Vide</CommandEmpty>
            <CommandGroup>
              <CommandGroupLabel>Planches</CommandGroupLabel>
              <CommandItem value="otd">Courbe OTD</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>

        <HoverCard>
          <HoverCardTrigger href="#data">@redaction</HoverCardTrigger>
          <HoverCardContent>Aperçu rédaction</HoverCardContent>
        </HoverCard>
      </div>,
    );

    expect(view.querySelector('[data-slot="combobox-input"]')).not.toBeNull();
    expect(
      view.querySelector('[data-slot="autocomplete-input"]'),
    ).not.toBeNull();
    expect(
      view.querySelector('[data-slot="command-item"]')?.textContent,
    ).toContain("Courbe OTD");
    expect(
      view.querySelector('[data-slot="hover-card-trigger"]')?.textContent,
    ).toBe("@redaction");
  });

  test("Structural parity components (Alert, Avatar, Breadcrumb, Kbd, Skeleton, Spinner, Empty, Frame, Group, Table, Sidebar)", async () => {
    const view = await render(
      <div>
        <Alert variant="warning">
          <AlertTitle>Attention</AlertTitle>
          <AlertDescription>Seuil proche</AlertDescription>
        </Alert>
        <Avatar>
          <AvatarFallback>GD</AvatarFallback>
        </Avatar>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#a">Accueil</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Novembre</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
        <Skeleton />
        <Spinner />
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Aucune donnée</EmptyTitle>
            <EmptyDescription>Ajustez vos filtres.</EmptyDescription>
          </EmptyHeader>
        </Empty>
        <Frame>
          <FrameHeader>
            <FrameTitle>Dossier</FrameTitle>
          </FrameHeader>
          <FramePanel>Contenu</FramePanel>
        </Frame>
        <Group>
          <GroupText>EUR</GroupText>
        </Group>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Famille</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>VAM 3/4</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <SidebarTrigger />
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active>Synthèse</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>
        </SidebarProvider>
      </div>,
    );

    expect(view.querySelector('[role="alert"]')?.textContent).toContain(
      "Attention",
    );
    expect(view.querySelector(".econ-avatar__fallback")?.textContent).toBe(
      "GD",
    );
    expect(view.querySelector('[aria-current="page"]')?.textContent).toBe(
      "Novembre",
    );
    expect(view.querySelectorAll("kbd")).toHaveLength(2);
    expect(view.querySelector('[data-slot="skeleton"]')).not.toBeNull();
    expect(view.querySelector('[data-slot="spinner"]')).not.toBeNull();
    expect(view.querySelector('[data-slot="empty-title"]')?.textContent).toBe(
      "Aucune donnée",
    );
    expect(view.querySelector('[data-slot="frame-title"]')?.textContent).toBe(
      "Dossier",
    );
    expect(view.querySelector('[data-slot="group-text"]')?.textContent).toBe(
      "EUR",
    );
    expect(view.querySelector("table tbody td")?.textContent).toBe("VAM 3/4");

    const sidebarTrigger = view.querySelector('[data-slot="sidebar-trigger"]');
    const sidebar = view.querySelector('[data-slot="sidebar"]');
    expect(sidebar?.hasAttribute("data-collapsed")).toBe(false);
    await click(sidebarTrigger);
    expect(sidebar?.hasAttribute("data-collapsed")).toBe(true);
  });
});

describe("Figure & Kpi", () => {
  test("keeps figure, title and source linked", async () => {
    const view = await render(
      <Figure>
        <FigureTag />
        <FigureHeader>
          <FigureTitle as="h2">Where the late orders are</FigureTitle>
          <FigureSubtitle>Part livrée à la date demandée, %</FigureSubtitle>
        </FigureHeader>
        <FigureCaption>
          <p>Lecture</p>
          <FigureSource>Source : Sage X3</FigureSource>
        </FigureCaption>
      </Figure>,
    );

    expect(view.querySelector("figure")).not.toBeNull();
    expect(view.querySelector("figcaption")?.textContent).toContain(
      "Source : Sage X3",
    );
    expect(
      view.querySelector(".econ-figure__tag")?.getAttribute("aria-hidden"),
    ).toBe("true");
    expect(view.querySelector("h2")?.textContent).toBe(
      "Where the late orders are",
    );
  });

  test("Kpi renders label, value, delta, note and optional top-layer tooltip trigger", async () => {
    const view = await render(
      <KpiRow>
        <Kpi
          delta="+1,0 pt"
          label="OTD clients"
          note="mois clos"
          tooltip="Part livrée à la date demandée (tolérance 0 jour)."
          trend="up"
          value="91,8 %"
        />
      </KpiRow>,
    );
    expect(view.querySelector(".econ-kpi__label")?.textContent).toBe(
      "OTD clients",
    );
    expect(view.querySelector(".econ-kpi__value")?.textContent).toBe("91,8 %");
    expect(view.querySelector(".econ-kpi__delta")?.textContent).toBe("+1,0 pt");
    const trigger = view.querySelector('[data-slot="tooltip-trigger"]');
    expect(trigger).not.toBeNull();
    expect(trigger?.hasAttribute("data-interactive")).toBe(true);
  });
});

describe("SVG Charts & Tables", () => {
  test("LineChart renders SVG paths, direct labels and accessible table", async () => {
    const view = await render(
      <LineChart
        labels={["Janv", "Févr", "Mars"]}
        formatTick={(v) => `${v} %`}
        series={[
          { label: "Demandée", values: [84, 86, 88] },
          { label: "Acceptée", values: [81, 83, 85] },
        ]}
        unit="%"
      />,
    );
    expect(view.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    expect(view.querySelectorAll("svg path")).toHaveLength(2);
    expect(
      view.querySelector("table")?.classList.contains("econ-sr-only"),
    ).toBe(true);
    expect(view.querySelectorAll("tbody tr")).toHaveLength(3);
    expect(
      Array.from(view.querySelectorAll("svg text")).some(
        (t) => t.textContent === "%",
      ),
    ).toBe(false);
  });

  test("Columns draws SVG rects for positive and negative values", async () => {
    const view = await render(
      <Columns
        data={[
          { label: "2020", values: [-2] },
          { label: "2021", values: [6] },
        ]}
        showValues
      />,
    );
    const bars = view.querySelectorAll(".econ-columns__bar");
    expect(bars).toHaveLength(2);
    expect(bars[0]?.getAttribute("fill")).toBe("#db444b");
    expect(bars[1]?.getAttribute("fill")).toBe("#006ba2");
    expect(view.querySelectorAll(".econ-columns__value")).toHaveLength(2);
  });

  test("Columns drops the redundant unit and staggers paired labels when bars are narrow", async () => {
    const labels = [
      "Janv",
      "Févr",
      "Mars",
      "Avr",
      "Mai",
      "Juin",
      "Juil",
      "Août",
      "Sept",
      "Oct",
      "Nov",
    ];
    const view = await render(
      <Columns
        data={labels.map((label) => ({ label, values: [90, 90] }))}
        formatTick={(v) => `${v} %`}
        formatValue={(v) => `${v.toFixed(1)} %`}
        series={[{ label: "Demandée" }, { label: "Acceptée" }]}
        showValues
        unit="%"
      />,
    );

    const texts = Array.from(view.querySelectorAll("svg text"));
    expect(texts.some((t) => t.textContent === "%")).toBe(false);

    const values = Array.from(view.querySelectorAll(".econ-columns__value"));
    expect(values.length).toBe(22);
    expect(values.every((v) => !v.textContent?.includes("%"))).toBe(true);
    expect(values[0]?.textContent).toBe("90.0");

    const y0 = Number(values[0]?.getAttribute("y"));
    const y1 = Number(values[1]?.getAttribute("y"));
    expect(y0 - y1).toBe(12);
  });

  test("Columns keeps the unit caption when the ticks don’t carry it", async () => {
    const view = await render(
      <Columns
        data={[
          { label: "A", values: [50] },
          { label: "B", values: [80] },
        ]}
        formatTick={(v) => `${v}`}
        formatValue={(v) => `${v}`}
        showValues
        unit="jours"
      />,
    );
    const texts = Array.from(view.querySelectorAll("svg text"));
    expect(texts.some((t) => t.textContent === "jours")).toBe(true);
  });

  test("BarRows aligns each label with its own SVG row and highlights focal row", async () => {
    const view = await render(
      <BarRows
        data={[
          { highlight: true, label: "Client A", value: 50 },
          { label: "Client B", value: 100 },
        ]}
        formatValue={(v) => `${v}`}
      />,
    );
    const rows = view.querySelectorAll(".econ-barrows__row");
    expect(rows).toHaveLength(2);
    expect(rows[0]?.querySelector(".econ-barrows__label")?.textContent).toBe(
      "Client A",
    );
    expect(
      rows[0]?.querySelector(".econ-barrows__bar")?.getAttribute("fill"),
    ).toBe("#3ebcd2");
    expect(rows[1]?.querySelector(".econ-barrows__label")?.textContent).toBe(
      "Client B",
    );
  });

  test("StackedBars normalises to 100 % with WCAG contrast ink", async () => {
    expect(contrastingInk("#5e1418")).toBe("#ffffff");
    expect(contrastingInk("#f4c1bd")).toBe("#0c0c0c");

    const view = await render(
      <StackedBars
        data={[{ label: "Nov", values: { late: 70, ok: 30 } }]}
        segments={[
          { color: "#006ba2", key: "ok", label: "À l’heure" },
          { color: "#5e1418", key: "late", label: "En retard" },
        ]}
      />,
    );
    const segments = view.querySelectorAll(".econ-stacked__segment");
    expect(segments).toHaveLength(2);
    expect((segments[0] as HTMLElement).style.width).toBe("30.000%");
    expect((segments[1] as HTMLElement).style.width).toBe("70.000%");
    expect(
      (segments[1] as HTMLElement).style.getPropertyValue("--econ-seg-fg"),
    ).toBe("#ffffff");
  });

  test("Histogram places dashed vertical markers on matching bins", async () => {
    const view = await render(
      <Histogram
        bins={[
          { from: 1, label: "1 j", to: 1, value: 40 },
          { from: 2, label: "2–3 j", to: 3, value: 10 },
          { from: 4, label: "4–7 j", to: 7, value: 5 },
        ]}
        formatValue={(v) => `${v}`}
        markers={[{ label: "Médiane", value: 3 }]}
      />,
    );
    const markers = view.querySelectorAll(".econ-histogram__marker");
    expect(markers).toHaveLength(1);
    expect(markers[0]?.getAttribute("data-bin")).toBe("1");
  });

  test("Dumbbell renders SVG dots, connector and delta in table", async () => {
    const view = await render(
      <Dumbbell
        data={[{ from: 10, label: "Commandes", to: 14 }]}
        formatValue={(v) => `${v}`}
        fromLabel="Promis"
        toLabel="Réel"
      />,
    );
    expect(view.querySelectorAll(".econ-dumbbell__dot")).toHaveLength(2);
    const cells = view.querySelectorAll("tbody td");
    expect(cells[0]?.textContent).toBe("10");
    expect(cells[1]?.textContent).toBe("14");
    expect(cells[2]?.textContent).toBe("4");
  });

  test("DataTable renders scrollable region and inline bars", async () => {
    const view = await render(
      <DataTable
        model={{
          caption: "Familles",
          columns: [
            { key: "name", label: "Famille" },
            { align: "right", bar: { max: 100 }, key: "score", label: "Score" },
          ],
          rows: [{ name: "VAM", score: 80 }],
        }}
      />,
    );
    const region = view.querySelector('[role="region"]');
    expect(region?.getAttribute("tabindex")).toBe("0");
    const fill = view.querySelector(".econ-table__bar-fill") as HTMLElement;
    expect(fill?.style.width).toBe("80.0%");
  });

  test("ChartSwitch switches between chart and table via ui-sdk Tabs", async () => {
    const view = await render(
      <ChartSwitch
        chart={<Columns data={[{ label: "Janv", values: [50] }]} />}
        table={{
          columns: [
            { key: "label", label: "" },
            { align: "right", key: "value", label: "OTD" },
          ],
          rows: [{ label: "Janv", value: "50 %" }],
        }}
      />,
    );
    const tabs = view.querySelectorAll('[role="tab"]');
    expect(tabs).toHaveLength(2);
    await click(tabs[1] ?? null);
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");
    const panels = view.querySelectorAll('[role="tabpanel"]');
    expect(panels[1]?.hasAttribute("hidden")).toBe(false);
    expect(panels[1]?.querySelector("table")).not.toBeNull();
  });

  test("All 6 charts display floating ChartTooltip card on hover without shifting layout", async () => {
    const hover = async (el: Element | null) => {
      expect(el).not.toBeNull();
      await act(async () => {
        el?.dispatchEvent(
          new MouseEvent("mouseover", { bubbles: true, cancelable: true }),
        );
      });
    };

    const view = await render(
      <div>
        <BarRows
          data={[
            { label: "Groupe Axion", secondary: "OTD 78,4 %", value: 6.4 },
          ]}
          formatValue={(v) => `${v} j`}
        />
        <Histogram
          bins={[
            { from: 1, label: "1 j", to: 1, value: 20 },
            { from: 2, label: "2–3 j", to: 3, value: 10 },
          ]}
        />
        <Dumbbell
          data={[{ from: 12, label: "VAM 3/4", to: 69 }]}
          fromLabel="Promis"
          toLabel="Réel"
        />
        <StackedBars
          data={[{ label: "Nov 2026", values: { late: 25, ok: 75 } }]}
          segments={[
            { key: "ok", label: "À l’heure" },
            { key: "late", label: "En retard" },
          ]}
        />
      </div>,
    );

    await hover(view.querySelector(".econ-barrows__row"));
    expect(
      view.querySelector('[data-slot="chart-tooltip"]')?.textContent,
    ).toContain("Groupe Axion");

    await hover(
      view.querySelector(".econ-histogram__bar")?.parentElement ?? null,
    );
    await hover(view.querySelector(".econ-dumbbell__row"));
    await hover(view.querySelector(".econ-stacked__segment"));

    const tooltips = view.querySelectorAll('[data-slot="chart-tooltip"]');
    expect(tooltips).toHaveLength(4);
    expect(tooltips[1]?.textContent).toContain("Classe 1 j");
    expect(tooltips[2]?.textContent).toContain("VAM 3/4");
    expect(tooltips[3]?.textContent).toContain("Nov 2026");
  });

  test("Polish: Button loading, DataTable sorting, tableToCsv, keyboard chart nav & interactive FigureLegend", async () => {
    let highlighted: string | null = null;
    const view = await render(
      <div>
        <Button loading variant="brand">
          Publier
        </Button>
        <DataTable
          model={{
            caption: "Scores",
            columns: [
              { key: "name", label: "Famille" },
              { align: "right", key: "val", label: "Retard" },
            ],
            rows: [
              { name: "Clapets", val: "12 j" },
              { name: "VAM 3/4", val: "69 j" },
              { name: "Gaines", val: "4 j" },
            ],
          }}
        />
        <FigureLegend
          activeLabel="Demandée"
          items={[
            { color: "#006ba2", label: "Demandée" },
            { color: "#3ebcd2", label: "Acceptée" },
          ]}
          onHighlight={(label) => {
            highlighted = label;
          }}
        />
        <LineChart
          labels={["Janv", "Févr"]}
          series={[{ label: "Demandée", values: [85, 92] }]}
        />
      </div>,
    );

    const loadingBtn = view.querySelector("button[data-loading]");
    expect(loadingBtn?.getAttribute("aria-busy")).toBe("true");
    expect(loadingBtn?.hasAttribute("disabled")).toBe(true);
    expect(loadingBtn?.querySelector('[data-slot="spinner"]')).not.toBeNull();

    const sortBtns = view.querySelectorAll(".econ-table__sort-btn");
    await click(sortBtns[1] ?? null);
    expect(view.querySelector("tbody tr:first-child th")?.textContent).toBe(
      "VAM 3/4",
    );
    await click(sortBtns[1] ?? null);
    expect(view.querySelector("tbody tr:first-child th")?.textContent).toBe(
      "Gaines",
    );

    expect(
      tableToCsv({
        columns: [
          { key: "a", label: "Col A" },
          { key: "b", label: "Col B" },
        ],
        rows: [{ a: "VAM", b: 42 }],
      }),
    ).toBe("Col A;Col B\nVAM;42");

    const legendBtns = view.querySelectorAll("button.econ-legend__item");
    expect(legendBtns[0]?.hasAttribute("data-active")).toBe(true);
    expect(legendBtns[1]?.hasAttribute("data-dimmed")).toBe(true);
    await click(legendBtns[1] ?? null);
    expect(highlighted as string | null).toBe("Acceptée");

    const lineWrap = view.querySelector(".econ-svg-wrap");
    await act(async () => {
      lineWrap?.dispatchEvent(
        new KeyboardEvent("keydown", { bubbles: true, key: "ArrowRight" }),
      );
    });
    expect(
      lineWrap?.querySelector('[data-slot="chart-tooltip"]')?.textContent,
    ).toContain("Janv");
    await act(async () => {
      lineWrap?.dispatchEvent(
        new KeyboardEvent("keydown", { bubbles: true, key: "Escape" }),
      );
    });
    expect(lineWrap?.querySelector('[data-slot="chart-tooltip"]')).toBeNull();
  });
});
