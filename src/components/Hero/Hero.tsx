"use client";

import { useEffect, useRef, Suspense } from "react";
import { ArrowDown, Download } from "lucide-react";
import dynamic from "next/dynamic";
import styles from "./Hero.module.css";

// Dynamically import 3D scene to avoid SSR issues
const Scene3D = dynamic(() => import("@/components/Scene3D/Scene3D"), {
  ssr: false,
  loading: () => <div className={styles.scene3DLoader} />,
});

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // Animate letters on mount
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    
    if (title) {
      const letters = title.querySelectorAll("span");
      letters.forEach((letter, index) => {
        (letter as HTMLElement).style.animationDelay = `${0.5 + index * 0.05}s`;
      });
    }

    if (subtitle) {
      subtitle.style.animationDelay = "1.2s";
    }
  }, []);

  const splitText = (text: string) => {
    return text.split("").map((char, index) => (
      <span key={index} className={styles.letter}>
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section id="home" className={styles.hero}>
      {/* Background Elements */}
      <div className={styles.backgroundOrb} />
      <div className={styles.backgroundOrb2} />
      <div className={styles.gridOverlay} />
      
      {/* 3D Scene */}
      <Suspense fallback={<div className={styles.scene3DLoader} />}>
        <Scene3D />
      </Suspense>
      
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.tagline}>
            <span className={styles.taglineText}>AI/ML Engineer & Full Stack Developer</span>
          </div>
          
          <h1 ref={titleRef} className={styles.title}>
            {splitText("KRISH")}
            <br />
            {splitText("SURI")}
            <span className={styles.dot}>.</span>
          </h1>
          
          <p ref={subtitleRef} className={styles.subtitle}>
            Building intelligent systems that make a difference.
            <br />
            <span className={styles.subtitleAccent}>
              From AI pipelines to full-stack applications.
            </span>
          </p>
          
          <div className={styles.cta}>
            <a href="#projects" className={styles.primaryBtn} data-cursor="View">
              View Projects
            </a>
            <a 
              href="/resume.pdf" 
              download="Krish_Suri_Resume.pdf"
              className={styles.secondaryBtn} 
              data-cursor="Download"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>
        </div>
        
        <div className={styles.scrollIndicator}>
          <span>Scroll</span>
          <ArrowDown className={styles.scrollArrow} size={20} />
        </div>
      </div>
    </section>
  );
}
