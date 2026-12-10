import Image from "next/image";
import Link from "next/link";
import { contact, getNavItems, site } from "@/lib/site-data";
import { CTAButton } from "./cta-button";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--dark)] text-[var(--surface)]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.3fr_0.8fr_0.9fr] lg:px-10">
        <div>
          <Image
            alt={site.name}
            className="h-28 w-auto brightness-0 invert sm:h-32"
            height={1086}
            sizes="(max-width: 639px) 149px, 171px"
            src="/brand/logo-stacked-mono-dark.png"
            width={1448}
          />
          <p className="mt-4 max-w-md text-base leading-7 text-white/72">
            Chata Lutiše na prenájom pre pokojný oddych a spoločné chvíle.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <CTAButton href={site.ctaHref} variant="light">
              {site.primaryCta}
            </CTAButton>
            <CTAButton href="/ubytovanie" variant="ghost">
              Pozrieť ubytovanie
            </CTAButton>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase text-white/58">Navigácia</p>
          <nav className="mt-4 grid gap-2" aria-label="Navigácia v pätičke">
            {getNavItems().map((item) => (
              <div className="grid gap-2" key={item.href}>
                <Link
                  className="text-sm text-white/72 transition hover:text-white"
                  href={item.href}
                >
                  {item.label}
                </Link>
                {item.children?.map((child) => (
                  <Link
                    className="pl-3 text-sm text-white/52 transition hover:text-white"
                    href={child.href}
                    key={child.href}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase text-white/58">Kontakt</p>
          <address className="mt-4 grid gap-2 text-sm not-italic leading-6 text-white/72">
            <span>{contact.address}</span>
            <a className="transition hover:text-white" href={contact.phoneHref}>
              {contact.phone}
            </a>
            <a className="transition hover:text-white" href={contact.emailHref}>
              {contact.email}
            </a>
            <span>{contact.parking}</span>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Krátkodobé ubytovanie na chate v obci Lutiše.</span>
        </div>
      </div>
    </footer>
  );
}
