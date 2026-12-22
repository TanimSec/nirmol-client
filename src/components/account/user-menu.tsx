"use client";

import { ChevronDownIcon, LayoutDashboardIcon, LogOutIcon, UserIcon } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { homeFor, profileFor, roleLabel, type CurrentUser } from "@/types/user";
import { Avatar } from "./avatar";
import { logOut } from "./log-out";

export function UserMenu({ user }: { user: CurrentUser }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex h-12 items-center gap-2.5 rounded-lg px-1.5 text-left hover:bg-wash">
        <Avatar name={user.name} image={user.image} />
        <span className="max-w-36 truncate font-medium">{user.name}</span>
        <ChevronDownIcon aria-hidden="true" className="size-4 text-muted-foreground" />
        <span className="sr-only">Account menu</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="font-normal">
          <span className="block truncate font-medium">{user.name}</span>
          <span className="block truncate text-sm text-muted-foreground">{user.email}</span>
          <span className="block text-sm text-muted-foreground">{roleLabel[user.role]}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="h-11">
          <Link href={homeFor[user.role]}>
            <LayoutDashboardIcon /> Dashboard
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="h-11">
          <Link href={profileFor[user.role]}>
            <UserIcon /> Profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem className="h-11" onSelect={() => void logOut()}>
          <LogOutIcon /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
