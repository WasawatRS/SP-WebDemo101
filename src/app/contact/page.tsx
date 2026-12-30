import type { Metadata } from "next";
import type { ReactNode, SVGProps } from "react";
import InquiryForm from "@/components/inquiry-form";
import PageHero from "@/components/page-hero";
import {
  IconArrowRight,
  IconClock,
  IconMail,
  IconMapPin,
  IconPhone,
  IconShield,
} from "@/components/icons";
import { landmarks } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ติดต่อเรา",
  description:
    "ติดต่อบริษัท รักษาความปลอดภัย เอสพี 2569 จำกัด โทร 086-395-9595 อีเมล surapong6868@gmail.com หรือส่งคำขอใบเสนอราคาผ่านฟอร์มออนไลน์ พร้อมแผนที่ตั้งบริษัท",
};

const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

function ContactCard({
  icon: Icon,
  label,
  children,
}: {
  icon: (props: SVGProps<SVGSVGElement>) => ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-4 rounded-2xl border border-navy-100 bg-white p-4">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-accent">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-navy-500">{label}</p>
        <div className="mt-1 text-sm leading-relaxed text-navy-900">{children}</div>
      </div>
    </li>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="ติดต่อเรา"
        title="พูดคุยกับทีมงานเอสพี 2569"
        description="ต้องการจ้างพนักงานรักษาความปลอดภัย ขอใบเสนอราคา หรือปรึกษาเรื่องการดูแลพื้นที่ ติดต่อเราได้ทุกช่องทาง ทีมงานพร้อมให้คำแนะนำและเข้าสำรวจพื้นที่"
      />

      <section className="section-pad bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">ช่องทางติดต่อ</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              เราพร้อมให้คำปรึกษาและเข้าสำรวจพื้นที่
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-600">
              บริษัท รักษาความปลอดภัย เอสพี 2569 จำกัด ให้บริการในพื้นที่สงขลา หาดใหญ่ และภาคใต้
              ติดต่อได้โดยตรงที่เบอร์โทรศัพท์หรืออีเมลด้านล่าง
            </p>

            <ul className="mt-8 space-y-4">
              <ContactCard icon={IconMapPin} label="ที่อยู่">
                {site.address}
              </ContactCard>
              <ContactCard icon={IconPhone} label="โทรศัพท์ (ออฟฟิศ)">
                <a
                  href={site.phoneHref}
                  className="text-lg font-semibold text-navy-950 transition-colors hover:text-aqua-700"
                >
                  {site.phone}
                </a>
              </ContactCard>
              <ContactCard icon={IconMail} label="อีเมล">
                <a
                  href={site.emailHref}
                  className="break-all font-medium text-navy-900 transition-colors hover:text-aqua-700"
                >
                  {site.email}
                </a>
              </ContactCard>
              <ContactCard icon={IconClock} label="เวลาทำการ">
                {site.serviceHours}
              </ContactCard>
              <ContactCard icon={IconShield} label="ใบอนุญาต">
                พ.ร.บ. ธุรกิจรักษาความปลอดภัย พ.ศ. 2558 เลขทะเบียน {site.license}
              </ContactCard>
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn btn-navy">
                <IconPhone className="h-4 w-4" />
                โทรหาเราตอนนี้
              </a>
              <a href={site.emailHref} className="btn btn-outline">
                <IconMail className="h-4 w-4" />
                ส่งอีเมล
              </a>
            </div>
          </div>

          <div id="inquiry" className="scroll-mt-28 lg:col-span-7">
            <p className="eyebrow">ขอใบเสนอราคา</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              ฟอร์มติดต่อ / ขอใบเสนอราคา
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-600">
              กรอกข้อมูลเบื้องต้นเพื่อให้ทีมงานติดต่อกลับ นัดหมายสำรวจพื้นที่
              และจัดทำใบเสนอราคาที่เหมาะสมกับความต้องการของท่าน
            </p>
            <div className="mt-8">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-navy-50">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">แผนที่ตั้งบริษัท</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
                เดินทางมาพบเราได้ง่าย ๆ
              </h2>
              <p className="mt-3 text-sm text-navy-600">{site.address}</p>
            </div>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-navy shrink-0"
            >
              เปิดใน Google Maps
              <IconArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white lg:col-span-8">
              <iframe
                title={`แผนที่ตั้ง ${site.nameTh}`}
                src={mapEmbed}
                className="h-[380px] w-full sm:h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <aside className="card p-6 lg:col-span-4">
              <h3 className="font-display text-lg font-semibold text-navy-950">จุดสังเกต</h3>
              <ul className="mt-4 space-y-3 text-sm text-navy-700">
                {landmarks.map((landmark) => (
                  <li key={landmark} className="flex items-start gap-2.5">
                    <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua-600" />
                    {landmark}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-navy-50 p-4 text-xs leading-relaxed text-navy-600">
                กรุณายืนยันตำแหน่งและเส้นทางอีกครั้งก่อนเดินทางเข้าพบ
                หรือโทรนัดหมายล่วงหน้าเพื่อให้ทีมงานเตรียมข้อมูลสถานที่ให้ท่าน
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
