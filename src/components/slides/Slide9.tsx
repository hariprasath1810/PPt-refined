import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  slide9BottomTextAnimation,
  slide9CardVariants,
  slide9HaloAnimation,
  slide9HaloVariants,
  slide9ModalFooterAnimation,
  slide9ModalOverlayAnimation,
  slide9ModalVariants,
  slide9ShimmerAnimation,
  slide9BottomTextStyle,
  slide9CardBlurbStyle,
  slide9CardStyle,
  slide9CardTitleStyle,
  slide9ContainerStyle,
  slide9GridStyle,
  slide9HaloStyle,
  slide9IconContainerStyle,
  slide9ModalBlurbStyle,
  slide9ModalCloseButtonStyle,
  slide9ModalContentStyle,
  slide9ModalFooterStyle,
  slide9ModalHeaderStyle,
  slide9ModalIconContainerStyle,
  slide9ModalListItemStyle,
  slide9ModalListStyle,
  slide9ModalOverlayStyle,
  slide9ModalSheetStyle,
  slide9ModalTitleStyle,
  slide9ShimmerStyle,
} from "../../styles/slideSpecificStyles";

// ---------- Data ----------
const CARDS = [
  {
    key: "see",
    icon: "👁️",
    title: "AI can SEE",
    accent: "#0ea5e9", // sky-500
    bgGrad: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)",
    blurb: "Like gaining thousands of expert eyes",
    details: [
      "Visual QA over charts, dashboards, and documents",
      "Detect anomalies in frames, framesets, or live feeds",
      "OCR + layout-aware understanding of PDFs and reports",
    ],
  },
  {
    key: "touch",
    icon: "✋",
    title: "AI can TOUCH",
    accent: "#10b981", // emerald-500
    bgGrad: "linear-gradient(135deg, #ffffff 0%, #ecfdf5 100%)",
    blurb: "Creating digital experiences with physical impact",
    details: [
      "Trigger RPA/APIs to act on insights",
      "Drive robots, IoT and workflows with guardrails",
      "Human-in-the-loop approvals for high‑risk actions",
    ],
  },
  {
    key: "speak",
    icon: "🗣️",
    title: "AI can SPEAK",
    accent: "#f97316", // orange-500
    bgGrad: "linear-gradient(135deg, #ffffff 0%, #fff7ed 100%)",
    blurb: "Not just responding, but understanding context",
    details: [
      "Realtime multilingual voice + emotion cues",
      "Memory to stay on topic across turns",
      "Grounded answers with source citations",
    ],
  },
  {
    key: "analyse",
    icon: "🔍",
    title: "AI can ANALYSE",
    accent: "#8b5cf6", // violet-500
    bgGrad: "linear-gradient(135deg, #ffffff 0%, #f5f3ff 100%)",
    blurb: "Finding patterns that humans can't see",
    details: [
      "Automatic pattern mining over large datasets",
      "Explainable KPIs with drill‑downs and what‑ifs",
      "Forecasts with confidence and scenario tests",
    ],
  },
] as const;

type CardKey = (typeof CARDS)[number]["key"];

export default function Slide9Interactive() {
  const [openKey, setOpenKey] = React.useState<CardKey | null>(null);

  React.useEffect(() => {
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenKey(null);
    }
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  return (
    <motion.div className="slide-container" style={slide9ContainerStyle}>
      {/* Top Section with Four Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={slide9GridStyle}
      >
        {CARDS.map((c, i) => (
          <motion.button
            key={c.key}
            variants={slide9CardVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            whileTap={{ scale: 0.98 }}
            onClick={() => setOpenKey(c.key)}
            style={slide9CardStyle(c.bgGrad)}
          >
            {/* soft animated halo */}
            <motion.div
              variants={slide9HaloVariants}
              initial="initial"
              animate="animate"
              style={slide9HaloStyle(c.accent)}
              {...slide9HaloAnimation(i)}
            />

            <div style={slide9IconContainerStyle(c.accent)}>{c.icon}</div>

            <h3 style={slide9CardTitleStyle}>{c.title}</h3>
            <p style={slide9CardBlurbStyle}>{c.blurb}</p>

            {/* shimmering diagonal stripe */}
            <motion.div
              aria-hidden
              style={slide9ShimmerStyle}
              {...slide9ShimmerAnimation(i)}
            />
          </motion.button>
        ))}
      </motion.div>

      {/* Bottom Text */}
      <motion.div {...slide9BottomTextAnimation} style={slide9BottomTextStyle}>
        AI Can Learn & Reason
      </motion.div>

      {/* Modal for details */}
      <AnimatePresence>
        {openKey && (
          <motion.div
            key="overlay"
            {...slide9ModalOverlayAnimation}
            style={slide9ModalOverlayStyle}
            onClick={() => setOpenKey(null)}
          >
            <motion.div
              key="sheet"
              variants={slide9ModalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              style={slide9ModalSheetStyle}
            >
              {(() => {
                const c = CARDS.find((x) => x.key === openKey)!;
                return (
                  <div>
                    <div style={slide9ModalHeaderStyle(c.bgGrad, c.accent)}>
                      <div style={slide9ModalIconContainerStyle(c.accent)}>
                        {c.icon}
                      </div>
                      <div>
                        <div style={slide9ModalTitleStyle}>{c.title}</div>
                        <div style={slide9ModalBlurbStyle}>{c.blurb}</div>
                      </div>
                      <button
                        onClick={() => setOpenKey(null)}
                        style={slide9ModalCloseButtonStyle}
                      >
                        ✕
                      </button>
                    </div>

                    <div style={slide9ModalContentStyle}>
                      <ul style={slide9ModalListStyle}>
                        {c.details.map((d, i) => (
                          <li key={i} style={slide9ModalListItemStyle}>
                            {d}
                          </li>
                        ))}
                      </ul>

                      {/* subtle illustrative footer */}
                      <motion.div
                        {...slide9ModalFooterAnimation}
                        style={slide9ModalFooterStyle(c.accent)}
                      >
                        Tip: combine <strong>{c.title}</strong> with Retrieval
                        to ground responses in your data.
                      </motion.div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
