"use client";

import { useState } from "react";
import { IconCheck, IconPhone } from "@/components/icons";
import { placeTypes } from "@/lib/content";
import { site } from "@/lib/site";

const inputClass =
  "w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition placeholder:text-navy-300 focus:border-aqua-500 focus:ring-2 focus:ring-aqua-200";

const labelClass = "mb-1.5 block text-sm font-medium text-navy-800";

export default function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? "ไม่สามารถส่งข้อมูลได้ กรุณาลองใหม่อีกครั้ง");
      }
      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "ไม่สามารถส่งข้อมูลได้ กรุณาลองใหม่อีกครั้ง"
      );
    }
  }

  if (status === "success") {
    return (
      <div className="card p-8 text-center">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-aqua-50 text-aqua-700">
          <IconCheck className="h-7 w-7" />
        </span>
        <h3 className="mt-4 font-display text-xl font-semibold text-navy-950">
          ส่งคำขอเรียบร้อยแล้ว
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-600">
          ขอบคุณที่สนใจใช้บริการของเรา ทีมงานจะติดต่อกลับเพื่อนัดหมายสำรวจพื้นที่และจัดทำใบเสนอราคา
          ภายใน 24 ชั่วโมง
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline">
            ส่งคำขออีกรายการ
          </button>
          <a href={site.phoneHref} className="btn btn-navy">
            <IconPhone className="h-4 w-4" />
            โทร {site.phone}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            ชื่อ-นามสกุล <span className="text-red-500">*</span>
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" className={inputClass} placeholder="เช่น คุณสมชาย ใจดี" />
        </div>

        <div>
          <label htmlFor="organization" className={labelClass}>
            ชื่อองค์กร/โครงการ
          </label>
          <input id="organization" name="organization" type="text" className={inputClass} placeholder="เช่น หมู่บ้าน... / บริษัท..." />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            เบอร์โทรศัพท์ <span className="text-red-500">*</span>
          </label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={inputClass} placeholder="08X-XXX-XXXX" />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            อีเมล
          </label>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" className={inputClass} placeholder="name@example.com" />
        </div>

        <div>
          <label htmlFor="placeType" className={labelClass}>
            ประเภทสถานที่ <span className="text-red-500">*</span>
          </label>
          <select id="placeType" name="placeType" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              เลือกประเภทสถานที่
            </option>
            {placeTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="guards" className={labelClass}>
            จำนวนจุด/กำลังพลที่ต้องการ (โดยประมาณ)
          </label>
          <input id="guards" name="guards" type="text" className={inputClass} placeholder="เช่น 2 จุด / 6 คน" />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="details" className={labelClass}>
            รายละเอียดเพิ่มเติม
          </label>
          <textarea
            id="details"
            name="details"
            rows={5}
            className={inputClass}
            placeholder="เวลาทำงานที่ต้องการ, ลักษณะพื้นที่, ปัญหาที่พบ หรือความต้องการพิเศษอื่น ๆ"
          />
        </div>
      </div>

      {status === "error" && (
        <p className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {errorMessage}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-navy-500">
          ข้อมูลของท่านจะถูกใช้เพื่อการติดต่อและจัดทำใบเสนอราคาเท่านั้น
        </p>
        <button type="submit" disabled={status === "submitting"} className="btn btn-accent shrink-0 disabled:cursor-not-allowed disabled:opacity-70">
          {status === "submitting" ? "กำลังส่งข้อมูล..." : "ส่งคำขอใบเสนอราคา"}
        </button>
      </div>
    </form>
  );
}
