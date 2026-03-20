import React from 'react';
import { motion } from 'framer-motion';

// Rainbow colors matching the logo gradient: A-K-S-H-A-R-A (space) H-I-G-H (space) S-C-H-O-O-L
const RAINBOW_COLORS = [
  '#EF2A24', // A - red
  '#F26522', // K - orange
  '#F7941D', // S - amber-orange
  '#8DC63F', // H - yellow-green
  '#39B54A', // A - green
  '#662D91', // R - purple
  '#C2185B', // A - dark pink
  null,       //   - space
  '#E91E8C', // H - magenta-pink
  '#C2185B', // I - pink
  '#9C27B0', // G - violet
  '#673AB7', // H - deep purple
  null,       //   - space
  '#F06292', // S - light pink
  '#7B1FA2', // C - purple
  '#1976D2', // H - blue
  '#0288D1', // O - light blue
  '#00838F', // O - teal
  '#00897B', // L - teal-green
];

const DancingText = ({ text, className = "", delay = 0, rainbow = false }) => {
  const letters = text.split("");

  // Container variants to stagger the children (letters)
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { 
        staggerChildren: 0.05, 
        delayChildren: delay + (0.04 * i) 
      },
    }),
  };

  // Individual letter variants for the "flying" effect
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      x: -15,
      filter: "blur(4px)",
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={`${className} inline-flex overflow-hidden pb-1`}
    >
      {letters.map((letter, index) => {
        const color = rainbow && RAINBOW_COLORS[index] ? RAINBOW_COLORS[index] : undefined;
        return (
          <motion.span
            key={index}
            variants={child}
            style={{ 
              display: letter === " " ? "inline" : "inline-block",
              whiteSpace: "pre",
              ...(color ? { color } : {}),
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        );
      })}
    </motion.span>
  );
};

export default DancingText;

