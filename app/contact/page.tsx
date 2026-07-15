"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Check, Send, HelpCircle } from "lucide-react";
import { LinkedinIcon as Linkedin } from "@/components/ui/icons";
import { resumeData } from "@/constants/resumeData";
import { useToast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

// Form validation schema with zod
const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(3, { message: "Subject must be at least 3 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const { personalInfo } = resumeData;
  const { toast } = useToast();
  
  const [isCopied, setIsCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // react-hook-form initialization
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setIsCopied(true);
      toast("Email copied to clipboard!", "success");
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      toast("Failed to copy email.", "error");
    }
  };

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast("Thank you! Your message has been sent successfully.", "success");
    setIsSubmitting(false);
    reset();
  };

  return (
    <div className="flex-grow w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12 border-b border-border/40 pb-8"
      >
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
          Get in Touch
        </h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          Have an automation workflow, SaaS platform, or contract engagement in mind? Send a message and let's get started.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
        {/* Contact Info (2 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-2 space-y-6"
        >
          <div className="rounded-xl border border-border bg-card/40 p-6 space-y-6 glass-card">
            <h3 className="text-xl font-bold text-foreground">Contact Details</h3>
            
            <div className="space-y-4 text-sm">
              {/* Email Block */}
              <div className="flex items-start gap-3.5 group">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary border border-primary/20 flex-shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="flex-grow min-w-0">
                  <span className="text-xs text-muted-foreground block font-mono">Email Address</span>
                  <a href={`mailto:${personalInfo.email}`} className="text-foreground font-medium hover:underline block truncate mt-0.5">
                    {personalInfo.email}
                  </a>
                  <button
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1 text-[11px] text-primary/80 hover:text-primary font-bold mt-1.5 cursor-pointer focus:outline-none"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy Email
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone Block */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary border border-primary/20 flex-shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-muted-foreground block font-mono">Phone Number</span>
                  <span className="text-foreground font-medium block mt-0.5">{personalInfo.phone}</span>
                </div>
              </div>

              {/* Location Block */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary border border-primary/20 flex-shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-muted-foreground block font-mono">Location</span>
                  <span className="text-foreground font-medium block mt-0.5">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            {/* Social Connect Link */}
            <div className="border-t border-border/60 pt-6">
              <span className="text-xs text-muted-foreground block font-mono mb-3">Professional Channels</span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-foreground hover:bg-primary border border-primary/30 px-4 py-2.5 rounded-lg transition-all w-full justify-center group"
              >
                Connect on LinkedIn
                <Linkedin className="h-4 w-4 group-hover:scale-105 transition-transform" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact Form (3 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-3"
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-xl border border-border bg-card/25 p-6 md:p-8 space-y-5 glass-card"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name Field */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-semibold text-muted-foreground uppercase font-mono">
                  Full Name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  {...register("name")}
                  className={errors.name ? "border-rose-500 focus-visible:ring-rose-500/30" : ""}
                />
                {errors.name && (
                  <p className="text-xs text-rose-500 font-medium">{errors.name.message}</p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-muted-foreground uppercase font-mono">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  {...register("email")}
                  className={errors.email ? "border-rose-500 focus-visible:ring-rose-500/30" : ""}
                />
                {errors.email && (
                  <p className="text-xs text-rose-500 font-medium">{errors.email.message}</p>
                )}
              </div>
            </div>

            {/* Subject Field */}
            <div className="space-y-1.5">
              <label htmlFor="subject" className="text-xs font-semibold text-muted-foreground uppercase font-mono">
                Subject
              </label>
              <Input
                id="subject"
                type="text"
                placeholder="Workflow Automations Engagement"
                {...register("subject")}
                className={errors.subject ? "border-rose-500 focus-visible:ring-rose-500/30" : ""}
              />
              {errors.subject && (
                <p className="text-xs text-rose-500 font-medium">{errors.subject.message}</p>
              )}
            </div>

            {/* Message Field */}
            <div className="space-y-1.5">
              <label htmlFor="message" className="text-xs font-semibold text-muted-foreground uppercase font-mono">
                Message Detail
              </label>
              <Textarea
                id="message"
                placeholder="Describe your project, objectives, and timeframe..."
                {...register("message")}
                className={errors.message ? "border-rose-500 focus-visible:ring-rose-500/30" : ""}
              />
              {errors.message && (
                <p className="text-xs text-rose-500 font-medium">{errors.message.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              isLoading={isSubmitting}
              className="w-full flex items-center justify-center gap-2 cursor-pointer mt-4"
            >
              Send Message <Send className="h-4 w-4" />
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
