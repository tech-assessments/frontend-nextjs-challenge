import { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "@/app/globals.css";
import Sidebar from "@/components/shared/SideBar";
import Header from "@/components/shared/Header";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  return {
    title: {
      template: isEn ? "%s | User Management" : "%s | مدیریت کاربران",
      default: isEn ? "User Management Dashboard" : "داشبورد مدیریت کاربران",
    },
    description: isEn
      ? "Comprehensive dashboard to manage users and view analytics."
      : "داشبورد جامع برای مدیریت کاربران و مشاهده تحلیل‌ها.",
    viewport: "width=device-width, initial-scale=1",
    icons: {
      icon: "/favicon.ico",
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html dir={locale == "en" ? "ltr" : "rtl"} lang={locale} className="h-full">
      <body className="h-full bg-[#f5efe6] text-gray-900 overflow-hidden">
        <NextIntlClientProvider locale={locale}>
          <div className="flex h-screen w-full overflow-hidden">
            <Sidebar />
            <div className="flex flex-1 flex-col overflow-hidden">
              <Header />
              <main className="flex-1 overflow-y-auto p-4 md:p-6">
                {children}
              </main>
            </div>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
