import type { ReactNode } from "react";
import * as ContextMenu from "@radix-ui/react-context-menu";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

export interface MenuEntry {
  id: string;
  label: string;
  keybinding?: string;
  run: () => void;
  separatorBefore?: boolean;
  disabled?: boolean;
}

function Items({ items, kind }: { items: MenuEntry[]; kind: "context" | "dropdown" }) {
  const Item = kind === "context" ? ContextMenu.Item : DropdownMenu.Item;
  const Separator = kind === "context" ? ContextMenu.Separator : DropdownMenu.Separator;
  return (
    <>
      {items.map((item) => (
        <div key={item.id} className="contents">
          {item.separatorBefore ? <Separator className="vsc-menu-separator" /> : null}
          <Item className="vsc-menu-item" disabled={item.disabled} onSelect={() => item.run()}>
            <span className="truncate">{item.label}</span>
            {item.keybinding ? <span className="vsc-menu-key">{item.keybinding}</span> : null}
          </Item>
        </div>
      ))}
    </>
  );
}

export function VscContextMenu({ items, children }: { items: MenuEntry[]; children: ReactNode }) {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger asChild>{children}</ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Content className="vsc-menu" collisionPadding={8}>
          <Items items={items} kind="context" />
        </ContextMenu.Content>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}

export function VscDropdown({ trigger, items, label, align = "start" }: { trigger: ReactNode; items: MenuEntry[]; label: string; align?: "start" | "end" }) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild aria-label={label}>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="vsc-menu" align={align} sideOffset={2} collisionPadding={8}>
          <Items items={items} kind="dropdown" />
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
