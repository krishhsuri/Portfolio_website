import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF7F2",
};

export const metadata: Metadata = {
  title: "Krish Suri | AI Systems & Quantitative Software Engineer",
  description:
    "Systems, AI/ML, and Quantitative Software Engineer. WorldQuant BRAIN Consultant (40+ alphas submitted, Gold threshold), Applied AI Intern at ATRISI Education (713 commits, 901 files, RAG & LLM pipelines), and creator of Matchbook (Rust + PyO3 LOB engine).",
  keywords: [
    "Krish Suri",
    "Quantitative Finance",
    "WorldQuant BRAIN",
    "ATRISI Education",
    "Systems Engineer",
    "Applied AI",
    "Fastify",
    "Rust",
    "PyO3",
    "Limit Order Book",
    "Machine Learning",
    "PyTorch",
    "Portfolio",
  ],
  authors: [{ name: "Krish Suri", url: "https://github.com/krishhsuri" }],
  openGraph: {
    title: "Krish Suri | AI Systems & Quantitative Software Engineer",
    description:
      "Systems, AI/ML, and Quantitative Software Engineer. WorldQuant BRAIN Consultant, Applied AI Intern @ ATRISI Education (713 commits), and creator of Matchbook LOB (Rust + PyO3).",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#FAF7F2] text-stone-900 antialiased selection:bg-orange-500/20 selection:text-orange-950 min-h-screen">
        {children}
      </body>
    </html>
  );
}
