"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ExternalLink, SlidersHorizontal, ArrowUpDown, Cpu, Video, Globe } from "lucide-react";
import { resumeData, Project } from "@/constants/resumeData";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export default function ProjectsPage() {
  const { projects } = resumeData;

  // States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"default" | "alphabetical" | "tech-count">("default");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Derive unique technologies from all projects to feed filter tags
  const allTech = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.techStack.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [projects]);

  // Categories helper mapping
  const projectCategories = ["All", "AI & Automation", "Real-Time & Media", "Full-Stack"];

  const getProjectCategory = (project: Project): string[] => {
    const list = ["Full-Stack"];
    const t = project.techStack.join(" ").toLowerCase();
    if (t.includes("openai") || t.includes("deepgram") || t.includes("python")) {
      list.push("AI & Automation");
    }
    if (t.includes("webrtc") || t.includes("livekit") || t.includes("ffmpeg") || t.includes("websockets")) {
      list.push("Real-Time & Media");
    }
    return list;
  };

  // Filter and sort logic
  const filteredProjects = useMemo(() => {
    let result = [...projects];

    // Search query filter
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Technology filter
    if (selectedTech) {
      result = result.filter((p) => p.techStack.includes(selectedTech));
    }

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter((p) => getProjectCategory(p).includes(selectedCategory));
    }

    // Sorting
    if (sortBy === "alphabetical") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "tech-count") {
      result.sort((a, b) => b.techStack.length - a.techStack.length);
    }

    return result;
  }, [projects, searchQuery, selectedTech, selectedCategory, sortBy]);

  // Custom Icon selector based on project
  const getProjectIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("spot")) return <Video className="h-6 w-6 text-primary" />;
    if (t.includes("rav")) return <Cpu className="h-6 w-6 text-violet-400" />;
    return <Globe className="h-6 w-6 text-indigo-400" />;
  };

  return (
    <div className="flex-grow w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12 border-b border-border/40 pb-8"
      >
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
          Projects Portfolio
        </h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          Discover a curated list of production platforms I have built. Click any card to inspect full details, architectures, and outcomes.
        </p>
      </motion.div>

      {/* Filter and Search controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 items-stretch md:items-center justify-between">
        {/* Search */}
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by project name, tech stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap gap-3 items-center">
          {/* Categories Tab */}
          <div className="flex items-center gap-1.5 bg-card/60 p-1.5 rounded-lg border border-border">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Menu */}
          <div className="flex items-center gap-1.5 bg-card/60 p-1 rounded-lg border border-border">
            <button
              onClick={() =>
                setSortBy((prev) =>
                  prev === "default"
                    ? "alphabetical"
                    : prev === "alphabetical"
                    ? "tech-count"
                    : "default"
                )
              }
              title={`Sorting: ${sortBy}`}
              className="p-1.5 text-muted-foreground hover:text-foreground rounded transition-colors inline-flex items-center gap-1 text-xs cursor-pointer font-medium"
            >
              <ArrowUpDown className="h-3.5 w-3.5" />
              <span className="capitalize hidden sm:inline-block">{sortBy}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Technology Pills Filter */}
      <div className="mb-10">
        <span className="text-xs uppercase tracking-wider font-mono text-muted-foreground block mb-3 font-semibold">
          Filter by Technology
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTech(null)}
            className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all cursor-pointer ${
              selectedTech === null
                ? "bg-primary/10 border-primary text-primary"
                : "border-border hover:border-border/80 text-muted-foreground hover:text-foreground"
            }`}
          >
            All Tech
          </button>
          {allTech.map((tech) => (
            <button
              key={tech}
              onClick={() => setSelectedTech(tech)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all cursor-pointer ${
                selectedTech === tech
                  ? "bg-primary/10 border-primary text-primary"
                  : "border-border hover:border-border/80 text-muted-foreground hover:text-foreground"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={project.title}
              onClick={() => setActiveProject(project)}
              className="group cursor-pointer rounded-xl border border-border bg-card/35 p-6 hover:border-primary/40 hover:bg-card/60 transition-all duration-300 flex flex-col justify-between glass-card"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2 rounded-lg bg-secondary/60 border border-border">
                    {getProjectIcon(project.title)}
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-primary uppercase">
                    {project.subtitle}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-3 line-clamp-3">
                  {project.details[0]}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <Badge key={tech} variant="outline" className="text-[9px]">
                      {tech}
                    </Badge>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="text-[9px] text-muted-foreground self-center">
                      +{project.techStack.length - 4} more
                    </span>
                  )}
                </div>
                <div className="inline-flex items-center gap-1 text-xs text-primary font-bold group-hover:translate-x-1.5 transition-transform">
                  View Case Study <ExternalLink className="h-3 w-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 border border-dashed border-border rounded-xl"
        >
          <p className="text-muted-foreground">No projects matching your filters.</p>
          <Button
            variant="link"
            onClick={() => {
              setSearchQuery("");
              setSelectedTech(null);
              setSelectedCategory("All");
            }}
            className="mt-2"
          >
            Clear Filters
          </Button>
        </motion.div>
      )}

      {/* Details Dialog */}
      <Dialog isOpen={!!activeProject} onClose={() => setActiveProject(null)}>
        {activeProject && (
          <div className="flex flex-col gap-4">
            <DialogHeader>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-lg bg-secondary/80 border border-border">
                  {getProjectIcon(activeProject.title)}
                </div>
                <div>
                  <span className="text-[10px] font-bold font-mono tracking-widest text-primary uppercase">
                    {activeProject.subtitle}
                  </span>
                  <DialogTitle className="text-2xl font-bold">{activeProject.title}</DialogTitle>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-4 my-4">
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Architecture & Accomplishments
                </h4>
                <ul className="list-disc pl-4 space-y-3 mt-3 text-sm text-muted-foreground leading-relaxed">
                  {activeProject.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.techStack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-border mt-2">
              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button className="w-full cursor-pointer inline-flex items-center justify-center gap-2">
                  Visit Live Site <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
              <Button variant="outline" onClick={() => setActiveProject(null)} className="flex-shrink-0 cursor-pointer">
                Close
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
