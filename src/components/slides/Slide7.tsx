import React from "react";
import { motion } from "framer-motion";
import {
  slide7BrainAnimation,
  slide7CardAnimation,
  slide7CardHover,
  slide7GlossySweepAnimation,
  slide7GlowAnimation,
  slide7TitleAnimation,
  slide7BrainAiSectionStyle,
  slide7BrainContentStyle,
  slide7BrainDividerStyle,
  slide7BrainHumanSectionStyle,
  slide7BrainStyle,
  slide7CardIconStyle,
  slide7CardStyle,
  slide7ContainerStyle,
  slide7GlossySweepStyle,
  slide7GlowStyle,
  slide7GridStyle,
  slide7LeftCardTextStyle,
  slide7LeftColumnStyle,
  slide7RightCardTextStyle,
  slide7RightColumnStyle,
  slide7TitleStyle,
} from "../../styles/slideSpecificStyles";

// ---------- Types ----------
type Side = "left" | "right";

type BoxSpec = {
  side: Side;
  icon: string;
  text: string;
  color: string; // bg color for the card
  delay: number;
};

export default function Slide7_Boxes_NoConnectors() {
  const left: BoxSpec[] = [
    { side: "left", icon: "💡", text: "Framing", delay: 0.2, color: "#e74c3c" },
    {
      side: "left",
      icon: "📊",
      text: "Assessment",
      delay: 0.35,
      color: "#e74c3c",
    },
    {
      side: "left",
      icon: "🗂️",
      text: "Curation",
      delay: 0.5,
      color: "#e74c3c",
    },
    {
      side: "left",
      icon: "🔎",
      text: "Synthesis & Sensemaking",
      delay: 0.65,
      color: "#e74c3c",
    },
    {
      side: "left",
      icon: "🌐",
      text: "Networks",
      delay: 0.8,
      color: "#e74c3c",
    },
    {
      side: "left",
      icon: "🤝",
      text: "Engagement",
      delay: 0.95,
      color: "#e74c3c",
    },
  ];
  const right: BoxSpec[] = [
    {
      side: "right",
      icon: "🛠️",
      text: "Generation",
      delay: 0.2,
      color: "#2c3e94",
    },
    {
      side: "right",
      icon: "✨",
      text: "Inspiration",
      delay: 0.35,
      color: "#2c3e94",
    },
    {
      side: "right",
      icon: "🧩",
      text: "Diagnostics",
      delay: 0.5,
      color: "#2c3e94",
    },
    {
      side: "right",
      icon: "📈",
      text: "Analysis",
      delay: 0.65,
      color: "#2c3e94",
    },
    {
      side: "right",
      icon: "🔄",
      text: "Adaptation",
      delay: 0.8,
      color: "#2c3e94",
    },
    {
      side: "right",
      icon: "ℹ️",
      text: "Information",
      delay: 0.95,
      color: "#2c3e94",
    },
  ];

  const renderCard = (b: BoxSpec, idx: number) => (
    <motion.div
      key={`${b.side}-${idx}`}
      {...slide7CardAnimation(b.side, b.delay)}
      whileHover={slide7CardHover(b.side, b.color)}
      style={slide7CardStyle(b.color)}
    >
      {b.side === "left" ? (
        <>
          <span style={slide7CardIconStyle}>{b.icon}</span>
          <span style={slide7LeftCardTextStyle}>{b.text}</span>
        </>
      ) : (
        <>
          <span style={slide7RightCardTextStyle}>{b.text}</span>
          <span style={slide7CardIconStyle}>{b.icon}</span>
        </>
      )}

      {/* glossy sweep */}
      <motion.div
        aria-hidden
        style={slide7GlossySweepStyle}
        {...slide7GlossySweepAnimation(idx)}
      />
    </motion.div>
  );

  return (
    <motion.div className="slide-container" style={slide7ContainerStyle}>
      <motion.h2 {...slide7TitleAnimation} style={slide7TitleStyle}>
        Human + AI Collaboration
      </motion.h2>

      {/* Equal spacing grid: [Left | Brain | Right] */}
      <div style={slide7GridStyle}>
        {/* Left column */}
        <div style={slide7LeftColumnStyle}>
          {left.map((b, idx) => renderCard(b, idx))}
        </div>

        {/* Center brain (animated) */}
        <motion.div {...slide7BrainAnimation} style={slide7BrainStyle}>
          {/* soft rotating glow */}
          <motion.div
            aria-hidden
            style={slide7GlowStyle}
            {...slide7GlowAnimation}
          />
          <div style={slide7BrainContentStyle}>
            <div style={slide7BrainHumanSectionStyle}>HUMAN</div>
            <div style={slide7BrainDividerStyle} />
            <div style={slide7BrainAiSectionStyle}>AI</div>
          </div>
        </motion.div>

        {/* Right column */}
        <div style={slide7RightColumnStyle}>
          {right.map((b, idx) => renderCard(b, idx))}
        </div>
      </div>
    </motion.div>
  );
}
