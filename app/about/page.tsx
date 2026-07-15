"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, Flame, GraduationCap, Laptop, ShieldCheck, Terminal, Award } from "lucide-react";
import { resumeData } from "@/constants/resumeData";

const fadeInUp = {
  initial: { opacity: 0, y: 25 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function AboutPage() {
  const { personalInfo, education } = resumeData;

  const philosophies = [
    {
      title: "Workflow-First Thinking",
      desc: "Code is a tool to automate. I look at entire engineering processes and model solutions as self-running workflows, eliminating repetitive and manual operations.",
      icon: Terminal
    },
    {
      title: "Invisible AI Integration",
      desc: "AI features should feel magical yet normal. I specialize in integrating LLM pipelines (GPT4, speech transcription, vector embedding) that streamline complex workloads under-the-hood.",
      icon: Cpu
    },
    {
      title: "Production Performance",
      desc: "Uptime and response latency are non-negotiable. I optimize React renders, bundle size, and microservices databases to maintain SLAs of 99.9% and sub-300ms latency.",
      icon: Laptop
    }
  ];

  const strengths = [
    { title: "Architectural Reviews", desc: "Collaborating with senior staff to review system structure, identify risks pre-implementation, and prevent rework cycles." },
    { title: "Team Leadership & Reviews", desc: "Mentoring junior engineers, establishing Git code review guidelines, lifting PR quality, and reducing post-release defects." },
    { title: "Full-Stack Media Pipelines", desc: "Wiring FFmpeg and Playwright pipelines for automated video transcription, clip extraction, and web testing loops." },
    { title: "Secure & Resilient Systems", desc: "Implementing microservice architectures with Docker, WebSockets streaming, OAuth2, and robust API rate-limiting filters." }
  ];

  return (
    <div className="flex-grow w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Page Header */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={fadeInUp}
        className="mb-16 border-b border-border/40 pb-8"
      >
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
          About Me
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl leading-relaxed">
          I am a Senior Full-Stack Engineer and AI Workflow Specialist based in Pakistan. With over 7 years of industry experience, I engineer automated products that drive developer productivity and user engagement.
        </p>
      </motion.div>

      {/* Professional Overview */}
      <section className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-1"
        >
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Professional Overview</h2>
          <p className="text-sm text-primary font-mono mt-2">7+ Years of Industry Experience</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2 text-muted-foreground space-y-6 leading-relaxed"
        >
          <p>
            Throughout my career, I have operated at the intersection of product engineering and system automation. I have spearheaded the end-to-end delivery of over <strong>7 full stack SaaS and CRM platforms</strong>, building polished frontends that interact with robust, real-time backend services.
          </p>
          <p>
            My specialized expertise lies in wiring media processing systems (using FFmpeg) and automated task agents (using n8n and CrewAI). By setting up event-driven ETL pipelines and serverless triggers, I help businesses reduce manual operations and scale their features seamlessly on AWS.
          </p>
        </motion.div>
      </section>

      {/* Engineering Philosophy */}
      <section className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold">Engineering Philosophy</h2>
          <p className="text-sm text-muted-foreground mt-2">Core guidelines that shape my work</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {philosophies.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-xl border border-border bg-card/40 flex flex-col items-center text-center glass-card"
              >
                <div className="p-3 bg-primary/10 rounded-lg border border-primary/20 text-primary mb-4">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{p.title}</h3>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Personal Strengths & Operations */}
      <section className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-1"
        >
          <h2 className="text-2xl font-bold tracking-tight">Core Strengths</h2>
          <p className="text-sm text-muted-foreground mt-2">Where I provide engineering leverage</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {strengths.map((str) => (
            <div key={str.title} className="p-5 rounded-lg border border-border/80 bg-card/20 hover:border-primary/20 transition-all duration-300">
              <h3 className="font-semibold text-foreground">{str.title}</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{str.desc}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Education */}
      <section className="border-t border-border/40 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-1"
          >
            <h2 className="text-2xl font-bold tracking-tight">Education</h2>
            <p className="text-sm text-muted-foreground mt-2">Academic background</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <div className="p-6 rounded-xl border border-border bg-card/30 flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg text-primary border border-primary/20 flex-shrink-0">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-muted-foreground">{education.duration}</span>
                <h3 className="text-lg font-bold text-foreground mt-1">{education.degree}</h3>
                <p className="text-sm text-primary font-semibold mt-0.5">{education.institution}</p>
                <p className="text-xs text-muted-foreground mt-1">{education.location}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
