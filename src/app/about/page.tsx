import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/cta-band";
import PageHero from "@/components/page-hero";
import TeamDirectory from "@/components/team-directory";
import { IconCheck } from "@/components/icons";
import { orgStructure } from "@/lib/content";
import { site } from "@/lib/site";
import { gmPromise, mdMessage } from "@/lib/team";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา",
  description:
    "รู้จักบริษัท รักษาความปลอดภัย เอสพี 2569 จำกัด ผู้บริหาร ทีมงาน และโครงสร้างองค์กร พร้อมใบอนุญาตประกอบธุรกิจรักษาความปลอดภัยเลขที่ สข26900004",
};

type OrgItem = { title: string; people: string[] };

function OrgNode({ item, variant = "default" }: { item: OrgItem; variant?: "default" | "primary" | "accent" }) {
  const styles =
    variant === "primary"
      ? "border-navy-800 bg-navy-900 text-white"
      : variant === "accent"
        ? "border-aqua-300 bg-white ring-4 ring-aqua-100"
        : "border-navy-100 bg-white";

  return (
    <div className={`rounded-2xl border p-5 text-center ${styles}`}>
      <p
        className={`font-display text-base font-semibold ${
          variant === "primary" ? "text-accent" : "text-navy-950"
        }`}
      >
        {item.title}
      </p>
      <ul
        className={`mt-2 space-y-1 text-sm ${
          variant === "primary" ? "text-navy-100/80" : "text-navy-600"
        }`}
      >
        {item.people.map((person) => (
          <li key={person}>{person}</li>
        ))}
      </ul>
    </div>
  );
}

