"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";
import { IconChevronLeft, IconChevronRight, IconClose } from "@/components/icons";

export type LightboxImage = {
  src: string;
  alt: string;
  caption?: string;
};

export default function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const count = images.length;

  const go = useCallback(
    (dir: number) => {
      if (index === null || count === 0) return;
      onNavigate((index + dir + count) % count);
    },
    [index, count, onNavigate]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [index, go, onClose]);

  if (index === null) return null;
  const image = images[index];
  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption ?? image.alt}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/92 p-4 backdrop-blur-sm sm:p-8"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="ปิดหน้าต่างดูรูปภาพ"
        className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <IconClose className="h-5 w-5" />
      </button>

      <div className="w-full max-w-5xl">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-navy-900">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 text-white">
          <div className="min-w-0">
            <p className="truncate font-display text-base font-medium sm:text-lg">
              {image.caption ?? image.alt}
            </p>
            <p className="mt-1 text-xs text-white/50">ภาพจำลองสำหรับโครงร่างเว็บไซต์</p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="text-sm text-white/70">
              {index + 1} / {count}
            </span>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="รูปก่อนหน้า"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-white/20"
            >
              <IconChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="รูปถัดไป"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-white/20"
            >
              <IconChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
