"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import BrandLogo from "@/components/brand-logo";
import { IconClock, IconClose, IconMenu, IconPhone } from "@/components/icons";
import { navItems, site } from "@/lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-navy-950 text-white/70 md:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <p>
            ใบอนุญาตประกอบธุรกิจรักษาความปลอดภัย เลขที่{" "}
            <span className="font-semibold text-accent">{site.license}</span>
          </p>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <IconClock className="h-3.5 w-3.5 text-aqua-400" />
              {site.serviceHours}
            </span>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-accent"
            >
              <IconPhone className="h-3.5 w-3.5 text-aqua-400" />
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-b border-white/10 bg-navy-900/95 backdrop-blur">
        <div className="container-page flex h-18 items-center justify-between gap-4 py-3">
          <BrandLogo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="เมนูหลัก">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-white/10 text-accent"
                    : "text-white/80 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact#inquiry" className="btn btn-accent hidden px-5 py-2.5 text-sm lg:inline-flex">
              ขอใบเสนอราคา
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
            >
              {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full border-t border-white/10 bg-navy-900 shadow-2xl lg:hidden"
          >
            <nav className="container-page flex flex-col gap-1 py-4" aria-label="เมนูมือถือ">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "bg-white/10 text-accent"
                      : "text-white/85 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
                <Link href="/contact#inquiry" onClick={closeMenu} className="btn btn-accent w-full">
                  ขอใบเสนอราคา
                </Link>
                <a href={site.phoneHref} onClick={closeMenu} className="btn btn-outline-light w-full">
                  <IconPhone className="h-4 w-4" />
                  {site.phone}
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
