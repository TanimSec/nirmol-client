"use client";

import { BellIcon, MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { customerNav, type NavItem } from "./nav-items";

function NavLink({
  item,
  current,
  ...props
}: { item: NavItem; current: boolean } & Omit<React.ComponentProps<typeof Link>, "href">) {
  return (
    <Link
      {...props}
      href={item.href}
      aria-current={current ? "page" : undefined}
      className={cn(
        "flex h-11 items-center gap-3 rounded-lg px-3 text-[0.9375rem] font-medium transition-colors",
        current ? "bg-forest text-ground" : "text-muted-foreground hover:bg-wash hover:text-ink",
      )}
    >
      <item.icon aria-hidden="true" className="size-[1.125rem]" strokeWidth={2} />
      {item.label}
    </Link>
  );
}

export interface ShellUser {
  name: string;
  roleLabel: string;
}

function UserSummary({ user }: { user: ShellUser }) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-full bg-forest-wash text-sm font-semibold text-forest"
      >
        {initials}
      </span>
      <div className="min-w-0 leading-tight">
        <p className="truncate font-medium">{user.name}</p>
        <p className="text-sm text-muted-foreground">{user.roleLabel}</p>
      </div>
    </div>
  );
}

export function DashboardShell({ user, children }: { user: ShellUser; children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="sticky top-0 hidden h-svh flex-col border-r bg-card p-4 lg:flex">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Nirmol home" className="rounded-md px-2 py-3">
            <Logo />
          </Link>
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <BellIcon />
          </Button>
        </div>
        <nav aria-label="Dashboard" className="mt-5">
          <ul className="space-y-1">
            {customerNav.map((item) => (
              <li key={item.href}>
                <NavLink item={item} current={pathname === item.href} />
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto border-t px-2 pt-4">
          <UserSummary user={user} />
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-ground px-4 lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open dashboard menu">
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 gap-0">
              <SheetHeader className="border-b">
                <SheetTitle>
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Dashboard" className="p-3">
                <ul className="space-y-1">
                  {customerNav.map((item) => (
                    <li key={item.href}>
                      <SheetClose asChild>
                        <NavLink item={item} current={pathname === item.href} />
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto border-t p-4">
                <UserSummary user={user} />
              </div>
            </SheetContent>
          </Sheet>
          <Logo />
          <Button variant="ghost" size="icon" className="ml-auto" aria-label="Notifications">
            <BellIcon />
          </Button>
        </header>
        <main id="main" className="px-4 pt-6 pb-24 sm:px-6 lg:px-10 lg:pt-9">
          {children}
        </main>
      </div>
    </div>
  );
}
