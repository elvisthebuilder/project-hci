import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { ToastProvider } from "@/context/ToastContext";
import { PwaRegister } from "@/components/shared/PwaRegister";
import { InstallPrompt } from "@/components/shared/InstallPrompt";

export const metadata: Metadata = {
  title: "SkillBridge | GCTU Student Skill Discovery & Collaboration Platform",
  description:
    "SkillBridge connects Ghana Communication Technology University (GCTU) students based on skills, talents, and collaboration interests. Discover talent, collaborate on projects, and build opportunities.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SkillBridge",
  },
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
        <PwaRegister />
        <ToastProvider>
          <AppProvider>{children}</AppProvider>
          <InstallPrompt />
        </ToastProvider>
      </body>
    </html>
  );
}
