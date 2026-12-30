"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IconArrowRight, IconExpand, IconMapPin } from "@/components/icons";
import Lightbox, { type LightboxImage } from "@/components/lightbox";
import {
  categoryLabels,
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/lib/projects";

type Filter = "all" | ProjectCategory;

export default function PortfolioExplorer() {
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; index: number } | null>(null);

  const filtered =
    filter === "all" ? projects : projects.filter((project) => project.category === filter);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="กรองตามประเภทโครงการ">
        {projectCategories.map((category) => {
          const active = filter === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setFilter(category.id)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-navy-900 text-white"
                  : "border border-navy-200 bg-white text-navy-700 hover:border-navy-400 hover:text-navy-900"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-navy-500" aria-live="polite">
        แสดง {filtered.length} โครงการ
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => {
          const images: LightboxImage[] = project.images;
          return (
            <article key={project.slug} className="card flex flex-col overflow-hidden">
              <button
                type="button"
                onClick={() => setLightbox({ images, index: 0 })}
                aria-label={`ดูภาพผลงานโครงการ ${project.title}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden bg-navy-900 text-left"
              >
                <Image
                  src={project.cover}
                  alt={`ภาพผลงานโครงการ ${project.title}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-navy-950/80 px-3 py-1 text-[11px] font-medium text-aqua-200 backdrop-blur">
                  {categoryLabels[project.category]}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy-900 opacity-0 transition-opacity group-hover:opacity-100">
                  <IconExpand className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold leading-snug text-navy-950">
                  {project.title}
                </h3>
                <p className="mt-2 flex items-start gap-1.5 text-sm text-navy-500">
                  <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua-600" />
                  {project.location}
                </p>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-navy-600">
                  {project.summary}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-navy-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setLightbox({ images, index: 0 })}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-aqua-700 transition-colors hover:text-navy-900"
                  >
                    <IconExpand className="h-4 w-4" />
                    ดูภาพ ({images.length})
                  </button>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-navy-800 transition-colors hover:text-aqua-700"
                  >
                    รายละเอียด
                    <IconArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <Lightbox
        images={lightbox?.images ?? []}
        index={lightbox ? lightbox.index : null}
        onClose={() => setLightbox(null)}
        onNavigate={(index) =>
          setLightbox((current) => (current ? { ...current, index } : current))
        }
      />
    </>
  );
}
