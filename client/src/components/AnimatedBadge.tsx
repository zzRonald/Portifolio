import { ReactNode } from "react";

interface AnimatedBadgeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  color?: "blue" | "purple" | "green" | "orange" | "pink" | "cyan";
}

const colorMap = {
  blue: "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 border-blue-300 dark:border-blue-700",
  purple: "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-100 border-purple-300 dark:border-purple-700",
  green: "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 border-green-300 dark:border-green-700",
  orange: "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-100 border-orange-300 dark:border-orange-700",
  pink: "bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-100 border-pink-300 dark:border-pink-700",
  cyan: "bg-cyan-100 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-100 border-cyan-300 dark:border-cyan-700",
};

export default function AnimatedBadge({
  children,
  className = "",
  delay = 0,
  color = "blue",
}: AnimatedBadgeProps) {
  return (
    <span
      className={`inline-block px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-default ${colorMap[color]} ${className}`}
      style={{
        animation: `slideIn 0.5s ease-out`,
        animationDelay: `${delay}ms`,
        animationFillMode: "both",
      }}
    >
      {children}
    </span>
  );
}
