import "~/styles/globals.css";

import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { TRPCReactProvider } from "~/trpc/react";
import { Header } from "~/app/_components/Header";
import { Breadcrumbs } from "~/app/_components/Breadcrumbs";
import { Footer } from "~/app/_components/Footer";
import { MobileBottomNav } from "~/app/_components/MobileBottomNav";
import { CookieConsentBanner } from "~/app/_components/CookieConsentBanner";
import { Suspense } from "react";
import { YandexMetrika } from "~/app/_components/YandexMetrika";
import { PwaInstallBanner } from "~/app/_components/PwaInstallBanner";


export const metadata: Metadata = {
  title: {
    default: "БАЛТЭКС — Агентство налоговой безопасности и бухгалтерского учета",
    template: "%s | БАЛТЭКС",
  },
  description:
    "Профессиональный бухгалтерский аутсорсинг и налоговый консалтинг для маркетплейсов, производственных компаний, инфобизнеса и стартапов.",
  icons: {
    icon: [
      { url: "/icon-192x192.png", type: "image/png" },
      { url: "/icon-512x512.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon-192x192.png",
  },

  metadataBase: new URL("https://baltexx.ru"),
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "ООО «БАЛТЭКС»",
    title: "БАЛТЭКС — Онлайн-бухгалтерия и налоговая безопасность бизнеса",
    description:
      "Бухгалтерский аутсорсинг, оптимизация налогов, защита счетов по 115-ФЗ и сопровождение бизнеса по всей России с 100% финансовой гарантией.",
  },
  verification: {
    yandex: "8016276be3b9f306",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

const geist = Geist({
  subsets: ["latin", "cyrillic"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={geist.variable}>
      <body className="flex min-h-screen flex-col bg-slate-50 pb-28 text-[#0f172a] antialiased selection:bg-[#1e3a8a]/15 selection:text-[#1e3a8a] md:pb-0">
        <TRPCReactProvider>
          <Header />
          <Breadcrumbs />
          <main className="flex-1">{children}</main>
          <Footer />
          <CookieConsentBanner />
          <PwaInstallBanner />
          <MobileBottomNav />
        </TRPCReactProvider>
        <Suspense fallback={null}>
          <YandexMetrika />
        </Suspense>
      </body>
    </html>
  );
}
