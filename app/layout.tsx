import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "FRAME — Photo Studio", description: "A thoughtful, private photo editor. Your images stay on your device.", applicationName: "FRAME", manifest: "/manifest.webmanifest" };
export const viewport: Viewport = { themeColor: "#f4f3f1", colorScheme: "light dark" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }