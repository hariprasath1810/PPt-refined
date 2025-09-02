import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  slide13ContainerAnimation,
  slide13TitleAnimation,
  slide13SpotlightCardAnimation,
  slide13ProgressBarAnimation,
  slide13MapAnimation,
  slide13GlowAnimation,
  slide13ConnectorAnimation,
  slide13Ripple1Animation,
  slide13Ripple2Animation,
  slide13IconContainerAnimation,
  slide13EmojiAnimation,
  slide13BadgeAnimation,
  slide13NarratorAnimation,
  slide13ContainerStyle,
  slide13TitleStyle,
  slide13SpotlightCardStyle,
  slide13SpotlightCardIconStyle,
  slide13SpotlightCardTextStyle,
  slide13SpotlightCardLocationStyle,
  slide13ProgressContainerStyle,
  slide13ProgressBarStyle,
  slide13ProgressLabelStyle,
  slide13MapContainerStyle,
  slide13MapInnerContainerStyle,
  slide13MapImageStyle,
  slide13SvgOverlayStyle,
  slide13NodeContainerStyle,
  slide13Ripple1Style,
  slide13Ripple2Style,
  slide13IconContainerStyle,
  slide13BadgeStyle,
  slide13NarratorContainerStyle,
  slide13NarratorCardStyle,
  slide13NarratorIconStyle,
  slide13NarratorContentStyle,
  slide13NarratorTitleStyle,
  slide13NarratorBlurbStyle,
  slide13NextButtonStyle,
  connectorPath,
  lonLatToPercents,
  pctClamp,
  pickAnchor,
  toSvgCoords,
} from "../../styles/slideSpecificStyles";

// Easing (TS-safe cubic beziers)
const EASE_OUT: number[] = [0.16, 1, 0.3, 1];
const EASE_SOFT: number[] = [0.2, 0.65, 0.3, 0.9];

type Anchor = "left" | "right" | "top" | "bottom";

type NodeGeo = {
  city: string;
  country: string;
  lat: number; // -90..90
  lon: number; // -180..180
  emoji: string;
  title: string;
  blurb: string;
  anchor?: Anchor; // optional override
};

type NodePlaced = NodeGeo & {
  leftPct: number; // 0..100
  topPct: number; // 0..100
};

