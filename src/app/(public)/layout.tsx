import { Suspense } from "react";
import { ChatAssistant } from "@/components/chat/chat-assistant";
import { HeaderAccount, HeaderAccountMobile } from "@/components/public/header-account";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";
import { Skeleton } from "@/components/ui/skeleton";
import { getCategories } from "@/lib/catalog";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-forest px-4 py-3 text-ground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader
        account={
          <Suspense fallback={<Skeleton className="h-11 w-44" />}>
            <HeaderAccount />
          </Suspense>
        }
        mobileAccount={
          <Suspense fallback={<Skeleton className="h-13 w-full" />}>
            <HeaderAccountMobile />
          </Suspense>
        }
      />
      <main id="main">{children}</main>
      <SiteFooter categories={await getCategories()} />
      <ChatAssistant />
    </>
  );
}
