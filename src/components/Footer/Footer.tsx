"use client";

import { Github, Linkedin, Code2, ArrowUp } from "lucide-react";
import styles from "./Footer.module.css";

const socialLinks = [
  { href: "https://github.com/krishhsuri", icon: Github, label: "GitHub" },
  { href: "https://www.linkedin.com/in/krish-suri-290866175/", icon: Linkedin, label: "LinkedIn" },
  { href: "https://leetcode.com/u/krishhsuri/", icon: Code2, label: "LeetCode" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#home" className={styles.logo}>
              KS<span className={styles.logoDot}>.</span>
            </a>
            <p className={styles.tagline}>
              Building intelligent systems that make a difference.
            </p>
          </div>

          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <h4 className={styles.linkGroupTitle}>Navigation</h4>
              <a href="#home" className={styles.link}>Home</a>
              <a href="#about" className={styles.link}>About</a>
              <a href="#projects" className={styles.link}>Projects</a>
              <a href="#skills" className={styles.link}>Skills</a>
              <a href="#contact" className={styles.link}>Contact</a>
            </div>

            <div className={styles.linkGroup}>
              <h4 className={styles.linkGroupTitle}>Connect</h4>
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} Krish Suri. Crafted with passion.
          </p>

          <div className={styles.socialIcons}>
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label={link.label}
              >
                <link.icon size={18} />
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className={styles.scrollTop}
            aria-label="Scroll to top"
            data-cursor="Top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
