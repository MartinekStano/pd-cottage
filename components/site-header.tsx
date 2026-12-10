import Image from "next/image";
import Link from "next/link";
import { getNavItems, site } from "@/lib/site-data";
import { CTAButton } from "./cta-button";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

const desktopLinkBase =
  "whitespace-nowrap rounded-full py-2 text-sm font-semibold transition";
const desktopLinkPlain =
  "px-3 text-[var(--muted)] hover:bg-[var(--bg)] hover:text-[var(--text)]";
const desktopLinkFeatured =
  "border border-[var(--clay)] bg-[var(--clay)] px-4 text-white shadow-sm hover:border-[var(--accent)] hover:bg-[var(--accent)]";

export function SiteHeader() {
  const navItems = getNavItems();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex min-h-28 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:min-h-32 sm:px-8 lg:px-10">
        <Link
          className="group flex min-w-0 items-center gap-3"
          href="/"
          aria-label="Pallov Dvor domov"
        >
          <Image
            alt={site.name}
            className="h-20 w-auto shrink-0 transition duration-300 group-hover:opacity-80 sm:h-24"
            height={887}
            sizes="(max-width: 639px) 160px, 192px"
            src={site.brandLogo}
            width={1774}
          />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Hlavná navigácia">
          {navItems.map((item) =>
            item.children?.length ? (
              <div className="group relative" key={item.href}>
                <NavLink
                  activePaths={item.children.map((child) => child.href)}
                  className={`${desktopLinkBase} ${
                    item.featured ? desktopLinkFeatured : desktopLinkPlain
                  } flex items-center gap-1.5`}
                  href={item.href}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="mt-[-3px] h-1.5 w-1.5 rotate-45 border-b border-r border-current transition group-hover:rotate-[225deg] group-focus-within:rotate-[225deg]"
                  />
                </NavLink>
                <div className="invisible absolute left-0 top-full min-w-48 origin-top-left translate-y-1 scale-[0.97] pt-2 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100 motion-reduce:translate-y-0 motion-reduce:scale-100">
                  <div className="grid gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xl">
                    {item.children.map((child) => (
                      <NavLink
                        className="rounded-md px-3 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--bg)]"
                        href={child.href}
                        key={child.href}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                className={`${desktopLinkBase} ${
                  item.featured ? desktopLinkFeatured : desktopLinkPlain
                }`}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden xl:block">
          <CTAButton href={site.ctaHref}>{site.headerCta}</CTAButton>
        </div>

        <MobileMenu items={navItems} />
      </div>
    </header>
  );
}
