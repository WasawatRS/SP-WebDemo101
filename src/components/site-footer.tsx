import Link from "next/link";
import { BrandMark } from "@/components/brand-logo";
import { IconClock, IconMail, IconMapPin, IconPhone } from "@/components/icons";
import { services } from "@/lib/content";
import { navItems, site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <BrandMark className="h-12 w-12" />
            <div className="leading-tight">
              <p className="text-xs text-white/60">{site.nameTh}</p>
              <p className="font-display text-lg font-semibold text-white">{site.nameEn}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{site.slogan}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-xs font-medium text-accent">
            ใบอนุญาตเลขที่ {site.license}
          </p>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-display text-sm font-semibold tracking-wide text-white">เมนู</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-semibold tracking-wide text-white">
            ขอบเขตการให้บริการ
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.title} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-400" />
                {s.title}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-semibold tracking-wide text-white">ติดต่อเรา</h2>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex gap-3">
              <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua-400" />
              <span>{site.address}</span>
            </li>
            <li className="flex gap-3">
              <IconPhone className="mt-0.5 h-4 w-4 shrink-0 text-aqua-400" />
              <a href={site.phoneHref} className="font-semibold text-white transition-colors hover:text-accent">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <IconMail className="mt-0.5 h-4 w-4 shrink-0 text-aqua-400" />
              <a href={site.emailHref} className="break-all transition-colors hover:text-accent">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-aqua-400" />
              <span>{site.serviceHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
          <p>
            © 2569 {site.nameTh} · {site.nameEn}
          </p>
          <p>เว็บไซต์เพื่อการนำเสนอภาพลักษณ์และผลงานบริษัท</p>
        </div>
      </div>
    </footer>
  );
}
