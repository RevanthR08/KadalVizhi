import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import { MissionProvider } from "@/lib/mission-context";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const notoTamil = Noto_Sans_Tamil({
  variable: "--font-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kadal Vizhi — Maritime Intelligence",
  description:
    "Kadal Vizhi watches the ocean below a spaceport, decides if a launch is safe, and keeps fishermen informed and working.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${notoTamil.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-(--background) text-(--foreground)">
        <MissionProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 min-w-0">{children}</main>
          </div>
        </MissionProvider>
      </body>
    </html>
  );
}
