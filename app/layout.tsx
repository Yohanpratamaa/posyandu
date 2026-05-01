// app/layout.tsx — Root layout Next.js
// Taruh file ini di: src/app/layout.tsx  (atau app/layout.tsx jika tidak pakai src/)

import type { Metadata } from "next";
import { Toaster } from "sonner";
import { Layout } from "@/components/Layout";
import "./globals.css"; // pastikan Tailwind sudah di-import di sini

export const metadata: Metadata = {
  title: "SIPANDU - Sistem Informasi Posyandu",
  description: "Sistem monitoring kesehatan masyarakat Posyandu Melati Jaya",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Layout>{children}</Layout>
        <Toaster
          position="top-right"
          richColors
          closeButton
          toastOptions={{
            duration: 4000,
          }}
        />
      </body>
    </html>
  );
}
