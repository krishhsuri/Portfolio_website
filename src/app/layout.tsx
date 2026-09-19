import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF7F2",
};

export const metadata: Metadata = {
  title: "Krish Suri | Software & AI/ML Engineer",
  description:
    "Software & AI/ML Systems Engineer. Research Consultant at WorldQuant BRAIN, Applied AI engineer across RAG, LLM gateways, Kubernetes automation, and low-latency systems in Rust.",
  keywords: [
    "Krish Suri",
    "Software Engineer",
    "AI/ML Engineer",
    "Applied AI",
    "Systems Engineer",
    "Rust",
    "PyO3",
    "Fastify",
    "PostgreSQL",
    "pgvector",
    "RAG",
    "LLM Pipelines",
    "WorldQuant BRAIN",
    "ATRISI Education",
  ],
  authors: [{ name: "Krish Suri", url: "https://github.com/krishhsuri" }],
  openGraph: {
    title: "Krish Suri | Software & AI/ML Engineer",
    description:
      "Software & AI/ML Systems Engineer. Research Consultant at WorldQuant BRAIN and Applied AI engineer across RAG, LLM gateways, Kubernetes automation, and low-latency systems in Rust.",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.png",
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
