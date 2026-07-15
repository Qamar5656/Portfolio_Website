"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bot, Cpu, Database, Layout, ShieldAlert, Sliders, Terminal, Network } from "lucide-react";
import { resumeData } from "@/constants/resumeData";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Helper to choose appropriate category icons
const getCategoryIcon = (category: string) => {
  const c = category.toLowerCase();
  if (c.includes("ai") || c.includes("auto")) return <Bot className="h-5 w-5 text-emerald-400" />;
  if (c.includes("front")) return <Layout className="h-5 w-5 text-indigo-400" />;
  if (c.includes("back")) return <Cpu className="h-5 w-5 text-purple-400" />;
  if (c.includes("data")) return <Database className="h-5 w-5 text-blue-400" />;
  if (c.includes("cloud") || c.includes("dev")) return <Sliders className="h-5 w-5 text-orange-400" />;
  if (c.includes("auth") || c.includes("sec")) return <ShieldAlert className="h-5 w-5 text-rose-400" />;
  if (c.includes("media") || c.includes("time")) return <Network className="h-5 w-5 text-teal-400" />;
  return <Terminal className="h-5 w-5 text-muted-foreground" />;
};

// Helper for category custom borders
const getCategoryBorder = (category: string) => {
  const c = category.toLowerCase();
  if (c.includes("ai") || c.includes("auto")) return "hover:border-emerald-500/30 hover:shadow-emerald-950/20";
  if (c.includes("front")) return "hover:border-indigo-500/30 hover:shadow-indigo-950/20";
  if (c.includes("back")) return "hover:border-purple-500/30 hover:shadow-purple-950/20";
  if (c.includes("data")) return "hover:border-blue-500/30 hover:shadow-blue-950/20";
  if (c.includes("cloud") || c.includes("dev")) return "hover:border-orange-500/30 hover:shadow-orange-950/20";
  if (c.includes("auth") || c.includes("sec")) return "hover:border-rose-500/30 hover:shadow-rose-950/20";
  if (c.includes("media") || c.includes("time")) return "hover:border-teal-500/30 hover:shadow-teal-950/20";
  return "hover:border-primary/30";
};

// Framer motion variants
const containerVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as any } },
};

export default function SkillsPage() {
  const { skills } = resumeData;

  return (
    <div className="flex-grow w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 border-b border-border/40 pb-8"
      >
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
          Technical Capabilities
        </h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          A granular view of my engineering toolkit. Each capsule represents professional experience across SaaS systems, automation workflows, and production integrations.
        </p>
      </motion.div>

      {/* Grid of Skill Categories */}
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {skills.map((category) => (
          <motion.div
            key={category.category}
            variants={cardVariants}
            className={`flex flex-col h-full rounded-xl border border-border bg-card/30 p-6 transition-all duration-300 glass-card ${getCategoryBorder(
              category.category
            )}`}
          >
            {/* Category Title & Icon */}
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-border/40">
              <div className="p-2 rounded-lg bg-secondary/80 border border-border">
                {getCategoryIcon(category.category)}
              </div>
              <h3 className="font-bold text-lg text-foreground">
                {category.category}
              </h3>
            </div>

            {/* List of Skills */}
            <div className="flex flex-wrap gap-2 mt-auto">
              {category.items.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="px-2.5 py-1 text-xs bg-card/40 hover:bg-secondary/60 hover:text-foreground transition-all cursor-default"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
