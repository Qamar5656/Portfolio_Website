import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ToastProvider } from "@/components/ui/toast";
import { resumeData } from "@/constants/resumeData";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${resumeData.personalInfo.name} | Senior Full-Stack Engineer & AI-Assisted Workflow Architect`,
  description: resumeData.personalInfo.summary.substring(0, 160) + "...",
  keywords: [
    "Senior Full-Stack Engineer",
    "AI Workflow Architect",
    "n8n",
    "CrewAI",
    "Next.js Developer",
    "NestJS",
    "TypeScript",
    "React.js Developer",
    "Qamar Abbas Portfolio",
  ],
  authors: [{ name: resumeData.personalInfo.name }],
  creator: resumeData.personalInfo.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hamza-sajjad-portfolio.vercel.app", // placeholder or base URL
    title: `${resumeData.personalInfo.name} | Senior Full-Stack Engineer`,
    description: resumeData.personalInfo.summary.substring(0, 160) + "...",
    siteName: `${resumeData.personalInfo.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${resumeData.personalInfo.name} | Senior Full-Stack Engineer`,
    description: resumeData.personalInfo.summary.substring(0, 160) + "...",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans relative selection:bg-primary/30 selection:text-foreground">
        {/* Glow backdrop styling */}
        <div className="absolute inset-0 -z-50 overflow-hidden pointer-events-none">
          <div className="absolute left-[10%] top-[5%] h-[400px] w-[400px] rounded-full bg-primary/5 blur-[120px] animate-pulse-slow" />
          <div className="absolute right-[15%] top-[20%] h-[350px] w-[350px] rounded-full bg-violet-500/5 blur-[110px] animate-pulse-slow" />
          <div className="absolute left-[20%] bottom-[10%] h-[500px] w-[500px] rounded-full bg-indigo-500/5 blur-[130px] animate-pulse-slow" />
        </div>

        <ToastProvider>
          <Navbar />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
