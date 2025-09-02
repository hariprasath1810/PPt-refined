import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeInUp } from "../../styles/slideStyles";
import {
  slide11ContainerStyle,
  slide11TitleStyle,
  slide11PositioningStageStyle,
  slide11BarStyle,
  slide11HumanSectionStyle,
  slide11AssistSectionStyle,
  slide11AugmentSectionStyle,
  slide11TransformSectionStyle,
  slide11CardStyle,
  slide11CardTitleStyle,
  slide11CardDescriptionStyle,
  slide11ListStyle,
  slide11ListItemStyle,
  getElementStyle,
} from "../../styles/slideSpecificStyles";

// --- Data for All Chart Elements ---
const chartElements = [
  { id: 0, type: "title", text: "Levels Of AI Autonomy" },
  { id: 1, type: "bar" },
  { id: 2, type: "connector", to: "tool" },
  { id: 3, type: "card", subType: "definition", title: "AI as a Tool" },
  { id: 4, type: "connector", to: "consultant" },
  { id: 5, type: "card", subType: "definition", title: "AI as a Consultant" },
  { id: 6, type: "card", subType: "list", for: "AI as a Consultant" },
  { id: 7, type: "connector", to: "collaborator" },
  { id: 8, type: "card", subType: "definition", title: "AI as a Collaborator" },
  { id: 9, type: "card", subType: "list", for: "AI as a Collaborator" },
  { id: 10, type: "connector", to: "expert" },
  { id: 11, type: "card", subType: "definition", title: "AI as an Expert" },
  { id: 12, type: "connector", to: "autonomous" },
  { id: 13, type: "card", subType: "definition", title: "Autonomous AI" },
  { id: 14, type: "card", subType: "list", for: "Autonomous AI" },
];

const elementData = {
  "AI as a Tool": {
    description: "Human Controls Task & uses AI to automate simple sub-tasks.",
  },
  "AI as a Consultant": {
    description:
      "Human Controls Task with substantial help from AI, but only when envoked by human.",
    items: [
      "Financial Services Ops",
      "Underwriting assist",
      "Claims assist",
      "Clinical study reports",
    ],
  },
  "AI as a Collaborator": {
    description:
      "Human & AI play equal & complementary roles in the co-ordination of goals & execution of tasks.",
    items: [
      "Sales, Onboarding",
      "Content Generation for Marketing",
      "Fraud Detection",
      "Autonomous IT Ops",
    ],
  },
  "AI as an Expert": {
    description:
      "AI controls task & uses human for feedback, input, and to execute simple sub-tasks.",
  },
  "Autonomous AI": {
    description: "AI does everything.",
    items: [
      "GenAI powered Marketing Ops",
      "Autonomous claims processing",
      "Reimagined Drug discovery",
    ],
  },
};

// --- The Main Slide Component ---
const AIAutonomySlide = () => {
  const [visibleIndex, setVisibleIndex] = useState(-1);
  const slideRef = useRef(null);
  const isInView = useInView(slideRef, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView || visibleIndex >= chartElements.length - 1) return;
    const timer = setTimeout(
      () => {
        setVisibleIndex((prev) => prev + 1);
      },
      visibleIndex === -1 ? 500 : 3000
    );
    return () => clearTimeout(timer);
  }, [visibleIndex, isInView]);

  return (
    <div ref={slideRef} style={slide11ContainerStyle}>
      <motion.h1
        initial="hidden"
        animate={visibleIndex >= 0 ? "visible" : "hidden"}
        variants={fadeInUp}
        style={slide11TitleStyle}
      >
        Levels Of AI Autonomy
      </motion.h1>

      {/* Positioning Stage */}
      <div style={slide11PositioningStageStyle}>
        {/* The Bar - with NEW proportions as you suggested */}
        <motion.div
          initial="hidden"
          animate={visibleIndex >= 1 ? "visible" : "hidden"}
          variants={fadeInUp}
          style={slide11BarStyle}
        >
          <div style={slide11HumanSectionStyle}>Human</div>
          <div style={slide11AssistSectionStyle}>
            <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>80%</div>
            <div>Assist</div>
          </div>
          <div style={slide11AugmentSectionStyle}>
            <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>19%</div>
            <div>Augment</div>
          </div>
          <div style={slide11TransformSectionStyle}>
            <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>1%</div>
            <div>Transform</div>
          </div>
        </motion.div>

        {/* Render Cards and Connectors */}
        {chartElements
          .filter((el) => el.type !== "title" && el.type !== "bar")
          .map((element) => {
            const isVisible = element.id <= visibleIndex;
            const style = getElementStyle(element);

            return (
              <motion.div
                key={element.id}
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                variants={fadeInUp}
                style={style}
              >
                {element.type === "card" && (
                  <div style={slide11CardStyle(element.subType)}>
                    {element.subType === "definition" ? (
                      <>
                        <h3 style={slide11CardTitleStyle}>{element.title}</h3>
                        <p style={slide11CardDescriptionStyle}>
                          {elementData[element.title].description}
                        </p>
                      </>
                    ) : (
                      <ul style={slide11ListStyle}>
                        {elementData[element.for].items.map((item, i) => (
                          <li key={i} style={slide11ListItemStyle}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
      </div>
    </div>
  );
};

export default AIAutonomySlide;