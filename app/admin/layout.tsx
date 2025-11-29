import { AdminNav } from "@/components/admin/nav";
import { Analytics } from "@vercel/analytics/next";
import type React from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <AdminNav />
        <div className="flex flex-col justify-center items-center min-h-screen px-4">
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
