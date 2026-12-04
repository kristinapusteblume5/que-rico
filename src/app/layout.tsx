import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";
import "@fontsource/figtree/600.css";
import "@fontsource/figtree/700.css";
import "./globals.css";
import { BottomNav } from "@/components/bottom-nav";
import { FlowBar } from "@/components/flow-bar";

export const metadata: Metadata = {
  title: "¡Qué rico!",
  description: "Krissis persönliche Spanisch-Lernapp",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Qué rico", statusBarStyle: "default" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#e9eef1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <div className="mx-auto min-h-dvh w-full max-w-[480px] pb-28" style={{ paddingTop: "env(safe-area-inset-top)" }}>
          <FlowBar />
          {children}
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
