import "~/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";

import { TRPCReactProvider } from "~/trpc/react";
import { Header } from "~/app/_components/Header";
import { Footer } from "~/app/_components/Footer";
import { MobileBottomNav } from "~/app/_components/MobileBottomNav";
import { Breadcrumbs } from "~/app/_components/Breadcrumbs";

const geist = Geist({
  subsets: ["latin", "cyrillic"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://baltexx.ru"),
  title: {
    template: "%s | Baltex",
    default: "Baltex — Профессиональный бухгалтерский учет и налоговая безопасность",
  },
  description:
    "Экспертное бухгалтерское сопровождение и легальная налоговая оптимизация для маркетплейсов, производства, инфобизнеса и стартапов от компании Baltex. 100% финансовая ответственность по договору.",
  manifest: "/manifest.json",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  alternates: {
    canonical: "./",
  },

  appleWebApp: {
    capable: true,
    title: "Baltex",
    statusBarStyle: "default",
  },

  openGraph: {
    title: "Baltex — Налоговая безопасность и учет для бизнеса",
    description:
      "Комплексные бизнес-решения, защита от доначислений ФНС, отраслевые тарифы, база знаний и контакты компании Baltex.",
    url: "https://baltexx.ru",
    siteName: "Baltex",
    locale: "ru_RU",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={geist.variable}>
      <body className="flex min-h-screen flex-col bg-slate-50 pb-24 text-[#0f172a] antialiased selection:bg-[#1e3a8a]/15 selection:text-[#1e3a8a] md:pb-0">
        <TRPCReactProvider>
          <Header />
          <Breadcrumbs />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
        </TRPCReactProvider>
      </body>
    </html>
  );
}
