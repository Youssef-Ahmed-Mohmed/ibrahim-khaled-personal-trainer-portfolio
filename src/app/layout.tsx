import "./globals.css";
import type { Metadata, Viewport } from "next";
import LangProvider from "@/context/LangProvider";

export const metadata: Metadata = {
  title: "كوتش إبراهيم خالد | Coach Ibrahim Khaled",
  description: "تدريب شخصي مع كوتش إبراهيم خالد: تقييم شامل، وخطط تمرين وتغذية، ومتابعة يومية لتحقيق هدفك.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cairo:wght@400;600;800;900&family=Aref+Ruqaa:wght@700&family=Caveat:wght@700&display=swap" />
      </head>
      <body><LangProvider>{children}</LangProvider></body>
    </html>
  );
}
