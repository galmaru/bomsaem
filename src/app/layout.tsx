import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "봄샘 공부방 관리 시스템",
  description: "소규모 공부방 학생 관리 프로그램",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${geistSans.variable} h-full`}>
      <body className="h-full flex min-h-screen" style={{ minWidth: "1024px" }}>
        <Sidebar />
        <main className="ml-60 flex-1 min-h-screen p-8 overflow-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
