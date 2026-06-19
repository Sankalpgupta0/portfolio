"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 cursor-pointer select-none whitespace-nowrap";

    const variants = {
      primary:
        "bg-[#3B82F6] hover:bg-[#2563EB] text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30",
      secondary:
        "bg-[#111111] hover:bg-[#1a1a1a] text-white border border-[#222222] hover:border-[#333333]",
      ghost: "hover:bg-white/5 text-[#A1A1AA] hover:text-white",
      outline:
        "border border-[#222222] hover:border-[#3B82F6] text-white hover:text-[#3B82F6] bg-transparent",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-5 py-2.5 text-sm",
      lg: "px-7 py-3 text-base",
    };

    return (
      <motion.button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";

export { Button };
