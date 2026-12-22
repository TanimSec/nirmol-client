import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { STREAM_COLORS, streamVar } from "@/lib/streams";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <Link href="/" aria-label="Nirmol home" className="self-start rounded-md">
          <Logo />
        </Link>
        <main id="main" className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          {children}
        </main>
      </div>
      <div className="relative hidden lg:block" aria-hidden="true">
        <Image src="/images/bales.jpg" alt="" fill loading="eager" sizes="55vw" className="object-cover" />
        <div className="absolute inset-y-0 left-0 flex">
          {STREAM_COLORS.slice(0, 6).map((stream) => (
            <span key={stream} className="w-1.5" style={{ background: streamVar(stream) }} />
          ))}
        </div>
      </div>
    </div>
  );
}
