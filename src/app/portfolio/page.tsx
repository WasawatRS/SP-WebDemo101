import type { Metadata } from "next";
import CtaBand from "@/components/cta-band";
import PageHero from "@/components/page-hero";
import PortfolioExplorer from "@/components/portfolio-explorer";

export const metadata: Metadata = {
  title: "ผลงานและโครงการ",
  description:
    "รวบรวมผลงานการดูแลรักษาความปลอดภัยของบริษัท รักษาความปลอดภัย เอสพี 2569 ครอบคลุมหน่วยงานรัฐ แหล่งท่องเที่ยว หมู่บ้านจัดสรร ที่พักอาศัย และพื้นที่พาณิชย์ในสงขลาและหาดใหญ่",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="ผลงานและโครงการ"
        title="ผลงานที่เราภูมิใจดูแล"
        description="ตัวอย่างโครงการที่บริษัทรับผิดชอบ ทั้งพื้นที่หน่วยงานรัฐ แหล่งท่องเที่ยว หมู่บ้านจัดสรร ที่พักอาศัย และพื้นที่พาณิชย์ เลือกดูตามประเภทโครงการและคลิกที่ภาพเพื่อขยายดูรายละเอียด"
      />

      <section className="section-pad bg-white">
        <div className="container-page">
          <PortfolioExplorer />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
