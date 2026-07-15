"use client";

import React from "react";
import { motion } from "framer-motion";
import { Printer, Download, Mail, Phone, MapPin, ArrowLeft, ArrowUpRight } from "lucide-react";
import { LinkedinIcon as Linkedin } from "@/components/ui/icons";
import { resumeData } from "@/constants/resumeData";
import { Button } from "@/components/ui/button";

export default function ResumePage() {
  const { personalInfo, skills, experience, education } = resumeData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-grow w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Controls (Hidden in Print) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 no-print border-b border-border/40 pb-6"
      >
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
            Resume
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Print or download Qamar's verified technical resume.
          </p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button onClick={handlePrint} variant="outline" className="flex-1 sm:flex-initial cursor-pointer gap-2 text-xs">
            <Printer className="h-4 w-4" /> Print Resume
          </Button>
          <Button onClick={handlePrint} className="flex-1 sm:flex-initial cursor-pointer gap-2 text-xs">
            <Download className="h-4 w-4" /> Download PDF
          </Button>
        </div>
      </motion.div>

      {/* Printable Resume Container */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="bg-card text-foreground border border-border rounded-xl p-8 sm:p-12 shadow-md leading-relaxed selection:bg-primary/20 selection:text-foreground print:border-none print:bg-white print:text-black print:p-0 print:shadow-none"
      >
        {/* Name and title */}
        <header className="border-b border-border/60 pb-6 print:border-black/20">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground print:text-black">
            {personalInfo.name}
          </h2>
          <p className="text-base text-primary font-semibold mt-1.5 print:text-black/80">
            Senior Full-Stack Engineer & AI-Assisted Workflow Architect
          </p>

          {/* Contact Details */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-xs text-muted-foreground print:text-black/70">
            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Mail className="h-3.5 w-3.5" />
              {personalInfo.email}
            </a>
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              {personalInfo.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {personalInfo.location}
            </span>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn Profile
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="py-6 border-b border-border/40 print:border-black/10">
          <h3 className="text-xs uppercase tracking-widest font-mono font-bold text-primary mb-3 print:text-black">
            Summary
          </h3>
          <p className="text-sm text-muted-foreground print:text-black/85 leading-relaxed">
            {personalInfo.summary}
          </p>
        </section>

        {/* Skills */}
        <section className="py-6 border-b border-border/40 print:border-black/10">
          <h3 className="text-xs uppercase tracking-widest font-mono font-bold text-primary mb-4 print:text-black">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs">
            {skills.map((category) => (
              <div key={category.category} className="flex flex-col gap-1.5">
                <span className="font-bold text-foreground print:text-black">{category.category}</span>
                <span className="text-muted-foreground print:text-black/75">
                  {category.items.join(", ")}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="py-6 border-b border-border/40 print:border-black/10">
          <h3 className="text-xs uppercase tracking-widest font-mono font-bold text-primary mb-6 print:text-black">
            Professional Experience
          </h3>
          <div className="space-y-6">
            {experience.map((job, idx) => (
              <div key={idx} className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-foreground print:text-black">
                      {job.role}
                    </h4>
                    <p className="text-xs font-semibold text-primary/95 print:text-black/90">
                      {job.company} &mdash; <span className="text-muted-foreground font-normal print:text-black/70">{job.location}</span>
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-muted-foreground print:text-black/70">
                    {job.duration}
                  </span>
                </div>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-muted-foreground print:text-black/80 leading-relaxed mt-2">
                  {job.responsibilities.map((resp, rid) => (
                    <li key={rid}>{resp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="pt-6">
          <h3 className="text-xs uppercase tracking-widest font-mono font-bold text-primary mb-4 print:text-black">
            Education
          </h3>
          <div className="flex justify-between items-start text-xs text-muted-foreground print:text-black/80">
            <div>
              <h4 className="font-bold text-foreground print:text-black">
                {education.degree}
              </h4>
              <p className="mt-0.5">{education.institution} &mdash; {education.location}</p>
            </div>
            <span className="font-mono">{education.duration}</span>
          </div>
        </section>
      </motion.article>
    </div>
  );
}