// -------- Real cities & actions --------
const GEO_NODES: NodeGeo[] = [
  {
    city: "Los Angeles",
    country: "USA",
    lat: 34.0522,
    lon: -118.2437,
    emoji: "📝",
    title: "Content Creation",
    blurb:
      "From briefs to finished drafts—models transform sparse prompts into on-brand, multi-format content in minutes.",
  },
  {
    city: "Boston",
    country: "USA",
    lat: 42.3601,
    lon: -71.0589,
    emoji: "💊",
    title: "Drug Discovery",
    blurb:
      "Generative chemistry proposes novel candidates; lab results feed back to guide the next round—faster, smarter pipelines.",
  },
  {
    city: "Bengaluru",
    country: "India",
    lat: 12.9716,
    lon: 77.5946,
    emoji: "💻",
    title: "Software Development",
    blurb:
      "Natural language to code, code to tests, tests to fixes—developers steer, AI accelerates across the stack.",
  },
  {
    city: "Helsinki",
    country: "Finland",
    lat: 60.1699,
    lon: 24.9384,
    emoji: "🎓",
    title: "Personalized Education",
    blurb:
      "Adaptive tutors tailor practice in real time, explaining concepts in each learner’s language and pace.",
  },
  {
    city: "Manila",
    country: "Philippines",
    lat: 14.5995,
    lon: 120.9842,
    emoji: "🛟",
    title: "Customer Support",
    blurb:
      "24/7 assistants triage, resolve, and summarize cases; agents get suggested replies and next steps.",
  },
  {
    city: "Shenzhen",
    country: "China",
    lat: 22.5431,
    lon: 114.0579,
    emoji: "🚚",
    title: "Supply Chain",
    blurb:
      "Generative scenario planning anticipates demand shifts and suggests resilient fulfillment strategies.",
  },
  {
    city: "London",
    country: "UK",
    lat: 51.5074,
    lon: -0.1278,
    emoji: "🛡️",
    title: "Fraud Detection",
    blurb:
      "Generative profiles model normal vs. abnormal behavior; anomalies trigger explainable alerts.",
  },
  {
    city: "San Francisco",
    country: "USA",
    lat: 37.7749,
    lon: -122.4194,
    emoji: "🎨",
    title: "Design & Prototyping",
    blurb:
      "From sketches to renderings—AI proposes variants, styles, and quick iterations grounded in constraints.",
  },
  {
    city: "New York",
    country: "USA",
    lat: 40.7128,
    lon: -74.006,
    emoji: "📣",
    title: "Marketing Optimization",
    blurb:
      "Campaign copy, imagery, and audiences co-optimized; lift simulated before spend.",
  },
  {
    city: "Zurich",
    country: "Switzerland",
    lat: 47.3769,
    lon: 8.5417,
    emoji: "📊",
    title: "Financial Analysis",
    blurb:
      "Narratives from numbers—models explain variance, surface risks, and draft board-ready insights.",
  },
  {
    city: "Berlin",
    country: "Germany",
    lat: 52.52,
    lon: 13.405,
    emoji: "🔎",
    title: "Knowledge Mining",
    blurb:
      "Search → answers; docs → insights. Retrieval + synthesis turns silos into a living knowledge graph.",
  },
  {
    city: "Tokyo",
    country: "Japan",
    lat: 35.6762,
    lon: 139.6503,
    emoji: "🤖",
    title: "Robotics & Automation",
    blurb:
      "Language-to-action plans let robots adapt on the fly; perception + policy improve with feedback.",
  },
];

const Badge: React.FC<{ title: string; anchor: Anchor }> = ({
  title,
  anchor,
}) => {
  const pos: React.CSSProperties =
    anchor === "left"
      ? { right: "115%", top: "50%", transform: "translateY(-50%)" }
      : anchor === "right"
      ? { left: "115%", top: "50%", transform: "translateY(-50%)" }
      : anchor === "bottom"
      ? { top: "120%", left: "50%", transform: "translateX(-50%)" }
      : { bottom: "120%", left: "50%", transform: "translateX(-50%)" };

  return (
    <motion.div {...slide13BadgeAnimation} style={slide13BadgeStyle(pos)}>
      {title}
    </motion.div>
  );
};

