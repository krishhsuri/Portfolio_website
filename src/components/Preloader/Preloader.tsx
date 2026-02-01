"use client";

import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  if (!isLoading) return null;

  return (
    <div className={`${styles.preloader} ${progress >= 100 ? styles.loaded : ""}`}>
      <div className={styles.content}>
        <div className={styles.logo}>
          <span className={styles.logoText}>KS</span>
          <span className={styles.logoDot}>.</span>
        </div>
        
        <div className={styles.progressWrapper}>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill} 
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <span className={styles.progressNumber}>
            {Math.min(Math.round(progress), 100)}%
          </span>
        </div>

        <div className={styles.loadingText}>
          <span>Loading experience</span>
          <span className={styles.dots}>
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </div>
      </div>

      <div className={styles.overlay} />
    </div>
  );
}
