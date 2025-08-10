"use client";

import { cn } from "@/lib/utils";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  MenuButtonProps,
  MenuItemsProps,
  MenuItemProps,
} from "@headlessui/react";
import Link from "next/link";

// Root
const Dropdown = ({ children, ...props }: { children: React.ReactNode }) => {
  return <Menu {...props}>{children}</Menu>;
};

// Trigger
const DropdownTrigger = ({ children, ...props }: MenuButtonProps) => {
  return <MenuButton {...props}>{children}</MenuButton>;
};

// Dropdown Items
const DropdownItems = ({ children, className }: MenuItemsProps) => {
  return (
    <MenuItems
      transition
      anchor="bottom end"
      className={cn(
        "z-40 min-w-40 origin-top-right rounded border bg-card p-1.5 shadow-lg transition duration-100 ease-out [--anchor-gap:--spacing(2)] focus:outline-hidden data-closed:scale-95 data-closed:opacity-0",
        className,
      )}
    >
      {children}
    </MenuItems>
  );
};

// Dropdown Item
const DropdownItem = ({ children, ...props }: MenuItemProps<"button">) => {
  return (
    <MenuItem
      className={cn(
        "flex w-full items-center gap-2 rounded px-2.5 py-1.5 data-focus:bg-muted",
      )}
      {...props}
    >
      {children}
    </MenuItem>
  );
};

export { Dropdown, DropdownTrigger, DropdownItems, DropdownItem };
