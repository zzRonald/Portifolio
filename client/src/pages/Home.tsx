import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ExternalLink, Code2, Database, GitBranch, Briefcase, GraduationCap, Award } from "lucide-react";
import { APP_LOGO, APP_TITLE } from "@/const";
import { useState } from "react";
import TypingAnimation from "@/components/TypingAnimation";
import ScrollRevealSection from "@/components/ScrollRevealSection";
import AnimatedCard from "@/components/AnimatedCard";
import ProjectCard from "@/components/ProjectCard";
import GlassCard from "@/components/GlassCard";

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");

  const projects = [
    {
      title: "TechNews",
      description: "Sistema completo de notícias com autenticação, gerenciamento de usuários e integração com GitHub OAuth. Plataforma moderna para leitura e compartilhamento de notícias sobre tecnologia com interface responsiva e intuitiva.",
      technologies: [
        { name: "React", color: "blue" as const },
        { name: "JavaScript", color: "orange" as const },
        { name: "Node.js", color: "green" as const },
        { name: "SQLite", color: "green" as const },
        { name: "Tailwind CSS", color: "cyan" as const },
        { name: "OAuth", color: "purple" as const }
      ],
      liveLink: "https://technewso.netlify.app",
      githubLink: "https://github.com/zzRonald",
      image: "/technews-project.jpg",
    },
  ];

  const skills = [
    { category: "Frontend", items: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"] },
    { category: "Backend", items: ["Node.js", "Python", ".NET", "APIs REST"] },
    { category: "Databases", items: ["SQLite", "SQL", "Data Modeling"] },
    { category: "Tools", items: ["Git/GitHub", "ETL", "XML Processing"] },
  ];

  const education = [
    {
      institution: "Instituto Superior do Litoral do Paraná",
      course: "Bacharel em Sistemas de Informação",
      period: "01/2023 - 07/2026",
      status: "Cursando",
      description: "Formação em desenvolvimento de competências técnicas e de gestão. Conhecimentos em Programação, Tecnologia, Redes, Bancos de Dados e Infraestrutura.",
    },
  ];

  const certificates = [
    {
      title: "Fundamentos de Data Science e Inteligência Artificial",
      issuer: "Data Science Academy",
      date: "16/09/2024",
      hours: "24h",
      score: "98%",
      link: "https://drive.google.com/file/d/1H6-woDnYMEkpOFHiKoyOcLslBfdCUyrb/view?usp=drive_link",
    },
    {
      title: "Dynamic English Specialist",
      issuer: "Certificação Internacional",
      date: "01/01/2024",
      hours: "Avançado",
      score: "C1",
      link: null,
    },
  ];

  const experience = [
    {
      position: "Assistente Administrativo",
      company: "Empresa Atual",
      period: "01/2023 - Atual",
      highlights: [
        "Manipulação e processamento de dados estruturados (XML), ETL (Extract, Transform, Load), integração de dados",
        "Desenvolvimento de aplicativos .NET e automação de processos",
        "Automação de fechamento, validação e conformidade (compliance)",
        "Integração de sistemas e desenvolvimento de APIs",
      ],
    },
    {
      position: "Auxiliar Administrativo",
      company: "Empresa Anterior",
      period: "01/2021 - 01/2023",
      highlights: [
        "Atividades fiscais e controle de documentos eletrônicos",
        "Emissão de notas fiscais e validação de dados",
        "Contato com fornecedores e recepção de carga",
        "Atendimento ao público",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              RC
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Sobre</a>
              <a href="#skills" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Habilidades</a>
              <a href="#experience" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Experiência</a>
              <a href="#education" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Formação</a>
              <a href="#projects" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Projetos</a>
              <a href="#certificates" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Certificados</a>
            </div>
            <div className="flex gap-4">
              <a href="https://github.com/zzRonald" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all hover:scale-110">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/dev-ronald/" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden">
        {/* Fundo animado */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: "2s" }}></div>
        </div>

        <div className="max-w-5xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Texto */}
            <div className="animate-fade-in order-2 md:order-1">
              <div className="mb-8">
                <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  <TypingAnimation text="Ronald Carvalho" speed={150} />
                </h1>
                <p className="text-2xl md:text-3xl text-slate-700 dark:text-slate-300 mb-4 font-semibold animate-slide-down" style={{ animationDelay: "1.5s" }}>
                  Desenvolvedor Full-Stack Júnior
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl leading-relaxed animate-slide-up" style={{ animationDelay: "2s" }}>
                  Apaixonado por criar soluções digitais com <strong>React</strong>, <strong>JavaScript</strong> e <strong>Node.js</strong>. 
                  Focado em aprender, colaborar e entregar código limpo e eficiente.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 animate-scale-in" style={{ animationDelay: "2.5s" }}>
                <a href="#about" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 text-center hover:shadow-lg">
                  Saiba Mais
                </a>
                <a href="mailto:dev.ronaldd@gmail.com" className="border-2 border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 text-center hover:shadow-lg">
                  Contato
                </a>
              </div>
            </div>

            {/* Foto */}
            <div className="order-1 md:order-2 flex justify-center animate-slide-up">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-2xl opacity-30 animate-pulse-glow"></div>
                <img
                  src="/profile.jpg"
                  alt="Ronald Carvalho"
                  className="relative w-80 h-auto rounded-3xl shadow-2xl object-cover border-4 border-white dark:border-slate-800 hover:scale-105 transition-transform duration-300 hover:shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <ScrollRevealSection>
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sobre Mim
            </h2>
          </ScrollRevealSection>
          <ScrollRevealSection delay={200}>
            <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-8 md:p-12 border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow duration-300">
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 mb-6">
                Sou um desenvolvedor em formação na área de <strong>Sistemas de Informação</strong>, com experiência prática em <strong>Front-end</strong>, <strong>Back-end</strong> e <strong>bancos de dados</strong>. 
                Atualmente, estou no início da minha carreira profissional e busco aplicar meus conhecimentos técnicos em projetos desafiadores.
              </p>
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 mb-6">
                Tenho sólida formação em <strong>React</strong>, <strong>JavaScript</strong>, <strong>Node.js</strong>, <strong>Python</strong> e <strong>.NET</strong>, 
                adquirida através de projetos acadêmicos, cursos especializados e iniciativas próprias. Também possuo experiência com <strong>Git/GitHub</strong>, 
                <strong>processamento de dados XML</strong>, <strong>ETL</strong> e <strong>integração de APIs</strong>.
              </p>
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                Como <strong>Assistente Administrativo</strong>, aplico diariamente conhecimentos técnicos em automação de processos, desenvolvimento de aplicativos 
                e integração de sistemas. Sou fluente em <strong>Inglês (C1)</strong> e possuo certificação em <strong>Fundamentos de Data Science e Inteligência Artificial</strong>. 
                Tenho disposição para aprender novas tecnologias, colaborar em equipe e entregar soluções eficientes e escaláveis.
              </p>
            </div>
          </ScrollRevealSection>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <ScrollRevealSection>
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Habilidades Técnicas
            </h2>
          </ScrollRevealSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skillGroup, idx) => (
              <AnimatedCard key={idx} index={idx} delay={100}>
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    {skillGroup.category === "Frontend" && <Code2 className="w-6 h-6 text-blue-600" />}
                    {skillGroup.category === "Backend" && <Code2 className="w-6 h-6 text-purple-600" />}
                    {skillGroup.category === "Databases" && <Database className="w-6 h-6 text-green-600" />}
                    {skillGroup.category === "Tools" && <GitBranch className="w-6 h-6 text-orange-600" />}
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{skillGroup.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, i) => (
                      <span key={i} className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-3 py-1 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <ScrollRevealSection>
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Experiência Profissional
            </h2>
          </ScrollRevealSection>
          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <AnimatedCard key={idx} index={idx} delay={150}>
                <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <Briefcase className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{exp.position}</h3>
                      <p className="text-slate-600 dark:text-slate-400">{exp.company} • {exp.period}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 ml-10">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="text-slate-700 dark:text-slate-300 flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <ScrollRevealSection>
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Formação Acadêmica
            </h2>
          </ScrollRevealSection>
          <div className="space-y-8">
            {education.map((edu, idx) => (
              <AnimatedCard key={idx} index={idx} delay={200}>
                <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <GraduationCap className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{edu.course}</h3>
                      <p className="text-slate-600 dark:text-slate-400">{edu.institution}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-500">{edu.period} • {edu.status}</p>
                    </div>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 ml-10">{edu.description}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <ScrollRevealSection>
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Certificados
            </h2>
          </ScrollRevealSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certificates.map((cert, idx) => (
              <AnimatedCard key={idx} index={idx} delay={100}>
                <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start gap-3 mb-3">
                    <Award className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{cert.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{cert.issuer}</p>
                  <div className="flex gap-4 text-sm text-slate-600 dark:text-slate-400 mb-4">
                    <span>📅 {cert.date}</span>
                    <span>⏱️ {cert.hours}</span>
                    <span>⭐ {cert.score}</span>
                  </div>
                  {cert.link && (
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold text-sm hover:translate-x-1 transition-transform">
                      Ver Certificado <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <ScrollRevealSection>
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Projetos
            </h2>
          </ScrollRevealSection>
          <div className="grid grid-cols-1 gap-8">
            {projects.map((project, idx) => (
              <ProjectCard
                key={idx}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                image={project.image}
                liveLink={project.liveLink}
                githubLink={project.githubLink}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 relative overflow-hidden">
        {/* Fundo animado */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float"></div>
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{ animationDelay: "2s" }}></div>
        </div>

        <ScrollRevealSection className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-white">Vamos Trabalhar Juntos?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Estou em busca de oportunidades para crescer profissionalmente. Se você tem um projeto interessante ou gostaria de conversar, não hesite em entrar em contato!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:dev.ronaldd@gmail.com" className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-2 hover:shadow-lg">
              <Mail className="w-5 h-5" /> Email
            </a>
            <a href="https://github.com/zzRonald" target="_blank" rel="noopener noreferrer" className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-2 hover:shadow-lg">
              <Github className="w-5 h-5" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/dev-ronald/" target="_blank" rel="noopener noreferrer" className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-2 hover:shadow-lg">
              <Linkedin className="w-5 h-5" /> LinkedIn
            </a>
          </div>
        </ScrollRevealSection>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-4">
            © 2024 Ronald Carvalho. Desenvolvedor Full-Stack Júnior | React • JavaScript • Node.js
          </p>
          <div className="flex justify-center gap-6 mb-4">
            <a href="https://github.com/zzRonald" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors hover:scale-110">GitHub</a>
            <a href="https://www.linkedin.com/in/dev-ronald/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors hover:scale-110">LinkedIn</a>
            <a href="mailto:dev.ronaldd@gmail.com" className="hover:text-white transition-colors hover:scale-110">Email</a>
          </div>
          <p className="text-sm">Desenvolvido com React, JavaScript e Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
