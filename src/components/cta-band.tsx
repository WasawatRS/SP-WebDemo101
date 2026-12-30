import Link from "next/link";
import { IconArrowRight, IconPhone } from "@/components/icons";
import { site } from "@/lib/site";

export default function CtaBand({
  title = "พร้อมยกระดับความปลอดภัยให้กับสถานที่ของคุณหรือยัง?",
  description = "ให้ทีมงานของเราลงพื้นที่สำรวจและประเมินความเสี่ยง พร้อมจัดทำข้อเสนอที่เหมาะสมกับพื้นที่ของคุณโดยไม่มีค่าใช้จ่าย",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(245,197,24,0.16),transparent_50%)]"
        aria-hidden="true"
      />
      <div className="container-page relative flex flex-col items-start justify-between gap-8 py-14 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold leading-snug sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-100/80 sm:text-base">{description}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/contact#inquiry" className="btn btn-accent">
            ขอใบเสนอราคา
            <IconArrowRight className="h-4 w-4" />
          </Link>
          <a href={site.phoneHref} className="btn btn-outline-light">
            <IconPhone className="h-4 w-4" />
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
