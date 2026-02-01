"use client";

import { useEffect, useRef } from "react";
import styles from "./Skills.module.css";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    skills: ["PyTorch", "spaCy NLP", "LangChain", "LLM Integration", "RAG Agents"],
    color: "#3b82f6",
  },
  {
    title: "Backend & APIs",
    skills: ["FastAPI", "REST APIs", "OAuth 2.0", "JWT Auth", "ETL Pipelines"],
    color: "#10b981",
  },
  {
    title: "Frontend",
    skills: ["Next.js", "React", "TypeScript", "CSS Modules"],
    color: "#f59e0b",
  },
  {
    title: "Data Systems",
    skills: ["PostgreSQL", "MongoDB", "TimescaleDB", "Redis"],
    color: "#8b5cf6",
  },
  {
    title: "DevOps & Tools",
    skills: ["Docker", "Kubernetes", "GitLab CI/CD", "Linux", "Git", "n8n"],
    color: "#ef4444",
  },
  {
    title: "Languages",
    skills: ["Python", "C++", "SQL", "JavaScript", "TypeScript"],
    color: "#06b6d4",
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(`.${styles.animate}`);
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={`${styles.sectionLabel} ${styles.animate}`}>
            Expertise
          </span>
          <h2 className={`${styles.title} ${styles.animate}`}>
            Technical <span className={styles.highlight}>Skills</span>
          </h2>
          <p className={`${styles.subtitle} ${styles.animate}`}>
            A comprehensive toolkit for building intelligent, scalable systems.
          </p>
        </div>

        <div className={styles.grid}>
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex} 
              className={`${styles.category} ${styles.animate}`}
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <div 
                className={styles.categoryHeader}
                style={{ borderColor: `${category.color}40` }}
              >
                <div 
                  className={styles.categoryDot}
                  style={{ background: category.color }}
                />
                <h3 className={styles.categoryTitle}>{category.title}</h3>
              </div>
              
              <div className={styles.skillsList}>
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex} 
                    className={styles.skill}
                    style={{ 
                      borderColor: `${category.color}30`,
                      animationDelay: `${(categoryIndex * 0.1) + (skillIndex * 0.05)}s`
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className={styles.bgDecoration}>
        <div className={styles.bgCircle} />
      </div>
    </section>
  );
}
