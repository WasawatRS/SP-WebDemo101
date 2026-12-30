"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { IconClose, IconGraduationCap, IconUsers } from "@/components/icons";
import { team, type TeamMember } from "@/lib/team";

export default function TeamDirectory() {
  const [selected, setSelected] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((member) => (
          <button
            key={member.slug}
            type="button"
            onClick={() => setSelected(member)}
            className="card group flex items-center gap-4 p-5 text-left transition-colors hover:border-aqua-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua-500"
          >
            <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-navy-900">
              <Image
                src={member.avatar}
                alt={`ภาพจำลอง ${member.name}`}
                fill
                sizes="80px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-base font-semibold leading-snug text-navy-950">
                {member.name}
              </span>
              <span className="mt-1 block text-sm text-navy-500">ชื่อเล่น: {member.nickname}</span>
              <span className="mt-2 inline-flex rounded-full bg-aqua-50 px-2.5 py-1 text-xs font-medium text-aqua-800">
                {member.role}
              </span>
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`ประวัติ ${selected.name}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="ปิดหน้าต่างประวัติ"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-50 text-navy-700 transition-colors hover:bg-navy-100"
            >
              <IconClose className="h-5 w-5" />
            </button>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-navy-900">
                <Image
                  src={selected.avatar}
                  alt={`ภาพจำลอง ${selected.name}`}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </span>
              <div className="pr-10">
                <h3 className="font-display text-xl font-semibold text-navy-950">
                  {selected.name}
                </h3>
                <p className="mt-1 text-sm text-navy-500">
                  ชื่อเล่น: {selected.nickname} · {selected.role}
                </p>
              </div>
            </div>

            {selected.education.length > 0 && (
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-navy-900">
                  <IconGraduationCap className="h-4 w-4 text-aqua-600" />
                  การศึกษา
                </h4>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-navy-700">
                  {selected.education.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selected.experience.length > 0 && (
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-navy-900">
                  <IconUsers className="h-4 w-4 text-aqua-600" />
                  ประสบการณ์ทำงาน
                </h4>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-navy-700">
                  {selected.experience.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 rounded-xl bg-navy-50 p-4">
              <p className="text-xs font-semibold tracking-wide text-navy-500 uppercase">
                ตำแหน่งปัจจุบัน
              </p>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-navy-900">
                {selected.current}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
