"use client";

import { usePathname } from "next/navigation";
import "./globals.css";
import Sidebar from "@/features/shared/components/sidebar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideSidebar = pathname === "/login";

  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen flex">
        {!hideSidebar && <Sidebar />}
        <main className="flex-1 p-6">{children}</main>
      </body>
    </html>
  );
}

