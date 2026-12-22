"use client";

import { LogOutIcon, MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { Avatar } from "@/components/account/avatar";
import { logOut } from "@/components/account/log-out";
import { UserMenu } from "@/components/account/user-menu";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { homeFor, roleLabel } from "@/types/user";
import { useUser } from "./dashboard-providers";
import { navFor, type NavItem } from "./nav-items";
import { NotificationBell } from "./notification-bell";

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

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const user = useUser();
  const items = navFor[user.role];
  // A request's own page keeps "Requests" marked. The overview matches only itself.
  const isCurrent = ({ href }: NavItem) =>
    pathname === href || (href !== homeFor[user.role] && pathname.startsWith(`${href}/`));

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[16rem_1fr]">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-forest px-4 py-3 text-ground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <aside className="sticky top-0 hidden h-svh flex-col overflow-y-auto border-r bg-card p-4 lg:flex">
        <Link href="/" aria-label="Nirmol home" className="self-start rounded-md px-2 py-3">
          <Logo />
        </Link>
        <nav aria-label="Dashboard" className="mt-5">
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.href}>
                <NavLink item={item} current={isCurrent(item)} />
              </li>
            ))}
          </ul>
        </nav>
        <Button
          variant="ghost"
          className="mt-auto justify-start text-[0.9375rem] font-medium text-muted-foreground"
          onClick={() => void logOut()}
        >
          <LogOutIcon /> Log out
        </Button>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b bg-ground px-4 sm:px-6 lg:px-10">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open dashboard menu">
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 gap-0">
              <SheetHeader className="border-b">
                <SheetTitle>
                  <Logo />
                </SheetTitle>
                <SheetDescription className="sr-only">Dashboard menu</SheetDescription>
              </SheetHeader>
              <nav aria-label="Dashboard" className="overflow-y-auto p-3">
                <ul className="space-y-1">
                  {items.map((item) => (
                    <li key={item.href}>
                      <SheetClose asChild>
                        <NavLink item={item} current={isCurrent(item)} />
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto space-y-3 border-t p-4">
                <div className="flex items-center gap-3">
                  <Avatar name={user.name} image={user.image} />
                  <div className="min-w-0 leading-tight">
                    <p className="truncate font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{roleLabel[user.role]}</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full" onClick={() => void logOut()}>
                  <LogOutIcon /> Log out
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          <Link href="/" aria-label="Nirmol home" className="rounded-md lg:hidden">
            <Logo />
          </Link>
          <NotificationBell className="ml-auto" />
          <div className="hidden sm:block">
            <UserMenu user={user} />
          </div>
        </header>
        <main id="main" className="px-4 pt-6 pb-24 sm:px-6 lg:px-10 lg:pt-8">
          {children}
        </main>
      </div>
    </div>
  );
}
