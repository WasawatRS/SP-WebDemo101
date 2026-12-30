import Link from "next/link";
import { IconArrowRight, IconHome } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-center text-white sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,181,173,0.28),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <p className="font-display text-7xl font-semibold text-accent sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
          ไม่พบหน้าที่คุณกำลังค้นหา
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy-100/75 sm:text-base">
          หน้าเว็บที่ท่านต้องการอาจถูกย้ายหรือไม่มีอยู่อีกแล้ว
          กรุณากลับไปยังหน้าแรกหรือติดต่อเราเพื่อสอบถามข้อมูลเพิ่มเติม
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-accent">
            <IconHome className="h-4 w-4" />
            กลับหน้าแรก
          </Link>
          <Link href="/contact" className="btn btn-outline-light">
            ติดต่อเรา
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
