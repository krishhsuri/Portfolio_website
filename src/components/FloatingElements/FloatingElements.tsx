"use client";

import { useEffect, useRef } from "react";
import styles from "./FloatingElements.module.css";

export default function FloatingElements() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const elements = container.querySelectorAll(`.${styles.element}`);
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      elements.forEach((el, index) => {
        const depth = (index + 1) * 0.02;
        const moveX = (clientX - centerX) * depth;
        const moveY = (clientY - centerY) * depth;
        (el as HTMLElement).style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className={styles.floatingElements}>
      {/* Geometric shapes */}
      <div className={`${styles.element} ${styles.circle1}`} />
      <div className={`${styles.element} ${styles.circle2}`} />
      <div className={`${styles.element} ${styles.ring1}`} />
      <div className={`${styles.element} ${styles.ring2}`} />
      <div className={`${styles.element} ${styles.square1}`} />
      <div className={`${styles.element} ${styles.line1}`} />
      <div className={`${styles.element} ${styles.line2}`} />
      <div className={`${styles.element} ${styles.dot1}`} />
      <div className={`${styles.element} ${styles.dot2}`} />
      <div className={`${styles.element} ${styles.dot3}`} />
      
      {/* Gradient orbs */}
      <div className={`${styles.element} ${styles.orb1}`} />
      <div className={`${styles.element} ${styles.orb2}`} />
    </div>
  );
}
