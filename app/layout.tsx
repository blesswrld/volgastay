import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { APP_NAME, CITY } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} — аренда квартир в ${CITY}`,
    template: `%s | ${APP_NAME}`,
  },
  description:
    "Демо-маркетплейс краткосрочной аренды: карта, фильтры в URL, календарь занятости и бронирование без бэкенда.",
  openGraph: {
    title: `${APP_NAME} — аренда в ${CITY}`,
    description: "Портфолио-проект веб-разработчика: маркетплейс бронирования",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
