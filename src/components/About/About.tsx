"use client";

import { useEffect, useRef } from "react";
import styles from "./About.module.css";



export default function About() {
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
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll(`.${styles.animate}`);
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.about}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.left}>
            <span className={`${styles.sectionLabel} ${styles.animate}`}>
              About Me
            </span>
            <h2 className={`${styles.title} ${styles.animate}`}>
              Crafting intelligent
              <br />
              <span className={styles.highlight}>solutions</span> with code
            </h2>
          </div>
          
          <div className={styles.right}>
            <p className={`${styles.description} ${styles.animate}`}>
              I&apos;m an AI/ML Engineer and Full Stack Developer passionate about 
              building systems that bridge the gap between cutting-edge AI research 
              and real-world applications.
            </p>
            <p className={`${styles.description} ${styles.animate}`}>
              From developing intelligent automation pipelines that process thousands 
              of emails daily, to building financial analysis platforms with deep learning, 
              I thrive on solving complex problems with elegant solutions.
            </p>
            <p className={`${styles.description} ${styles.animate}`}>
              My expertise spans the entire stack—from training ML models with PyTorch 
              to deploying production-ready APIs with FastAPI, and crafting beautiful 
              user interfaces with React and Next.js.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
