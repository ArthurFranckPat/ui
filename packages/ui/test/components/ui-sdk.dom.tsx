// Runs in its own `bun test` process (see the root `test` script): other test
// files mock Base UI modules process-wide, which would break a real render.
import { afterEach, describe, expect, test } from "bun:test";
import { GlobalRegistrator } from "@happy-dom/global-registrator";
import type { ReactElement } from "react";

GlobalRegistrator.register();
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const { act } = await import("react");
const { createRoot } = await import("react-dom/client");
const { Switch } = await import("../../src/components/switch");
const { Tabs, TabsList, TabsPanel, TabsTab } = await import(
  "../../src/components/tabs"
);
const {
  Popover,
  PopoverCreateHandle,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} = await import("../../src/components/popover");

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

describe("Switch", () => {
  test("toggles and keeps coss slots", async () => {
    let checked: boolean | undefined;
    const view = await render(
      <Switch
        aria-label="Airplane mode"
        onCheckedChange={(next) => {
          checked = next;
        }}
      />,
    );
    const control = view.querySelector('[data-slot="switch"]');
    expect(control?.getAttribute("role")).toBe("switch");
    expect(control?.hasAttribute("data-unchecked")).toBe(true);
    expect(view.querySelector('[data-slot="switch-thumb"]')).not.toBeNull();

    await click(control);
    expect(checked).toBe(true);
    expect(control?.hasAttribute("data-checked")).toBe(true);
    expect(control?.getAttribute("aria-checked")).toBe("true");
  });
});

describe("Tabs", () => {
  test("selects tabs and keeps coss slots", async () => {
    const view = await render(
      <Tabs defaultValue="a">
        <TabsList aria-label="Sections">
          <TabsTab value="a">A</TabsTab>
          <TabsTab value="b">B</TabsTab>
        </TabsList>
        <TabsPanel value="a">Panel A</TabsPanel>
        <TabsPanel value="b">Panel B</TabsPanel>
      </Tabs>,
    );
    const tabs = view.querySelectorAll('[data-slot="tabs-tab"]');
    expect(tabs).toHaveLength(2);
    expect(view.querySelector('[data-slot="tabs-indicator"]')).not.toBeNull();
    expect(tabs[0]?.hasAttribute("data-selected")).toBe(true);
    expect(view.querySelector('[data-slot="tabs-panel"]')?.textContent).toBe(
      "Panel A",
    );

    await click(tabs[1] ?? null);
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");
    expect(view.textContent).toContain("Panel B");
  });
});

describe("Popover", () => {
  test("opens from its trigger", async () => {
    const view = await render(
      <Popover>
        <PopoverTrigger>Share</PopoverTrigger>
        <PopoverPopup>
          <PopoverTitle>Share this document</PopoverTitle>
        </PopoverPopup>
      </Popover>,
    );
    await click(view.querySelector('[data-slot="popover-trigger"]'));
    const popup = document.querySelector('[data-slot="popover-content"]');
    expect(popup?.getAttribute("role")).toBe("dialog");
    expect(
      popup?.querySelector('[data-slot="popover-viewport"]'),
    ).not.toBeNull();
    expect(popup?.textContent).toContain("Share this document");
  });

  test("renders the payload of a detached trigger", async () => {
    const handle = PopoverCreateHandle<string>();
    const view = await render(
      <div>
        <PopoverTrigger handle={handle} payload="Notifications">
          Bell
        </PopoverTrigger>
        <PopoverTrigger handle={handle} payload="Profile">
          User
        </PopoverTrigger>
        <Popover handle={handle}>
          {({ payload }) => (
            <PopoverPopup aria-label={payload ?? "Popover"}>
              {payload}
            </PopoverPopup>
          )}
        </Popover>
      </div>,
    );
    const triggers = view.querySelectorAll('[data-slot="popover-trigger"]');
    await click(triggers[1] ?? null);
    await act(async () => {
      await Promise.resolve();
    });
    expect(
      document.querySelector('[data-slot="popover-content"]')?.textContent,
    ).toBe("Profile");
  });
});
