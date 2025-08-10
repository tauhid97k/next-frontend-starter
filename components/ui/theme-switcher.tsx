"use client";

import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { buttonVariants } from "@/components/ui/button";
import {
  Dropdown,
  DropdownItems,
  DropdownItem,
  DropdownTrigger,
} from "@/components/ui/dropdown";
import { cn } from "@/lib/utils";

export function ThemeSwitcher() {
  const { setTheme } = useTheme();

  return (
    <Dropdown>
      <DropdownTrigger
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
      >
        <Sun className="size-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <Moon className="absolute size-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        <span className="sr-only">Toggle theme</span>
      </DropdownTrigger>
      <DropdownItems>
        <DropdownItem>
          <button onClick={() => setTheme("light")}>
            <Sun className="icon opacity-60" aria-hidden="true" />
            <span>Light</span>
          </button>
        </DropdownItem>
        <DropdownItem>
          <button onClick={() => setTheme("dark")}>
            <Moon className="icon opacity-60" aria-hidden="true" />
            <span>Dark</span>
          </button>
        </DropdownItem>
        <DropdownItem>
          <button onClick={() => setTheme("system")}>
            <Monitor className="icon opacity-60" aria-hidden="true" />
            <span>System</span>
          </button>
        </DropdownItem>
      </DropdownItems>
    </Dropdown>
  );
}
