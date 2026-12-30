import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const placeType = typeof body.placeType === "string" ? body.placeType.trim() : "";

    if (!name || !phone || !placeType) {
      return NextResponse.json(
        { ok: false, error: "กรุณากรอกชื่อ เบอร์โทรศัพท์ และประเภทสถานที่ให้ครบถ้วน" },
        { status: 400 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "รูปแบบข้อมูลไม่ถูกต้อง" },
      { status: 400 }
    );
  }
}
