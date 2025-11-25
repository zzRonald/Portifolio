import { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  index?: number;
}

export default function AnimatedCard({
  children,
  className = "",
  delay = 0,
  index = 0,
}: AnimatedCardProps) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  const staggerDelay = delay + (index * 100);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 transform ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-8 scale-95"
      } ${className}`}
      style={{
        transitionDelay: `${staggerDelay}ms`,
      }}
    >
      {children}
    </div>
  );
}
