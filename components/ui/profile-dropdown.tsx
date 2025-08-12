"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import {
  Dropdown,
  DropdownItem,
  DropdownItems,
  DropdownTrigger,
} from "@/components/ui/dropdown";
import { ChevronDown, LayoutGrid, LogOut, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const ProfileDropdown = () => {
  return (
    <Dropdown>
      <DropdownTrigger
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "h-auto p-0 hover:bg-transparent",
        )}
      >
        <Avatar>
          <AvatarImage src="" alt="Profile image" />
          <AvatarFallback>T</AvatarFallback>
        </Avatar>
        <span className="max-w-40 truncate text-base">Admin</span>
        <ChevronDown className="opacity-60" aria-hidden="true" />
      </DropdownTrigger>
      <DropdownItems>
        <DropdownItem>
          <Link href="/admin">
            <LayoutGrid className="icon opacity-60" aria-hidden="true" />
            <span>Dashboard</span>
          </Link>
        </DropdownItem>
        <DropdownItem>
          <Link href="/admin/profile">
            <UserRound className="icon opacity-60" aria-hidden="true" />
            <span>Profile</span>
          </Link>
        </DropdownItem>
        <DropdownItem>
          <button onClick={() => {}}>
            <LogOut className="icon opacity-60" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </DropdownItem>
      </DropdownItems>
    </Dropdown>
  );
};

export default ProfileDropdown;
