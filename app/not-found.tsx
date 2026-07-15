"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Terminal, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex-grow flex flex-col items-center justify-center py-24 px-4 text-center grid-bg relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,hsl(var(--background))_90%)] pointer-events-none" />

      <div className="max-w-md mx-auto z-10 flex flex-col items-center">
        {/* Terminal Header Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="p-4 bg-destructive/10 rounded-full border border-destructive/20 text-destructive mb-6"
        >
          <Terminal className="h-10 w-10" />
        </motion.div>

        {/* Error Code */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-7xl font-extrabold tracking-widest text-foreground font-mono"
        >
          404
        </motion.h1>

        {/* Message */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl font-semibold mt-4 text-foreground"
        >
          Route Not Found
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-sm text-muted-foreground mt-2 leading-relaxed max-w-sm"
        >
          The resource you are looking for has either been moved, renamed, or does not exist in the workspace router structure.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full"
        >
          <Link href="/" className="w-full">
            <Button className="w-full cursor-pointer flex items-center justify-center gap-2">
              <Home className="h-4 w-4" /> Back to Safety
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
