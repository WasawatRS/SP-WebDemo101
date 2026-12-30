import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/cta-band";
import Gallery from "@/components/gallery";
import { IconArrowRight, IconCheck, IconMapPin, IconPhone } from "@/components/icons";
import { categoryLabels, getProject, projects } from "@/lib/projects";
import { site } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return { title: "ไม่พบโครงการ" };
  }
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const otherProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,181,173,0.32),transparent_55%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.035)_0px,rgba(255,255,255,0.035)_2px,transparent_2px,transparent_16px)]"
          aria-hidden="true"
        />
        <div className="container-page relative py-12 sm:py-16">
          <nav aria-label="เส้นทางนำทาง" className="text-sm text-navy-100/60">
            <Link href="/portfolio" className="transition-colors hover:text-accent">
              ผลงาน
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">{project.title}</span>
          </nav>

          <span className="mt-6 inline-flex rounded-full border border-aqua-400/40 bg-aqua-400/10 px-3.5 py-1.5 text-xs font-medium text-aqua-200">
            {categoryLabels[project.category]}
          </span>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-semibold leading-snug sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 flex items-center gap-2 text-sm text-navy-100/80">
            <IconMapPin className="h-4 w-4 text-aqua-300" />
            {project.location}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-100/80">
            {project.summary}
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">รายละเอียดโครงการ</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
              ภาพรวมการดูแลรักษาความปลอดภัย
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-navy-700">
              {project.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className="mt-10 font-display text-xl font-semibold text-navy-950">
              ขอบเขตการดูแล
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.scope.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-navy-100 bg-navy-50/60 px-4 py-3 text-sm text-navy-800"
                >
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-aqua-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="card overflow-hidden">
              <div className="relative aspect-[16/10] bg-navy-900">
                <Image
                  src={project.cover}
                  alt={`ภาพจำลองผลงานโครงการ ${project.title}`}
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-navy-500">ประเภทโครงการ</dt>
                    <dd className="mt-1 font-medium text-navy-900">
                      {categoryLabels[project.category]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-navy-500">สถานที่</dt>
                    <dd className="mt-1 font-medium text-navy-900">{project.location}</dd>
                  </div>
                  <div>
                    <dt className="text-navy-500">ภาพการปฏิบัติงาน</dt>
                    <dd className="mt-1 font-medium text-navy-900">
                      {project.images.length} ภาพ
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-3">
                  <Link href="/contact#inquiry" className="btn btn-accent">
                    ขอใบเสนอราคาสำหรับพื้นที่ของคุณ
                  </Link>
                  <a href={site.phoneHref} className="btn btn-outline">
                    <IconPhone className="h-4 w-4" />
                    โทร {site.phone}
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-pad bg-navy-50">
        <div className="container-page">
          <p className="eyebrow">ภาพการปฏิบัติงาน</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
            บรรยากาศการดูแลพื้นที่ {project.title}
          </h2>
          <p className="mt-2 text-sm text-navy-600">คลิกที่ภาพเพื่อขยายดูรายละเอียด</p>
          <div className="mt-8">
            <Gallery images={project.images} columns={2} />
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">โครงการอื่น ๆ</p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
                ผลงานที่คุณอาจสนใจ
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-aqua-700 transition-colors hover:text-navy-900"
            >
              ดูผลงานทั้งหมด
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/portfolio/${item.slug}`}
                className="card group overflow-hidden transition-colors hover:border-aqua-300"
              >
                <span className="relative block aspect-[16/10] overflow-hidden bg-navy-900">
                  <Image
                    src={item.cover}
                    alt={`ภาพจำลองผลงานโครงการ ${item.title}`}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="block p-5">
                  <span className="block text-xs font-medium text-aqua-700">
                    {categoryLabels[item.category]}
                  </span>
                  <span className="mt-1.5 block font-display text-base font-semibold leading-snug text-navy-950 transition-colors group-hover:text-aqua-700">
                    {item.title}
                  </span>
                  <span className="mt-2 flex items-start gap-1.5 text-sm text-navy-500">
                    <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua-600" />
                    {item.location}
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
