import type { Metadata } from "next";
import { Kanit, Noto_Sans_Thai } from "next/font/google";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  display: "swap",
});

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const title = "บริษัท รักษาความปลอดภัย เอสพี 2569 จำกัด | รปภ. หาดใหญ่ สงขลา";
const description =
  "บริการรักษาความปลอดภัยครบวงจรสำหรับหมู่บ้านจัดสรร คอนโดมิเนียม โรงงาน อาคารสำนักงาน ตลาด และหน่วยงานราชการ ในพื้นที่สงขลา หาดใหญ่ และภาคใต้ โดยทีมงานมืออาชีพที่ผ่านการคัดกรองและฝึกอบรมตามมาตรฐาน พ.ร.บ. ธุรกิจรักษาความปลอดภัย พ.ศ. 2558";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s | เอสพี 2569 รักษาความปลอดภัย",
  },
  description,
  keywords: [
    "บริษัทรักษาความปลอดภัย สงขลา",
    "รปภ. หาดใหญ่",
    "จ้าง รปภ. หมู่บ้านจัดสรร หาดใหญ่",
    "เอสพี 2569",
    "รักษาความปลอดภัย หาดใหญ่",
    "SECURITY SP 2569",
    "พนักงานรักษาความปลอดภัย สงขลา",
  ],
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: "บริษัท รักษาความปลอดภัย เอสพี 2569 จำกัด",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${notoSansThai.variable} ${kanit.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
