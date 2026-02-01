"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, Github, Zap, Brain, TrendingUp } from "lucide-react";
import styles from "./Projects.module.css";

const projects = [
  {
    id: 1,
    title: "Orbit",
    subtitle: "Intelligent Job Application Tracker",
    description:
      "A full-stack automated job search assistant that transforms chaotic job applications into a data-driven pipeline. Features a 4-layer AI engine combining QuickFilter, NLP extraction, Regex classification, and LLM fallback for intelligent email parsing.",
    tech: ["FastAPI", "Next.js", "spaCy", "Groq LLM", "PostgreSQL", "TypeScript"],
    icon: Zap,
    color: "#3b82f6",
    github: "https://github.com/krishhsuri/Orbit",
    features: [
      "Smart Kanban board with drag-and-drop",
      "Gmail integration with auto-parsing",
      "Conversion funnel analytics",
      "AI-generated application insights",
    ],
  },
  {
    id: 2,
    title: "FinLagX",
    subtitle: "Advanced Lead-Lag Analysis for Markets",
    description:
      "A quantitative finance platform leveraging econometric modeling and deep learning to uncover temporal dependencies in global markets. Implements VAR modeling, Granger causality testing, and LSTM-based predictions with MLflow tracking.",
    tech: ["PyTorch", "TimescaleDB", "LSTM", "VAR", "Streamlit", "MLflow"],
    icon: TrendingUp,
    color: "#10b981",
    github: "https://github.com/krishhsuri/FinLagX",
    features: [
      "Granger causality analysis (p < 0.05)",
      "15+ global indices tracking",
      "52-67% directional accuracy",
      "Interactive network topology visualization",
    ],
  },
  {
    id: 3,
    title: "LitLens",
    subtitle: "AI Study Buddy for Overthinkers",
    description:
      "An AI-powered study companion that explains complex topics using analogies from your hobbies. Features intelligent overthinking detection, Wikipedia/ArXiv grounding for accuracy, and 5 levels of explanation depth from ELI5 to Expert.",
    tech: ["GPT Integration", "FastAPI", "Next.js", "RAG", "SQLite"],
    icon: Brain,
    color: "#f59e0b",
    github: "https://github.com/krishhsuri/LitLens",
    features: [
      "Personalized hobby-based analogies",
      "Overthinking detection alerts",
      "Wikipedia & ArXiv grounding",
      "Token usage and cost tracking",
    ],
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const cards = cardsRef.current;
    
    if (!section || !container || !cards) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      const viewportHeight = window.innerHeight;
      
      // Calculate scroll progress within the section
      const scrollProgress = Math.max(0, Math.min(1, 
        -sectionTop / (sectionHeight - viewportHeight)
      ));
      
      // Calculate horizontal scroll amount
      const totalScrollWidth = cards.scrollWidth - container.clientWidth;
      const translateX = scrollProgress * totalScrollWidth;
      
      cards.style.transform = `translateX(-${translateX}px)`;
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="projects" ref={sectionRef} className={styles.projects}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          Best <span className={styles.highlight}>Projects</span>
        </h2>
        <p className={styles.subtitle}>
          A collection of projects that showcase my expertise in AI/ML and full-stack development.
        </p>
      </div>

      <div ref={containerRef} className={styles.container}>
        <div ref={cardsRef} className={styles.cards}>
          {projects.map((project, index) => (
            <article key={project.id} className={styles.card}>
              <div 
                className={styles.cardGlow}
                style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}20 0%, transparent 50%)` }}
              />
              
              <div className={styles.cardHeader}>
                <div 
                  className={styles.iconWrapper}
                  style={{ background: `${project.color}15`, borderColor: `${project.color}30` }}
                >
                  <project.icon size={28} style={{ color: project.color }} />
                </div>
                <span className={styles.projectNumber}>0{index + 1}</span>
              </div>

              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardSubtitle}>{project.subtitle}</p>
              <p className={styles.cardDescription}>{project.description}</p>

              <div className={styles.features}>
                {project.features.map((feature, i) => (
                  <div key={i} className={styles.feature}>
                    <span className={styles.featureDot} style={{ background: project.color }} />
                    {feature}
                  </div>
                ))}
              </div>

              <div className={styles.techStack}>
                {project.tech.map((tech, i) => (
                  <span key={i} className={styles.techTag}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className={styles.cardLinks}>
                <a 
                  href={project.github} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.cardLink} 
                  data-cursor="Code"
                >
                  <Github size={18} />
                  <span>Source Code</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.scrollHint}>
        <span>Scroll to explore</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
