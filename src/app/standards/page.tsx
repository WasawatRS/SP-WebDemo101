import type { Metadata } from "next";
import CtaBand from "@/components/cta-band";
import Gallery from "@/components/gallery";
import PageHero from "@/components/page-hero";
import { IconAlert, IconCheck, IconRadar, IconShield, IconUserCheck } from "@/components/icons";
import { standards, trainingGallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "มาตรฐานการปฏิบัติงาน",
  description:
    "4 มาตรฐานการปฏิบัติงานของบริษัท รักษาความปลอดภัย เอสพี 2569 ได้แก่ การคัดกรองและฝึกอบรม การปฏิบัติหน้าที่หน้างาน การควบคุมคุณภาพ และแผนเผชิญเหตุฉุกเฉิน พร้อมศูนย์ฝึกอบรม",
};

const standardIcons = {
  "user-check": IconUserCheck,
  shield: IconShield,
  radar: IconRadar,
  alert: IconAlert,
} as const;

export default function StandardsPage() {
  return (
    <>
      <PageHero
        eyebrow="มาตรฐานการปฏิบัติงาน"
        title="4 มาตรฐานการปฏิบัติงานที่เรายึดถือทุกหน้างาน"
        description="ตั้งแต่การคัดเลือกคน การฝึกอบรม การควบคุมคุณภาพ ไปจนถึงแผนเผชิญเหตุฉุกเฉิน ทุกขั้นตอนมีมาตรฐานรองรับและตรวจสอบได้"
      />

      <section className="section-pad bg-white">
        <div className="container-page space-y-6">
          {standards.map((standard) => {
            const Icon = standardIcons[standard.icon];
            return (
              <article
                key={standard.id}
                id={standard.id}
                className="card scroll-mt-28 overflow-hidden"
              >
                <div className="grid lg:grid-cols-12">
                  <div className="bg-navy-900 p-6 text-white sm:p-8 lg:col-span-4">
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-accent">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="font-display text-5xl font-semibold leading-none text-white/10">
                        {standard.number}
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-semibold">
                      {standard.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium tracking-[0.16em] text-aqua-300 uppercase">
                      {standard.titleEn}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-navy-100/75">
                      {standard.summary}
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 lg:col-span-8">
                    <ul className="space-y-4">
                      {standard.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-navy-700 sm:text-base"
                        >
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-aqua-50 text-aqua-700">
                            <IconCheck className="h-4 w-4" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-pad bg-navy-50">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">ศูนย์ฝึกอบรม</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              ศูนย์ฝึกอบรมหลักสูตรการรักษาความปลอดภัย เอสพี 2569
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-600 sm:text-base">
              พื้นที่ฝึกอบรมครบวงจร ทั้งอาคารสำนักงาน ลานฝึกภาคปฏิบัติ ศาลาและห้องอบรมภาคทฤษฎี
              และห้องพยาบาลสำหรับฝึกปฐมพยาบาลเบื้องต้น
            </p>
          </div>

          <div className="mt-10">
            <Gallery images={trainingGallery} columns={2} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