export default function Slide13() {
  // Place nodes using lon/lat → %
  const nodes: NodePlaced[] = React.useMemo(() => {
    return GEO_NODES.map((n) => {
      const { leftPct, topPct } = lonLatToPercents(n.lon, n.lat);
      return {
        ...n,
        leftPct: pctClamp(leftPct),
        topPct: pctClamp(topPct),
      };
    });
  }, []);

  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  // Auto-advance every ~4s; pause on hover
  React.useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((i) => (i + 1) % nodes.length), 4000);
    return () => clearInterval(id);
  }, [paused, nodes.length]);

  const activeNode = nodes[active];
  const activeAnchor: Anchor =
    activeNode.anchor ?? pickAnchor(activeNode.leftPct, activeNode.topPct);

  return (
    <motion.div
      {...slide13ContainerAnimation}
      style={slide13ContainerStyle}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Title */}
      <motion.h2 {...slide13TitleAnimation} style={slide13TitleStyle}>
        Generative AI in Action
      </motion.h2>

      {/* Auto-advancing spotlight card (syncs with active node) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.title}
          {...slide13SpotlightCardAnimation}
          style={slide13SpotlightCardStyle}
        >
          <div style={slide13SpotlightCardIconStyle}>{activeNode.emoji}</div>
          <div style={slide13SpotlightCardTextStyle}>
            {activeNode.title} —{" "}
            <span style={slide13SpotlightCardLocationStyle}>
              {activeNode.city}, {activeNode.country}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Progress indicator */}
      <div style={slide13ProgressContainerStyle}>
        <motion.div
          key={active}
          {...slide13ProgressBarAnimation}
          style={slide13ProgressBarStyle}
        />
      </div>
      <div style={slide13ProgressLabelStyle}>
        Chapter {active + 1}/{nodes.length}
      </div>

      {/* Map stage (2:1 aspect ratio) */}
      <div style={slide13MapContainerStyle}>
        <div style={slide13MapInnerContainerStyle}>
          {/* Map image */}
          <motion.img
            src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
            alt="World Map"
            {...slide13MapAnimation}
            style={slide13MapImageStyle}
          />

          {/* Overlay SVG for glow + connectors (percentage coordinate space) */}
          <svg
            viewBox="0 0 100 50"
            preserveAspectRatio="none"
            style={slide13SvgOverlayStyle}
          >
            <defs>
              <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(59,130,246,0.35)" />
                <stop offset="60%" stopColor="rgba(34,197,94,0.25)" />
                <stop offset="100%" stopColor="rgba(34,197,94,0)" />
              </radialGradient>
            </defs>

            {/* ambient glow tracking active node */}
            <AnimatePresence>
              <motion.circle
                key={`glow-${active}`}
                cx={toSvgCoords(activeNode.leftPct, activeNode.topPct).x}
                cy={toSvgCoords(activeNode.leftPct, activeNode.topPct).y}
                {...slide13GlowAnimation}
              />
            </AnimatePresence>

            {/* Active dashed connector */}
            <motion.path
              key={`conn-${active}`}
              d={connectorPath(
                toSvgCoords(activeNode.leftPct, activeNode.topPct).x,
                toSvgCoords(activeNode.leftPct, activeNode.topPct).y,
                activeAnchor
              )}
              fill="none"
              stroke="#64748b"
              strokeWidth={0.6}
              strokeDasharray="2 2"
              {...slide13ConnectorAnimation}
            />
          </svg>

          {/* HTML nodes (badges & emoji) */}
          {nodes.map((n, i) => {
            const isActive = i === active;
            const anchor = n.anchor ?? pickAnchor(n.leftPct, n.topPct);
            return (
              <div
                key={`${n.city}-${n.title}`}
                onClick={() => setActive(i)}
                style={slide13NodeContainerStyle(n.leftPct, n.topPct)}
                title={`${n.title} — ${n.city}, ${n.country}`}
              >
                {/* ripples */}
                <motion.span
                  style={slide13Ripple1Style}
                  {...slide13Ripple1Animation(isActive)}
                />
                <motion.span
                  style={slide13Ripple2Style}
                  {...slide13Ripple2Animation(isActive)}
                />

                {/* icon */}
                <motion.div
                  initial={false}
                  {...slide13IconContainerAnimation(isActive)}
                  style={slide13IconContainerStyle}
                >
                  <motion.span {...slide13EmojiAnimation}>
                    {n.emoji}
                  </motion.span>
                </motion.div>

                {/* badge */}
                <Badge title={n.title} anchor={anchor} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Narrator panel (auto-advances) */}
      <div style={slide13NarratorContainerStyle}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.title}
            {...slide13NarratorAnimation}
            style={slide13NarratorCardStyle}
          >
            <div style={slide13NarratorIconStyle}>{activeNode.emoji}</div>
            <div style={slide13NarratorContentStyle}>
              <div style={slide13NarratorTitleStyle}>
                {activeNode.title} —{" "}
                <span style={slide13SpotlightCardLocationStyle}>
                  {activeNode.city}, {activeNode.country}
                </span>
              </div>
              <div style={slide13NarratorBlurbStyle}>{activeNode.blurb}</div>
            </div>
            <motion.button
              onClick={() => setActive((i) => (i + 1) % nodes.length)}
              whileTap={{ scale: 0.98 }}
              style={slide13NextButtonStyle}
              aria-label="Next chapter"
            >
              Next →
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
