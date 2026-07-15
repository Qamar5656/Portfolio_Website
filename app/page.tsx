"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Cpu, Layers, Sparkles, Terminal, Video, Globe, PhoneCall } from "lucide-react";
import { resumeData } from "@/constants/resumeData";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Variants for staggered entrance animation
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" as any }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
    }
  },
  viewport: { once: true }
};

export default function HomePage() {
  const { personalInfo, projects, skills, experience } = resumeData;

  // Key performance highlights extracted from resume details
  const highlights = [
    { value: "7+", label: "SaaS Platforms Delivered", desc: "React/Next.js and NestJS full-stack products" },
    { value: "10k+", label: "Monthly Active Users", desc: "Served with sub-300ms API response latency" },
    { value: "40%", label: "Content Ops Efficiency", desc: "Automated via OpenAI GPT4 & Deepgram speech pipelines" },
    { value: "99.9%", label: "Uptime SLA Sustained", desc: "AWS ECS & ECR container architectures with Kubernetes" }
  ];

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* 2. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 grid-bg">
        {/* Spotlight overlay effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,hsl(var(--background))_95%)] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary"
          >
            <Sparkles className="h-3 w-3 animate-pulse" />
            <span>AI-Assisted Workflow Architect & Senior Engineer</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight"
          >
            Engineering Self-Running{" "}
            <span className="bg-gradient-to-r from-primary via-violet-400 to-indigo-500 bg-clip-text text-transparent block mt-2 sm:inline-block">
              Intelligent Pipelines
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed"
          >
            I build production systems for real-time communication, AI video editing, and CRM automation—pairing polished frontends with highly robust microservice backends.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link href="/projects" className="w-full sm:w-auto">
              <Button size="lg" className="w-full">
                View My Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full">
                Contact Me
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 3. Quick Introduction Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/25 border-y border-border/40 relative">
        <div className="max-w-5xl mx-auto">
          <motion.div
            {...fadeInUp}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start"
          >
            <div className="md:col-span-1">
              <h2 className="text-xs uppercase tracking-widest text-primary font-mono font-semibold">
                Brief Introduction
              </h2>
              <h3 className="text-3xl font-bold mt-2">The Philosophy</h3>
            </div>
            <div className="md:col-span-2 text-muted-foreground space-y-4 text-base sm:text-lg leading-relaxed">
              <p>
                As a software engineer who "thinks in workflows", my mission is to make advanced AI integrations feel completely invisible to end users. Over the past 7 years, I've designed and deployed fully automated architectures that eliminate hours of repetitive engineering operations and replace manual content tasks with autonomous pipelines.
              </p>
              <p className="text-foreground font-medium">
                Expert across React.js, Next.js, Node.js, NestJS, and TypeScript. Experienced deploying on AWS container suites with zero-downtime CI/CD pipelines.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Featured Highlights Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {highlights.map((h, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="p-6 rounded-xl border border-border bg-card/50 hover:border-primary/30 transition-all duration-300 glass-card"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-primary font-mono">
                  {h.value}
                </div>
                <div className="text-sm font-semibold text-foreground mt-2">
                  {h.label}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {h.desc}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. Featured Projects Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/10 border-t border-border/40">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeInUp} className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-xs uppercase tracking-widest text-primary font-mono font-semibold">
                Work Highlights
              </h2>
              <h3 className="text-3xl font-bold mt-2">Featured Projects</h3>
            </div>
            <Link
              href="/projects"
              className="text-sm text-primary font-semibold inline-flex items-center gap-1 hover:underline"
            >
              See All Projects <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.slice(0, 2).map((project, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                className="group relative overflow-hidden rounded-xl border border-border bg-card/45 p-6 hover:border-primary/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono text-primary uppercase font-bold tracking-wider">
                      {project.subtitle}
                    </span>
                    {idx === 0 ? <Video className="h-4 w-4 text-muted-foreground" /> : <Bot className="h-4 w-4 text-muted-foreground" />}
                  </div>
                  <h4 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mt-3 line-clamp-3">
                    {project.details[0]}
                  </p>
                </div>
                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="outline" className="text-[10px]">
                        {tech}
                      </Badge>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[10px] text-muted-foreground self-center">
                        +{project.techStack.length - 4} more
                      </span>
                    )}
                  </div>
                  <Link href="/projects" className="w-full">
                    <Button variant="secondary" size="sm" className="w-full">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Skills Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-xs uppercase tracking-widest text-primary font-mono font-semibold">
              Capabilities
            </h2>
            <h3 className="text-3xl font-bold mt-2">Core Stack</h3>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-wrap justify-center gap-3"
          >
            {skills.slice(0, 4).flatMap(cat => cat.items.slice(0, 4)).map((skill) => (
              <motion.div
                key={skill}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-5 py-2.5 rounded-lg border border-border bg-card/60 text-sm font-medium hover:border-primary/40 hover:bg-card transition-all cursor-default flex items-center gap-2"
              >
                <Terminal className="h-4 w-4 text-primary/75" />
                <span>{skill}</span>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-8">
            <Link href="/skills">
              <Button variant="outline" size="sm">
                View Full Skill Map
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Professional Timeline Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/10 border-t border-border/40">
        <div className="max-w-3xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-xs uppercase tracking-widest text-primary font-mono font-semibold">
              Employment History
            </h2>
            <h3 className="text-3xl font-bold mt-2">Career Milestones</h3>
          </motion.div>

          <div className="relative border-l-2 border-border pl-6 space-y-10">
            {experience.slice(0, 2).map((exp, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full bg-primary border-4 border-background" />

                <div>
                  <span className="text-xs font-mono text-muted-foreground">
                    {exp.duration}
                  </span>
                  <h4 className="text-xl font-bold text-foreground mt-1">
                    {exp.role}
                  </h4>
                  <p className="text-sm font-semibold text-primary">
                    {exp.company} &mdash; <span className="text-muted-foreground font-normal">{exp.location}</span>
                  </p>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                    {exp.responsibilities[0]}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/experience">
              <Button variant="outline" size="sm">
                Explore Interactive Timeline
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Call-To-Action Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-border/40 relative overflow-hidden bg-card/30">
        {/* Dynamic ambient bottom spotlight */}
        <div className="absolute bottom-0 left-[50%] -translate-x-[50%] h-[300px] w-[500px] rounded-full bg-primary/10 blur-[100px] pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center z-10 relative">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Accelerate Your AI Workflows?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
              If you're looking for a senior full-stack engineer who understands pipelines, scale architectures, and smooth user experiences, let's collaborate.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button size="lg" className="w-full">
                  Let's Connect <PhoneCall className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/resume" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full">
                  View Full Resume
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
