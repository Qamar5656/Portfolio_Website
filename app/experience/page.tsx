"use client";

import React, { useState } from "react";
import { motion as motionElement, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, ChevronDown, ChevronUp, MapPin, Sparkles } from "lucide-react";
import { resumeData } from "@/constants/resumeData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Helper function to map tech tags to specific colored badge categories
function getTechVariant(tech: string) {
  const t = tech.toLowerCase();
  if (t.includes("react") || t.includes("next") || t.includes("typescript") || t.includes("tailwind") || t.includes("mui") || t.includes("ant")) {
    return "indigo";
  }
  if (t.includes("node") || t.includes("nest") || t.includes("express") || t.includes("graphql") || t.includes("websocket")) {
    return "purple";
  }
  if (t.includes("n8n") || t.includes("crewai") || t.includes("openai") || t.includes("deepgram") || t.includes("ffmpeg") || t.includes("playwright")) {
    return "emerald";
  }
  if (t.includes("aws") || t.includes("docker") || t.includes("kubernetes") || t.includes("ci/cd")) {
    return "orange";
  }
  return "secondary";
}

export default function ExperiencePage() {
  const { experience } = resumeData;

  // Track expanded state for each experience item (by default, the first is expanded)
  const [expandedIndices, setExpandedIndices] = useState<Record<number, boolean>>({
    0: true
  });

  const toggleExpand = (idx: number) => {
    setExpandedIndices((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  // Pre-compiled list of all unique technologies per job (extracted or mapped logically to populate experience badges)
  const experienceTech: Record<number, string[]> = {
    0: ["React.js", "Next.js", "NestJS", "Node.js", "n8n", "CrewAI", "OpenAI GPT4", "Deepgram", "FFmpeg", "Playwright", "AWS", "Docker", "Kubernetes", "GitLab CI/CD"],
    1: ["React.js", "Node.js", "Tailwind CSS", "MUI", "Ant Design", "Firebase Realtime Database", "GraphQL", "REST API", "Git"],
    2: ["React.js", "Redux Toolkit (RTK)", "React Query", "GraphQL", "JavaScript (ES6+)", "CSS", "HTML"]
  };

  return (
    <div className="flex-grow w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <motionElement.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 border-b border-border/40 pb-8"
      >
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
          Work Experience
        </h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          Explore my professional timeline, highlighting major software products, architectural improvements, and AI pipeline deliveries.
        </p>
      </motionElement.div>

      {/* Timeline Section */}
      <div className="relative border-l-2 border-border/70 ml-4 md:ml-6 pl-6 md:pl-10 space-y-12">
        {experience.map((job, idx) => {
          const isExpanded = !!expandedIndices[idx];
          const techList = experienceTech[idx] || [];

          return (
            <motionElement.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Icon Badge */}
              <div className="absolute -left-[45px] md:-left-[58px] top-1.5 flex items-center justify-center h-9 w-9 rounded-full bg-card border border-border shadow-sm group-hover:border-primary/50 transition-colors">
                {idx === 0 ? (
                  <Sparkles className="h-4.5 w-4.5 text-primary" />
                ) : (
                  <Briefcase className="h-4.5 w-4.5 text-muted-foreground" />
                )}
              </div>

              {/* Job Container */}
              <div className="rounded-xl border border-border bg-card/45 p-6 hover:border-border/80 transition-all duration-300 glass-card">
                {/* Header Information */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider font-mono text-primary uppercase bg-primary/5 border border-primary/10 px-2 py-0.5 rounded">
                      {job.company}
                    </span>
                    <h2 className="text-2xl font-bold mt-2 text-foreground">
                      {job.role}
                    </h2>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mt-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {job.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  {/* Toggle button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleExpand(idx)}
                    className="self-start text-xs border border-border bg-card/25 gap-1.5"
                  >
                    {isExpanded ? (
                      <>
                        Collapse Details <ChevronUp className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        Expand Details <ChevronDown className="h-3.5 w-3.5" />
                      </>
                    )}
                  </Button>
                </div>

                {/* Tech tags preview (always visible) */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {techList.map((tech) => (
                    <Badge key={tech} variant={getTechVariant(tech)} className="text-[10px]">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Expanded Details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motionElement.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 border-t border-border/50 mt-6">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                          Responsibilities & Key Accomplishments
                        </h3>
                        <ul className="space-y-3.5 list-disc pl-4 text-sm text-muted-foreground leading-relaxed">
                          {job.responsibilities.map((resp, rid) => (
                            <li key={rid} className="hover:text-foreground transition-colors duration-150">
                              {resp}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motionElement.div>
                  )}
                </AnimatePresence>
              </div>
            </motionElement.div>
          );
        })}
      </div>
    </div>
  );
}
