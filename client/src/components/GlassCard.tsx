import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`backdrop-blur-md bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/15 dark:hover:bg-white/10 transition-all duration-300 hover:shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
}
