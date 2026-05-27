import { Inter } from "next/font/google";
import "../globals.css";
import type { Metadata } from "next";
import Proivder from "./Provider";
import { LogisticsProvider } from "@/context/LogisticsContext";
import { NotificationProvider } from "@/context/NotificationContext"; // Imported global notification system

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Solid | Next.js Template for Startup and SaaS",
  description: "Built with Next.js and TypeScript",
  icons: {
    icon: "/images/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`dark:bg-black ${inter.className}`}>
        <Proivder>
          <LogisticsProvider>
            {/* Wrapped layout core inside the Notification system */}
            <NotificationProvider>
              {/* Added pt-24 sm:pt-28 to push all page layouts safely below your fixed header layout */}
              <main className="min-h-screen bg-[#07090C] pt-24 sm:pt-28 pb-12 px-4 sm:px-6 lg:px-8">
                {children}
              </main>
            </NotificationProvider>
          </LogisticsProvider>
        </Proivder>
      </body>
    </html>
  );
}