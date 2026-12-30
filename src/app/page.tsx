import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/cta-band";
import {
  IconArrowRight,
  IconBuilding,
  IconCheck,
  IconFactory,
  IconGraduationCap,
  IconHome,
  IconLandmark,
  IconMapPin,
  IconRadar,
  IconShield,
  IconStore,
  IconUserCheck,
} from "@/components/icons";
import { highlights, reasons, services, stats } from "@/lib/content";
import { categoryLabels, featuredProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const highlightIcons = {
  "user-check": IconUserCheck,
  graduation: IconGraduationCap,
  radar: IconRadar,
} as const;

const serviceIcons = {
  home: IconHome,
  building: IconBuilding,
  factory: IconFactory,
  office: IconBuilding,
  store: IconStore,
  landmark: IconLandmark,
} as const;

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(20,181,173,0.3),transparent_50%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.035)_0px,rgba(255,255,255,0.035)_2px,transparent_2px,transparent_16px)]"
          aria-hidden="true"
        />

        <div className="container-page relative grid items-center gap-14 py-14 sm:py-18 lg:grid-cols-12 lg:gap-8 lg:py-24">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent">
              <IconShield className="h-4 w-4" />
              ใบอนุญาตเลขที่ {site.license} · ตาม พ.ร.บ. ธุรกิจรักษาความปลอดภัย พ.ศ. 2558
            </p>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.15] sm:text-5xl lg:text-6xl">
              ยกระดับมาตรฐานความปลอดภัย
              <span className="mt-2 block text-accent">ด้วยหัวใจและวินัยแบบมืออาชีพ</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-100/80 sm:text-lg">
              {site.nameTh} ให้บริการรักษาความปลอดภัยครบวงจรสำหรับหมู่บ้านจัดสรร คอนโดมิเนียม
              โรงงาน อาคารสำนักงาน ตลาด และหน่วยงานราชการ ในพื้นที่สงขลา หาดใหญ่ และภาคใต้
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact#inquiry" className="btn btn-accent">
                ขอใบเสนอราคา
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/portfolio" className="btn btn-outline-light">
                ดูผลงานของเรา
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-100/80">
              {[
                "ตรวจประวัติอาชญากรรม 100%",
                "พนักงานมีใบอนุญาต รภ.7 ทุกคน",
                "ดูแลตลอด 24 ชั่วโมง",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-aqua-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
              <div className="relative aspect-[6/7] overflow-hidden rounded-3xl border border-white/10 bg-navy-900 shadow-2xl">
                <Image
                  src="/images/hero-guard.svg"
                  alt="ภาพจำลองเจ้าหน้าที่รักษาความปลอดภัย เอสพี 2569 ปฏิบัติหน้าที่"
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 80vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute -top-3 right-0 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-navy-950 shadow-lg sm:-right-3">
                พร้อมดูแล 24 ชั่วโมง
              </div>

              <div className="absolute -bottom-6 -left-3 flex max-w-[250px] items-center gap-3 rounded-2xl bg-white p-4 text-navy-950 shadow-xl sm:-left-8">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-aqua-50 text-aqua-700">
                  <IconUserCheck className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-display text-sm font-semibold">
                    คัดกรองเข้มข้น 100%
                  </span>
                  <span className="block text-xs text-navy-500">
                    ตรวจประวัติก่อนปฏิบัติหน้าที่
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-navy-900/60">
          <div className="container-page grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-semibold text-accent sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-navy-100/70 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">จุดเด่นของเรา</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              มาตรฐานที่เรายึดถือในทุกการปฏิบัติงาน
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {highlights.map((highlight, index) => {
              const Icon = highlightIcons[highlight.icon];
              return (
                <article key={highlight.title} className="card relative p-6 sm:p-7">
                  <span className="absolute right-6 top-5 font-display text-4xl font-semibold text-navy-100">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-accent">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-navy-950">
                    {highlight.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">
                    {highlight.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-navy-50">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">ขอบเขตการให้บริการ</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              ดูแลได้ครบทุกประเภทสถานที่
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-600 sm:text-base">
              เราประเมินความเสี่ยงและออกแบบแนวทางการปฏิบัติงานให้เหมาะสมกับลักษณะของแต่ละพื้นที่
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = serviceIcons[service.icon];
              return (
                <article
                  key={service.title}
                  className="rounded-2xl border border-navy-100 bg-white p-6 transition-colors hover:border-aqua-300"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-aqua-50 text-aqua-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-navy-950">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-navy-900">
              <Image
                src="/images/training/training-yard.svg"
                alt="ภาพจำลองลานฝึกภาคปฏิบัติของเจ้าหน้าที่รักษาความปลอดภัย"
                fill
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-navy-950/85 p-5 text-white backdrop-blur">
                <p className="font-display text-lg font-semibold">
                  บริหารโดยอดีตนายตำรวจระดับผู้กำกับการ (ผกก.)
                </p>
                <p className="mt-1.5 text-sm text-navy-100/75">
                  ตรวจหน้างานด้วยตนเองทุกพื้นที่ พร้อมทีมสายตรวจและรายงานผลแบบเรียลไทม์
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow">ทำไมต้องเลือกเรา</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              ความปลอดภัยที่วางใจได้ เพราะเราดูแลเหมือนบ้านของเราเอง
            </h2>

            <ul className="mt-8 space-y-6">
              {reasons.map((reason) => (
                <li key={reason.title} className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-aqua-50 text-aqua-700">
                    <IconCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-navy-950">
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-600">
                      {reason.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-aqua-700 transition-colors hover:text-navy-900">
              รู้จักผู้บริหารและทีมงานของเรา
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-navy-50">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">ผลงานล่าสุด</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
                โครงการที่เราภูมิใจดูแล
              </h2>
            </div>
            <Link href="/portfolio" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-aqua-700 transition-colors hover:text-navy-900">
              ดูผลงานทั้งหมด
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="card group overflow-hidden transition-colors hover:border-aqua-300"
              >
                <span className="relative block aspect-[16/10] overflow-hidden bg-navy-900">
                  <Image
                    src={project.cover}
                    alt={`ภาพจำลองผลงานโครงการ ${project.title}`}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-navy-950/80 px-3 py-1 text-[11px] font-medium text-aqua-200 backdrop-blur">
                    {categoryLabels[project.category]}
                  </span>
                </span>
                <span className="block p-5">
                  <span className="block font-display text-lg font-semibold leading-snug text-navy-950 transition-colors group-hover:text-aqua-700">
                    {project.title}
                  </span>
                  <span className="mt-2 flex items-start gap-1.5 text-sm text-navy-500">
                    <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua-600" />
                    {project.location}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
