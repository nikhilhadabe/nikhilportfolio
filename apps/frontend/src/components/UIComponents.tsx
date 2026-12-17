"use client";

import { motion } from "framer-motion";

interface NeonButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "blue" | "purple";
}

import { Magnetic } from "./Magnetic";

export function NeonButton({ children, onClick, className = "", variant = "blue" }: NeonButtonProps) {
  const color = variant === "blue" ? "var(--neon-blue)" : "var(--neon-purple)";
  
  return (
    <Magnetic strength={0.3}>
      <motion.button
        whileHover={{ scale: 1.05, boxShadow: `0 0 20px ${color}` }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className={`px-8 py-3 rounded-full font-bold border-2 transition-all duration-300 ${className}`}
        style={{ 
          borderColor: color,
          color: color,
          background: 'transparent'
        }}
      >
        {children}
      </motion.button>
    </Magnetic>
  );
}

export function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`glass p-6 rounded-2xl ${className}`}>
      {children}
    </div>
  );
}
