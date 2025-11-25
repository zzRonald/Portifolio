import { ExternalLink, Github } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import AnimatedBadge from "./AnimatedBadge";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: Array<{ name: string; color: "blue" | "purple" | "green" | "orange" | "pink" | "cyan" }>;
  image?: string;
  liveLink?: string;
  githubLink?: string;
  index?: number;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  image,
  liveLink,
  githubLink,
  index = 0,
}: ProjectCardProps) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 transform ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-8 scale-95"
      }`}
      style={{
        transitionDelay: `${index * 150}ms`,
      }}
    >
      <div className="group relative bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
        {/* Imagem do Projeto */}
        {image && (
          <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        )}

        {/* Conteúdo */}
        <div className="p-6 md:p-8">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {title}
          </h3>

          <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
            {description}
          </p>

          {/* Tecnologias */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-400 mb-3">
              Tecnologias
            </p>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, idx) => (
                <AnimatedBadge key={idx} color={tech.color} delay={idx * 50}>
                  {tech.name}
                </AnimatedBadge>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            {liveLink && (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <ExternalLink className="w-4 h-4" />
                Visitar Site
              </a>
            )}
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
