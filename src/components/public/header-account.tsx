import Link from "next/link";
import { UserMenu } from "@/components/account/user-menu";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/session";
import { homeFor } from "@/types/user";
import { MobileAccount } from "./mobile-account";

/** Login buttons for visitors, the dashboard and account menu for signed-in users. */
export async function HeaderAccount() {
  const user = await getCurrentUser();
  if (user) {
    return (
      <>
        <Button asChild variant="ghost">
          <Link href={homeFor[user.role]}>Dashboard</Link>
        </Button>
        <UserMenu user={user} />
      </>
    );
  }
  return (
    <>
      <Button asChild variant="ghost">
        <Link href="/login">Log in</Link>
      </Button>
      <Button asChild>
        <Link href="/register">Register</Link>
      </Button>
    </>
  );
}

export async function HeaderAccountMobile() {
  return <MobileAccount user={await getCurrentUser()} />;
}
