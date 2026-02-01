"use client";

import styles from "./Marquee.module.css";

interface MarqueeProps {
  items?: string[];
  speed?: number;
  separator?: string;
}

const defaultItems = [
  "AI/ML Engineer",
  "Full Stack Developer",
  "Python Expert",
  "React Specialist",
  "Problem Solver",
  "System Designer",
];

export default function Marquee({ 
  items = defaultItems, 
  separator = "✦" 
}: MarqueeProps) {
  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        {duplicatedItems.map((item, index) => (
          <span key={index} className={styles.item}>
            <span className={styles.text}>{item}</span>
            <span className={styles.separator}>{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
