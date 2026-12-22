import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { STREAM_COLORS, streamVar } from "@/lib/streams";

/** Shared by the error pages. */
export function StatusPage({
  code,
  title,
  text,
  children,
}: {
  code: string;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="wrap py-6">
        <Link href="/" aria-label="Nirmol home" className="inline-block rounded-md">
          <Logo />
        </Link>
      </header>
      <main id="main" className="wrap flex flex-1 flex-col justify-center py-12">
        <p className="tnum text-lg font-semibold text-forest">Error {code}</p>
        <h1 className="mt-3 max-w-[18ch] text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)]">{title}</h1>
        <p className="mt-5 max-w-[52ch] text-lg text-muted-foreground">{text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>
      </main>
      <div aria-hidden="true">
        {STREAM_COLORS.slice(0, 6).map((stream) => (
          <span key={stream} className="block h-1.5" style={{ background: streamVar(stream) }} />
        ))}
      </div>
    </div>
  );
}