export default function AboutPage() {
  const [board, management, advisors, operations, support] = orgStructure;

  return (
    <>
      <PageHero
        eyebrow="เกี่ยวกับเรา"
        title="บริษัท รักษาความปลอดภัย เอสพี 2569 จำกัด"
        description="ทีมงานมืออาชีพที่เกิดจากประสบการณ์ภาคสนามทั้งด้านการรักษาความปลอดภัย การบริหาร และการปฏิบัติงานจริง พร้อมยกระดับมาตรฐานความปลอดภัยในพื้นที่สงขลา หาดใหญ่ และภาคใต้"
      />

      <section className="section-pad bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">ประวัติบริษัทและใบอนุญาต</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              มาตรฐานสากลที่เริ่มจากคนของเรา
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-navy-700">
              <p>
                {site.nameTh} ดำเนินงานโดย {mdMessage.name} (กรรมการผู้จัดการ)
                ซึ่งมีประสบการณ์ตรงจากงานตำรวจในระดับผู้กำกับการ
                พร้อมทีมผู้บริหารและที่ปรึกษาที่เชี่ยวชาญในด้านต่าง ๆ
              </p>
              <p>
                บริษัทจดทะเบียนและได้รับใบอนุญาตประกอบธุรกิจรักษาความปลอดภัยตามพระราชบัญญัติธุรกิจรักษาความปลอดภัย
                พ.ศ. 2558 เลขทะเบียน <span className="font-semibold text-navy-950">{site.license}</span>{" "}
                โดยพนักงานทุกคนต้องผ่านการคัดกรองประวัติและมีใบอนุญาต รภ.7 ตามที่กฎหมายกำหนด
              </p>
              <p>
                เรามุ่งเน้นการประเมินความเสี่ยงหน้างาน การฝึกอบรมอย่างจริงจัง
                และการดูแลอย่างใกล้ชิด เพื่อให้ลูกค้าทุกแห่งมั่นใจได้ว่าทรัพย์สินและผู้ใช้งานพื้นที่อยู่ในการดูแลที่มีคุณภาพ
              </p>
            </div>

            <ul className="mt-8 flex flex-wrap gap-3">
              {["ใบอนุญาตเลขที่ " + site.license, "ตรวจประวัติอาชญากรรม 100%", "ดูแลตลอด 24 ชั่วโมง"].map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-aqua-200 bg-aqua-50 px-4 py-2 text-sm font-medium text-aqua-800"
                >
                  <IconCheck className="h-4 w-4" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="card p-6 sm:p-8">
              <h2 className="font-display text-lg font-semibold text-navy-950">ข้อมูลบริษัท</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-navy-500">ชื่อภาษาไทย</dt>
                  <dd className="mt-1 font-medium text-navy-900">{site.nameTh}</dd>
                </div>
                <div>
                  <dt className="text-navy-500">ชื่อภาษาอังกฤษ</dt>
                  <dd className="mt-1 font-medium text-navy-900">{site.nameEn}</dd>
                </div>
                <div>
                  <dt className="text-navy-500">ใบอนุญาต</dt>
                  <dd className="mt-1 font-medium text-navy-900">
                    พ.ร.บ. ธุรกิจรักษาความปลอดภัย พ.ศ. 2558 เลขที่ {site.license}
                  </dd>
                </div>
                <div>
                  <dt className="text-navy-500">ที่อยู่</dt>
                  <dd className="mt-1 font-medium text-navy-900">{site.address}</dd>
                </div>
                <div>
                  <dt className="text-navy-500">โทรศัพท์</dt>
                  <dd className="mt-1">
                    <a href={site.phoneHref} className="font-semibold text-aqua-700 hover:text-navy-900">
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-navy-500">อีเมล</dt>
                  <dd className="mt-1">
                    <a href={site.emailHref} className="break-all font-medium text-aqua-700 hover:text-navy-900">
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,181,173,0.28),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="container-page relative grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-3xl border border-white/10 bg-navy-900">
              <Image
                src={mdMessage.avatar}
                alt={`ภาพจำลอง ${mdMessage.name}`}
                fill
                sizes="(min-width: 1024px) 320px, 60vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 text-center">
              <p className="font-display text-lg font-semibold">
                {mdMessage.name} ({mdMessage.nickname})
              </p>
              <p className="text-sm text-aqua-300">{mdMessage.role}</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="eyebrow text-aqua-300">สารจากผู้บริหาร</p>
            <blockquote className="mt-4 font-display text-2xl font-medium leading-relaxed sm:text-3xl">
              “{mdMessage.quote}”
            </blockquote>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100/75">
              {mdMessage.body}
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">คำมั่นสัญญาจากผู้จัดการ</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              3 คำมั่นที่เรายึดถือทุกวัน
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-600 sm:text-base">
              {gmPromise.intro}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {gmPromise.promises.map((promise, index) => (
              <article key={promise.title} className="card p-6 sm:p-7">
                <p className="font-display text-4xl font-semibold text-aqua-200">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-navy-950">
                  {promise.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {promise.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <span className="relative h-12 w-12 overflow-hidden rounded-full bg-navy-900">
              <Image
                src={gmPromise.avatar}
                alt={`ภาพจำลอง ${gmPromise.name}`}
                fill
                sizes="48px"
                className="object-cover"
              />
            </span>
            <div className="text-left">
              <p className="font-display text-sm font-semibold text-navy-950">{gmPromise.name}</p>
              <p className="text-xs text-navy-500">{gmPromise.role}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-navy-50">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">โครงสร้างองค์กร</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              แผนผังโครงสร้างองค์กร
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-600 sm:text-base">
              การบริหารที่ชัดเจนในทุกระดับ ตั้งแต่คณะกรรมการ ผู้บริหาร ที่ปรึกษา
              จนถึงฝ่ายปฏิบัติการหน้างาน
            </p>
          </div>

          <div className="mt-10">
            <div className="mx-auto max-w-lg">
              <OrgNode item={board} variant="primary" />
            </div>
            <div className="mx-auto h-8 w-px bg-navy-200" aria-hidden="true" />
            <div className="mx-auto max-w-lg">
              <OrgNode item={management} variant="accent" />
            </div>
            <div className="mx-auto h-8 w-px bg-navy-200" aria-hidden="true" />
            <div className="grid gap-5 md:grid-cols-3">
              <OrgNode item={advisors} />
              <OrgNode item={operations} />
              <OrgNode item={support} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">ทำเนียบผู้บริหารและบุคลากร</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              ทีมงานที่อยู่เบื้องหลังความอุ่นใจ
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-600 sm:text-base">
              คลิกที่การ์ดของแต่ละท่านเพื่อดูประวัติการศึกษาและประสบการณ์ทำงาน
            </p>
          </div>

          <div className="mt-10">
            <TeamDirectory />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
