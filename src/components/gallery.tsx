"use client";

import Image from "next/image";
import { useState } from "react";
import { IconExpand } from "@/components/icons";
import Lightbox, { type LightboxImage } from "@/components/lightbox";

export default function Gallery({
  images,
  columns = 2,
}: {
  images: LightboxImage[];
  columns?: 2 | 3;
}) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className={`grid gap-4 ${columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`ขยายดูภาพ: ${image.caption ?? image.alt}`}
            className="group relative overflow-hidden rounded-2xl border border-navy-100 bg-navy-900 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua-500"
          >
            <span className="relative block aspect-[16/10] w-full">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </span>
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-navy-950/90 via-navy-950/40 to-transparent p-4 pt-12 text-sm text-white">
              <span className="font-medium">{image.caption ?? image.alt}</span>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">
                <IconExpand className="h-4 w-4" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <Lightbox
        images={images}
        index={active}
        onClose={() => setActive(null)}
        onNavigate={setActive}
      />
    </>
  );
}
