
import React from "react";
import { motion } from "framer-motion";
import {
  slideContainer,
  titleStyle,
  subtitleStyle,
  cardContainer,
} from "../../styles/slideStyles";
import {
  animatedBrainCircleAnimation,
  animatedBrainDotAnimation,
  animatedLoopCircleAnimation,
  animatedLoopPathAnimation,
  animatedPuzzleRect1Animation,
  animatedPuzzleRect2Animation,
  animatedPuzzleRect3Animation,
  animatedPuzzleRect4Animation,
  slide2ContainerVariants,
  slide2HoverMotion,
  slide2ItemVariants,
  slide2CardBoxStyle,
  slide2CardTextStyle,
  slide2CardTitleStyle,
  slide2IconStyle,
} from "../../styles/slideSpecificStyles";

function AnimatedBrain() {
  return (
    <svg width="80" height="80" viewBox="0 0 72 72" fill="none">
      <motion.circle
        cx="36"
        cy="36"
        r="28"
        stroke="#3b82f6"
        strokeWidth="2"
        {...animatedBrainCircleAnimation}
      />
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.circle
          key={`b${i}`}
          r="4"
          fill="#3b82f6"
          {...animatedBrainDotAnimation(i)}
        />
      ))}
    </svg>
  );
}

function AnimatedPuzzle() {
  return (
    <svg width="80" height="80" viewBox="0 0 72 72" fill="none">
      <motion.rect
        x="10"
        y="10"
        width="24"
        height="24"
        rx="6"
        fill="#10b981"
        {...animatedPuzzleRect1Animation}
      />
      <motion.rect
        x="38"
        y="10"
        width="24"
        height="24"
        rx="6"
        fill="#10b981"
        {...animatedPuzzleRect2Animation}
      />
      <motion.rect
        x="10"
        y="38"
        width="24"
        height="24"
        rx="6"
        fill="#10b981"
        {...animatedPuzzleRect3Animation}
      />
      <motion.rect
        x="38"
        y="38"
        width="24"
        height="24"
        rx="6"
        fill="#10b981"
        {...animatedPuzzleRect4Animation}
      />
    </svg>
  );
}

function AnimatedLoop() {
  return (
    <svg width="80" height="80" viewBox="0 0 72 72" fill="none">
      <motion.path
        d="M36 12 A 24 24 0 1 1 35.99 12"
        stroke="#f59e0b"
        strokeWidth="4"
        strokeLinecap="round"
        fill="transparent"
        {...animatedLoopPathAnimation}
      />
      <motion.circle
        r="4"
        fill="#f59e0b"
        {...animatedLoopCircleAnimation}
      />
    </svg>
  );
}

const CardBox = ({
  title,
  text,
  icon,
  delay = 0,
}: {
  title: string;
  text: string;
  icon: React.ReactNode;
  delay?: number;
}) => (
  <motion.div
    variants={slide2ItemVariants}
    transition={{ delay }}
    style={slide2CardBoxStyle}
  >
    <motion.div {...slide2HoverMotion}>
      <div style={slide2IconStyle}>{icon}</div>
      <h3 style={slide2CardTitleStyle}>{title}</h3>
      <p style={slide2CardTextStyle}>{text}</p>
    </motion.div>
  </motion.div>
);

const Slide2 = () => {
  return (
    <motion.div
      style={slideContainer}
      variants={slide2ContainerVariants}
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.12, duration: 0.5 }}
    >
      <motion.h1
        style={titleStyle}
        variants={slide2ItemVariants}
        transition={{ duration: 0.4 }}
      >
        What is AI?
      </motion.h1>
      <motion.p
        style={subtitleStyle}
        variants={slide2ItemVariants}
        transition={{ duration: 0.4 }}
      >
        Machines simulating human-like intelligence to learn, reason, and adapt.
      </motion.p>
      <div style={cardContainer}>
        <CardBox
          title="Learning"
          text="AI systems improve their performance by learning from data patterns and experiences."
          icon={<AnimatedBrain />}
          delay={0.1}
        />
        <CardBox
          title="Reasoning"
          text="AI can process information, draw conclusions, and make informed decisions based on available data."
          icon={<AnimatedPuzzle />}
          delay={0.2}
        />
        <CardBox
          title="Self-correction"
          text="AI systems continuously refine their algorithms and outputs based on feedback and new information."
          icon={<AnimatedLoop />}
          delay={0.3}
        />
      </div>
    </motion.div>
  );
};

export default Slide2;
