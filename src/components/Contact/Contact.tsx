"use client";

import { useEffect, useRef } from "react";
import { Mail, ArrowUpRight, MapPin } from "lucide-react";
import styles from "./Contact.module.css";

export default function Contact() {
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
    <section id="contact" ref={sectionRef} className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={`${styles.sectionLabel} ${styles.animate}`}>
            Get in Touch
          </span>
          
          <h2 className={`${styles.title} ${styles.animate}`}>
            Let&apos;s build something
            <br />
            <span className={styles.highlight}>amazing</span> together
          </h2>
          
          <p className={`${styles.description} ${styles.animate}`}>
            I&apos;m always interested in hearing about new projects, 
            opportunities, or just having a chat about AI and tech.
          </p>

          <div className={`${styles.details} ${styles.animate}`}>
            <div className={styles.detailItem}>
              <MapPin size={20} className={styles.detailIcon} />
              <span>India</span>
            </div>
          </div>

          <a 
            href="mailto:krish050805@gmail.com" 
            className={`${styles.emailLink} ${styles.animate}`}
            data-cursor="Send"
          >
            <Mail className={styles.emailIcon} />
            <span className={styles.emailText}>krish050805@gmail.com</span>
            <ArrowUpRight className={styles.emailArrow} />
          </a>

          <div className={`${styles.orDivider} ${styles.animate}`}>
            <span>or</span>
          </div>

          <div className={`${styles.socialCta} ${styles.animate}`}>
            <p>Connect with me on</p>
            <div className={styles.socialLinks}>
              <a 
                href="https://github.com/krishhsuri" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
                data-cursor="GitHub"
              >
                GitHub
                <ArrowUpRight size={16} />
              </a>
              <a 
                href="https://www.linkedin.com/in/krish-suri-290866175/" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
                data-cursor="LinkedIn"
              >
                LinkedIn
                <ArrowUpRight size={16} />
              </a>
              <a 
                href="https://leetcode.com/u/krishhsuri/" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
                data-cursor="LeetCode"
              >
                LeetCode
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Background elements */}
      <div className={styles.bgGlow} />
    </section>
  );
}
