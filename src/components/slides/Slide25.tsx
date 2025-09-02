import * as React from "react";
import { motion } from "framer-motion";
import {
  slide25ContainerStyle,
  slide25AmbientOrb1Style,
  slide25AmbientOrb2Style,
  slide25TitleStyle,
  slide25SubtitleStyle,
  slide25GridStyle,
  slide25CardStyle,
  slide25CardIconContainerStyle,
  slide25CardTitleStyle,
  slide25CardBlurbStyle,
  slide25BottomHintStyle,
} from "../../styles/slideSpecificStyles";
import {
  slide25ContainerStyle,
  slide25AmbientOrb1Style,
  slide25AmbientOrb2Style,
  slide25TitleStyle,
  slide25SubtitleStyle,
  slide25GridStyle,
  slide25CardStyle,
  slide25CardIconContainerStyle,
  slide25CardTitleStyle,
  slide25CardBlurbStyle,
  slide25BottomHintStyle,
  slide25ContainerVariants,
  slide25ItemVariants,
  slide25AmbientOrb1Animation,
  slide25AmbientOrb2Animation,
  slide25TitleAnimation,
  slide25SubtitleAnimation,
  slide25GridAnimation,
  slide25CardHover,
  slide25CardIconAnimation,
  slide25BottomHintAnimation,
} from "../../styles/slideSpecificStyles";

type UseCasePattern = {
  emoji: string;
  name: string;
  blurb: string;
  delay: number;
};

const patterns: UseCasePattern[] = [
  {
    emoji: "🧠",
    name: "Reflection & Self-Correction",
    blurb:
      "Agents review their actions, identify errors, and refine their approach to improve performance.",
    delay: 0.15,
  },
  {
    emoji: "🔧",
    name: "Tool Augmentation",
    blurb:
      "Agents use external tools like APIs or code interpreters to perform complex, real-world actions.",
    delay: 0.25,
  },
  {
    emoji: "🔀",
    name: "Task Decomposition",
    blurb:
      "A primary agent breaks down a complex goal into smaller sub-tasks for specialized agents to execute.",
    delay: 0.35,
  },
  {
    emoji: "🤝",
    name: "Human-in-the-Loop",
    blurb:
      "Agents collaborate with humans, requesting feedback, clarification, or approval for critical decisions.",
    delay: 0.45,
  },
  {
    emoji: "📚",
    name: "Memory & Learning",
    blurb:
      "Utilizes short and long-term memory to learn from past interactions and build context for future tasks.",
    delay: 0.55,
  },
  {
    emoji: "👥",
    name: "Multi-Agent Collaboration",
    blurb:
      "Specialized agents with different roles (e.g., planner, critic) work together to achieve a common goal.",
    delay: 0.65,
  },
  {
    emoji: "🌐",
    name: "Environment Interaction",
    blurb:
      "Agents perceive and act within digital environments, such as browsing websites or managing systems.",
    delay: 0.75,
  },
  {
    emoji: "🤖",
    name: "Autonomous Systems",
    blurb:
      "Complex, multi-agent systems that collaborate to manage entire workflows or research projects.",
    delay: 0.85,
  },
];

const AgenticPatternsSlide: React.FC = () => {
  return (
    <div style={slide25ContainerStyle}>
      <motion.div
        {...slide25AmbientOrb1Animation}
        style={slide25AmbientOrb1Style}
      />
      <motion.div
        {...slide25AmbientOrb2Animation}
        style={slide25AmbientOrb2Style}
      />

      <motion.h2 {...slide25TitleAnimation} style={slide25TitleStyle}>
        Agentic AI Use Case Patterns
      </motion.h2>

      <motion.p {...slide25SubtitleAnimation} style={slide25SubtitleStyle}>
        Core design patterns for building capable and reliable autonomous AI
        agents.
      </motion.p>

      <motion.div {...slide25GridAnimation} style={slide25GridStyle}>
        {patterns.map(({ emoji, name, blurb, delay }) => (
          <motion.div
            key={name}
            variants={slide25ItemVariants}
            transition={{ delay }}
            whileHover={slide25CardHover}
            style={slide25CardStyle}
          >
            <motion.div
              {...slide25CardIconAnimation}
              style={slide25CardIconContainerStyle}
            >
              {emoji}
            </motion.div>

            <div style={slide25CardTitleStyle}>{name}</div>

            <div style={slide25CardBlurbStyle}>{blurb}</div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        {...slide25BottomHintAnimation}
        style={slide25BottomHintStyle}
      >
        Tip: Combine patterns like Tool Augmentation and Human-in-the-Loop for
        robust solutions.
      </motion.div>
    </div>
  );
};

export default AgenticPatternsSlide;