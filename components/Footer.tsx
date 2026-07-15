"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/icons";
import { resumeData } from "@/constants/resumeData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/40 bg-background/60 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Info */}
        <div className="text-center md:text-left">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} {resumeData.personalInfo.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            Built with Next.js, TypeScript, Tailwind CSS, & Framer Motion.
          </p>
        </div>

        {/* Links & Top */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <a
              href={resumeData.personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-secondary/50"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${resumeData.personalInfo.email}`}
              className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-secondary/50"
              aria-label="Email Address"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex items-center justify-center p-2.5 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-secondary/40 transition-all cursor-pointer shadow-sm group"
          >
            <ArrowUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
