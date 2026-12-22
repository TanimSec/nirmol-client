"use client";

import Link from "next/link";
import { Avatar } from "@/components/account/avatar";
import { logOut } from "@/components/account/log-out";
import { Button } from "@/components/ui/button";
import { SheetClose } from "@/components/ui/sheet";
import { homeFor, profileFor, type CurrentUser } from "@/types/user";

function MenuButton({ href, children, outline }: { href: string; children: string; outline?: boolean }) {
  return (
    <SheetClose asChild>
      <Button asChild size="lg" variant={outline ? "outline" : "default"}>
        <Link href={href}>{children}</Link>
      </Button>
    </SheetClose>
  );
}

export function MobileAccount({ user }: { user: CurrentUser | null }) {
  if (!user) {
    return (
      <>
        <MenuButton href="/register">Register</MenuButton>
        <MenuButton href="/login" outline>
          Log in
        </MenuButton>
      </>
    );
  }
  return (
    <>
      <div className="flex items-center gap-3 pb-2">
        <Avatar name={user.name} image={user.image} />
        <div className="min-w-0">
          <p className="truncate font-medium">{user.name}</p>
          <p className="truncate text-sm text-muted-foreground">{user.email}</p>
        </div>
      </div>
      <MenuButton href={homeFor[user.role]}>Dashboard</MenuButton>
      <MenuButton href={profileFor[user.role]} outline>
        Profile
      </MenuButton>
      <Button size="lg" variant="ghost" onClick={() => void logOut()}>
        Log out
      </Button>
    </>
  );
}
