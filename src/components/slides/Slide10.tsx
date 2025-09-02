import { motion } from "framer-motion";
import {
  slide10CardAnimation,
  slide10CardHover,
  slide10ContainerAnimation,
  slide10SheenAnimation,
  slide10StatAnimation,
  slide10StripAnimation,
  slide10TitleAnimation,
  slide10CardDescStyle,
  slide10CardStyle,
  slide10CardTitleStyle,
  slide10ContainerStyle,
  slide10SheenStyle,
  slide10StatLabelStyle,
  slide10StatStyle,
  slide10StatValueStyle,
  slide10StatsGridStyle,
  slide10StripStrongStyle,
  slide10StripStyle,
  slide10TitleStyle,
  slide10TopCardGridStyle,
} from "../../styles/slideSpecificStyles";

export default function Slide10() {
  const topCards = [
    {
      title: "Virtual Workers",
      desc: "Automating human-intensive tasks entirely using AI agents.",
      bg: ["#e57373", "#ef9a9a"],
    },
    {
      title: "Personalized Experiences",
      desc: "Evolving personalization to AI-powered, hyper-personalized, segment-of-one experiences.",
      bg: ["#9fa8da", "#c5cae9"],
    },
    {
      title: "Productivity",
      desc: "Enhancing efficiency in cognitive and knowledge-intensive tasks.",
      bg: ["#90caf9", "#bbdefb"],
    },
    {
      title: "Creativity & Content",
      desc: "Accelerating creativity through AI-driven audio, visual, & video content generation.",
      bg: ["#aed581", "#c5e1a5"],
    },
    {
      title: "Insight Discovery",
      desc: "Unlocking possibilities by AI-accelerated Data Science on structured & unstructured data together.",
      bg: ["#ffb74d", "#ffd180"],
    },
  ] as const;

  const stats = [
    {
      value: "100%",
      label: "Replacement of Human worker",
      color: "#e57373",
    },
    { value: "10x", label: "More Real & Personalized", color: "#9fa8da" },
    { value: "5x", label: "Faster Execution", color: "#90caf9" },
    {
      value: "7x",
      label: "Faster Content Production",
      color: "#aed581",
    },
    { value: "3x", label: "More Insights Uncovered", color: "#ffb74d" },
  ] as const;

  const strips = [
    {
      text: "Re-imagining Software Engineering with AI-Assisted Coding & Modernization → ",
      strong: "10x Engineers",
      color: "#00e5ff",
    },
    { text: "Advanced chain of thought Reasoning", strong: "", color: "" },
  ] as const;

  return (
    <motion.div {...slide10ContainerAnimation} style={slide10ContainerStyle}>
      {/* Title */}
      <motion.h2 {...slide10TitleAnimation} style={slide10TitleStyle}>
        What can AI do in an Enterprise?
      </motion.h2>

      {/* Top Row - Cards (styled + animated, content unchanged) */}
      <div style={slide10TopCardGridStyle}>
        {topCards.map((c, i) => (
          <motion.div
            key={c.title}
            {...slide10CardAnimation(i)}
            whileHover={slide10CardHover}
            whileTap={{ scale: 0.99 }}
            style={slide10CardStyle(c.bg)}
          >
            {/* sheen */}
            <motion.div
              aria-hidden
              style={slide10SheenStyle}
              {...slide10SheenAnimation(i)}
            />

            <h3 style={slide10CardTitleStyle}>{c.title}</h3>
            <p style={slide10CardDescStyle}>{c.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Middle Row - Stats (transitions only) */}
      <div style={slide10StatsGridStyle}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            {...slide10StatAnimation(i)}
            style={slide10StatStyle}
          >
            <h2 style={slide10StatValueStyle(s.color)}>{s.value}</h2>
            <p style={slide10StatLabelStyle}>{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Bottom Strips (unchanged content) */}
      {strips.map((b, i) => (
        <motion.div
          key={i}
          {...slide10StripAnimation(i)}
          style={slide10StripStyle(i)}
        >
          {b.text}{" "}
          {b.strong && (
            <strong style={slide10StripStrongStyle(b.color)}>
              {b.strong}
            </strong>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
}
