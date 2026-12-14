import type { Metadata } from "next";
import { Inter, Orbitron, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { NebulaBackdrop } from "@/components/ui/NebulaBackdrop";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ORBIT – 3D Interactive Universe Explorer",
    template: "%s | ORBIT",
  },
  description:
    "Explore Beyond Imagination. Interactive 3D solar system, planetary telemetry, Earth explorer, NASA discoveries, and Near-Earth Object tracking.",
  openGraph: {
    title: "ORBIT – 3D Interactive Universe Explorer",
    description:
      "Explore Beyond Imagination. Interactive 3D solar system, planetary telemetry, Earth explorer, and NASA live data.",
    type: "website",
    siteName: "ORBIT",
  },
  twitter: {
    card: "summary_large_image",
    title: "ORBIT – 3D Interactive Universe Explorer",
    description: "Explore Beyond Imagination.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${orbitron.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#020612] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-100">
        <MotionProvider>
          <NebulaBackdrop />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
