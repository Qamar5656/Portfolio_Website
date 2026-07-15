import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "indigo" | "purple" | "emerald" | "orange";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const baseStyles =
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";

  const variants = {
    default:
      "border-transparent bg-primary text-primary-foreground hover:bg-opacity-80",
    secondary:
      "border-transparent bg-secondary text-secondary-foreground hover:bg-opacity-85",
    outline: "text-foreground border-border bg-transparent",
    indigo: "border-indigo-500/20 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20",
    purple: "border-purple-500/20 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20",
    emerald: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20",
    orange: "border-orange-500/20 bg-orange-500/10 text-orange-400 hover:bg-orange-500/20",
  };

  return (
    <div className={cn(baseStyles, variants[variant], className)} {...props} />
  );
}

export { Badge };
