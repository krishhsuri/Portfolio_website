import type { Metadata } from "next";
import "./globals.css";
import Cursor from "@/components/Cursor/Cursor";
import Navigation from "@/components/Navigation/Navigation";
import Preloader from "@/components/Preloader/Preloader";
import FloatingElements from "@/components/FloatingElements/FloatingElements";

export const metadata: Metadata = {
  title: "Krish Suri | AI/ML Engineer & Full Stack Developer",
  description: "Building intelligent systems that make a difference. Specializing in AI/ML, Full Stack Development, and creating innovative solutions.",
  keywords: ["AI Engineer", "ML Engineer", "Full Stack Developer", "Python", "React", "Next.js", "PyTorch", "LangChain"],
  authors: [{ name: "Krish Suri" }],
  openGraph: {
    title: "Krish Suri | AI/ML Engineer & Full Stack Developer",
    description: "Building intelligent systems that make a difference.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Preloader />
        <Cursor />
        <Navigation />
        <FloatingElements />
        {children}
      </body>
    </html>
  );
}
