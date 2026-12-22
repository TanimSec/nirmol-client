import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { SocialIcon } from "@/components/public/social-icons";
import { site } from "@/config/site";
import { STREAM_COLORS, streamVar } from "@/lib/streams";
import type { Category } from "@/types/catalog";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/waste-categories", label: "Categories" },
  { href: "/dashboard/request-pickup", label: "Request a pickup" },
];

const linkClass = "inline-block py-1.5 text-muted-foreground transition-colors hover:text-forest";

export function SiteFooter({ categories }: { categories: Category[] }) {
  return (
    <footer className="mt-auto border-t">
      <div aria-hidden="true">
        {STREAM_COLORS.slice(0, 6).map((stream) => (
          <span key={stream} className="block h-1" style={{ background: streamVar(stream) }} />
        ))}
      </div>
      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[36ch] text-muted-foreground">{site.description}</p>
          <ul className="mt-5 -ml-3 flex">
            {site.social.map((profile) => (
              <li key={profile.name}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Nirmol on ${profile.name}`}
                  className="grid size-11 place-items-center rounded-lg transition-colors hover:text-forest"
                >
                  <SocialIcon name={profile.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links">
          <h2 className="mb-3 text-base">Quick links</h2>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Waste categories" hidden={categories.length === 0}>
          <h2 className="mb-3 text-base">Waste categories</h2>
          <ul>
            {categories.slice(0, 6).map((category) => (
              <li key={category.id}>
                <Link href={`/waste-categories#${category.id}`} className={linkClass}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 text-base">Contact</h2>
          <address className="text-muted-foreground not-italic">
            <a href={`mailto:${site.email}`} className={linkClass}>
              {site.email}
            </a>
            <br />
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className={linkClass}>
              {site.phone}
            </a>
            <p className="py-1.5">{site.address}</p>
          </address>
        </div>
      </div>
      <div className="border-t">
        <div className="wrap flex flex-col gap-x-8 gap-y-2 pt-6 pb-24 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p className="sm:mr-auto">© 2026 {site.name}. All rights reserved.</p>
          <Link href="/privacy" className={linkClass}>
            Privacy Policy
          </Link>
          <Link href="/terms" className={linkClass}>
            Terms and Conditions
          </Link>
          <Link href="/credits" className={linkClass}>
            Photo credits
          </Link>
        </div>
      </div>
    </footer>
  );
}
