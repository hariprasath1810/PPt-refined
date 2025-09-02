// This file contains slide-specific styles and animations that are not shared across all slides.
// Each style is commented with the slide number it belongs to.

import {
  cardStyle,
  cardTextStyle,
  cardTitleStyle,
  slideContainer,
  titleStyle,
} from "./slideStyles";

// Styles and Animations for Slide 2
export const slide2CardBoxStyle = {
  ...cardStyle,
  padding: "30px",
  minHeight: "200px",
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  textAlign: "center" as const,
};

export const slide2IconStyle = {
  marginBottom: "20px",
};

export const slide2CardTitleStyle = {
  ...cardTitleStyle,
  marginBottom: "15px",
};

export const slide2CardTextStyle = {
  ...cardTextStyle,
};

export const slide2ContainerVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export const slide2ItemVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 8 },
  show: { opacity: 1, scale: 1, y: 0 },
};

export const slide2HoverMotion = {
  whileHover: { scale: 1.03, boxShadow: "0 0 18px rgba(56,189,248,0.3)" },
  whileTap: { scale: 0.99 },
};

export const animatedBrainCircleAnimation = {
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { duration: 1 },
};

export const animatedBrainDotAnimation = (i: number) => ({
  initial: { cx: 18, cy: 36, opacity: 0 },
  animate: {
    cx: [18, 36, 54, 36, 18],
    cy: [36, 18, 36, 54, 36],
    opacity: [0, 1, 0.8, 0.6, 0],
  },
  transition: {
    duration: 3,
    delay: i * 0.2,
    repeat: Infinity,
    ease: "easeInOut",
  },
});

export const animatedPuzzleRect1Animation = {
  initial: { x: 6, y: 6, rotate: -8, opacity: 0 },
  animate: {
    x: [6, 10, 10],
    y: [6, 10, 10],
    rotate: [-8, 2, 0],
    opacity: [0, 0.8, 1],
  },
  transition: {
    duration: 1,
    repeat: Infinity,
    repeatType: "reverse" as const,
  },
};

export const animatedPuzzleRect2Animation = {
  initial: { x: 44, y: 6, rotate: 8, opacity: 0 },
  animate: {
    x: [44, 38, 38],
    y: [6, 10, 10],
    rotate: [8, -2, 0],
    opacity: [0, 0.8, 1],
  },
  transition: {
    duration: 1,
    delay: 0.2,
    repeat: Infinity,
    repeatType: "reverse" as const,
  },
};

export const animatedPuzzleRect3Animation = {
  initial: { x: 6, y: 44, rotate: 6, opacity: 0 },
  animate: {
    x: [6, 10, 10],
    y: [44, 38, 38],
    rotate: [6, -1, 0],
    opacity: [0, 0.8, 1],
  },
  transition: {
    duration: 1,
    delay: 0.4,
    repeat: Infinity,
    repeatType: "reverse" as const,
  },
};

export const animatedPuzzleRect4Animation = {
  initial: { scale: 0.8, opacity: 0 },
  animate: {
    scale: [0.8, 1.05, 1],
    opacity: [0, 0.9, 1],
  },
  transition: {
    duration: 1,
    delay: 0.6,
    repeat: Infinity,
    repeatType: "reverse" as const,
  },
};

export const animatedLoopPathAnimation = {
  initial: { pathLength: 0.25, rotate: 0, opacity: 0.8 },
  animate: {
    pathLength: 1,
    rotate: 360,
    opacity: [0.8, 1, 0.8],
  },
  transition: {
    duration: 2.2,
    ease: "linear",
    repeat: Infinity,
    opacity: {
      duration: 3,
      repeat: Infinity,
      repeatType: "reverse" as const,
    },
  },
};

export const animatedLoopCircleAnimation = {
  initial: {
    cx: 36,
    cy: 12,
    scale: 0.8,
  },
  animate: {
    cx: [36, 60, 36, 12, 36],
    cy: [12, 36, 60, 36, 12],
    scale: [0.8, 1.2, 0.8],
  },
  transition: {
    duration: 2.2,
    ease: "easeInOut",
    repeat: Infinity,
    scale: {
      duration: 1.5,
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: "easeInOut",
    },
  },
};

// Styles and Animations for Slide 3
export type Slide3Segment = "energy" | "trade" | "compute" | "skill";

export const slide3SegmentColor: Record<Slide3Segment, string> = {
  energy: "#FFA500", // Orange
  trade: "#E91E63", // Pink
  compute: "#2196F3", // Blue
  skill: "#009688", // Teal
};

export const slide3GradientBg: Record<Slide3Segment, string> = {
  energy: "linear-gradient(135deg, #FFB347, #FF8C00)",
  trade: "linear-gradient(135deg, #F48FB1, #E91E63)",
  compute: "linear-gradient(135deg, #64B5F6, #2196F3)",
  skill: "linear-gradient(135deg, #80CBC4, #00796B)",
};

export const slide3TitleStyle = {
  ...titleStyle,
  position: "absolute" as const,
  top: 24,
  left: "50%",
  transform: "translateX(-50%)",
  width: "min(92vw, 1000px)",
  textAlign: "center" as const,
  margin: 0,
  lineHeight: 1.15,
  zIndex: 2,
  pointerEvents: "none" as const,
  fontSize: "clamp(20px, 4vw, 36px)",
};

export const slide3TimelineContainerStyle = {
  position: "absolute" as const,
  top: "calc(50% + 60px)",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
  maxWidth: "1000px",
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
};

export const slide3YearLabelBaseStyle = {
  position: "absolute" as const,
  top: -30,
  fontSize: 12,
  fontWeight: 800,
  color: "#ddd",
  letterSpacing: 0.4,
};

export const slide3YearLabelStartStyle = {
  ...slide3YearLabelBaseStyle,
  left: 0,
};

export const slide3YearLabelEndStyle = {
  ...slide3YearLabelBaseStyle,
  right: 0,
};

export const slide3MainTimelineBarStyle = {
  height: 20,
  borderRadius: 10,
  overflow: "hidden",
  position: "relative" as const,
  transformOrigin: "left",
  boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
  width: "100%",
};

export const slide3SegmentBaseStyle = {
  position: "absolute" as const,
  height: "100%",
};

export const slide3SegmentEnergyStyle = (isHovered: boolean) => ({
  ...slide3SegmentBaseStyle,
  left: 0,
  width: "40%",
  background: isHovered
    ? slide3GradientBg.energy
    : "linear-gradient(90deg, #FFA500, #FF8C00)",
});

export const slide3SegmentTradeStyle = (isHovered: boolean) => ({
  ...slide3SegmentBaseStyle,
  left: "40%",
  width: "35%",
  background: isHovered
    ? slide3GradientBg.trade
    : "linear-gradient(90deg, #E91E63, #D84315)",
});

export const slide3SegmentComputeStyle = (isHovered: boolean) => ({
  ...slide3SegmentBaseStyle,
  left: "75%",
  width: "15%",
  background: isHovered
    ? slide3GradientBg.compute
    : "linear-gradient(90deg, #2196F3, #1976D2)",
});

export const slide3SegmentSkillStyle = (isHovered: boolean) => ({
  ...slide3SegmentBaseStyle,
  left: "90%",
  width: "10%",
  background: isHovered
    ? slide3GradientBg.skill
    : "linear-gradient(90deg, #009688, #00796B)",
});

export const slide3SegmentLabelBaseStyle = {
  position: "absolute" as const,
  transform: "translateX(-50%)",
  fontSize: 14,
  fontWeight: 700,
  whiteSpace: "nowrap" as const,
};

export const slide3EnergyLabelStyle = {
  ...slide3SegmentLabelBaseStyle,
  top: -40,
  left: "20%",
  color: "#FFD700",
};

export const slide3TradeLabelStyle = {
  ...slide3SegmentLabelBaseStyle,
  top: -40,
  left: "57.5%",
  color: "#FF69B4",
};

export const slide3ComputeLabelStyle = {
  ...slide3SegmentLabelBaseStyle,
  top: 28,
  left: "82.5%",
  fontWeight: 800,
  color: "#42A5F5",
  textShadow: "0 1px 2px rgba(0,0,0,0.25)",
};

export const slide3SkillLabelStyle = {
  ...slide3SegmentLabelBaseStyle,
  top: -40,
  left: "95%",
  color: "#009688",
};

export const slide3MarkersContainerStyle = {
  position: "absolute" as const,
  width: "100%",
};

export const slide3MarkerContainerStyle = (x: number) => ({
  position: "absolute" as const,
  left: `${x}%`,
  transform: "translateX(-50%)",
  textAlign: "center" as const,
  cursor: "pointer",
  zIndex: 10,
});

export const slide3ConnectorLineStyle = (
  align: "top" | "bottom",
  isHovered: boolean,
  segment: Slide3Segment
) => ({
  position: "absolute" as const,
  left: "50%",
  transform: "translateX(-50%)",
  top: align === "top" ? -60 : 20,
  width: 2,
  height: 60,
  background: isHovered ? slide3SegmentColor[segment] : "#ccc",
  borderRadius: 1,
});

export const slide3YearCircleStyle = (
  align: "top" | "bottom",
  isHovered: boolean,
  segment: Slide3Segment
) => ({
  position: "absolute" as const,
  left: "50%",
  transform: "translateX(-50%)",
  top: align === "top" ? -110 : 80,
  width: 60,
  height: 60,
  borderRadius: "50%",
  border: `2px solid ${isHovered ? "#fff" : slide3SegmentColor[segment]}`,
  background: slide3GradientBg[segment],
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  fontWeight: 800,
  fontSize: 14,
  fontFamily: "'Poppins', sans-serif",
  letterSpacing: "0.5px",
  boxShadow: isHovered
    ? `0 0 18px ${slide3SegmentColor[segment]}aa`
    : "0 2px 6px rgba(0,0,0,0.3)",
  transition: "all 0.3s ease",
});

export const slide3MarkerTitleStyle = (align: "top" | "bottom") => ({
  position: "absolute" as const,
  left: "50%",
  transform: "translateX(-50%)",
  top: align === "top" ? -170 : 150,
  width: 150,
  color: "#2b2b2b",
  fontSize: 12,
  lineHeight: 1.4,
  fontWeight: 700,
  whiteSpace: "pre-line" as const,
  textAlign: "center" as const,
  textShadow: "0 1px 1px rgba(0,0,0,0.05)",
});

export const slide3TimelineBarAnimation = {
  initial: { scaleX: 0 },
  animate: { scaleX: 1 },
  transition: { duration: 1.2, ease: "easeOut" },
};

export const slide3MarkersContainerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export const slide3MarkerVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

// Styles and Animations for Slide 4
export const slide4RootStyle = {
  width: "100%",
  height: "100%",
  position: "relative" as const,
  padding: 24,
  boxSizing: "border-box" as const,
  background: "linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)",
  borderRadius: 12,
  overflow: "hidden",
};

export const slide4TitleStyle = {
  position: "absolute" as const,
  top: "4%",
  left: "35%",
  transform: "translateX(-50%)",
  fontSize: "3.8rem",
  fontWeight: 900,
  margin: 0,
  color: "#1a365d",
  textAlign: "center" as const,
  letterSpacing: "-1px",
  zIndex: 20,
};

export const slide4SvgStyle = {
  position: "absolute" as const,
  inset: 0,
  zIndex: 2,
  pointerEvents: "none" as const,
};

export const slide4GridStyle = {
  position: "absolute" as const,
  inset: 0,
  display: "grid",
  gridTemplateColumns: "1fr auto 1fr",
  alignItems: "center",
  justifyItems: "center",
  padding: "120px 24px 24px",
  gap: 24,
  pointerEvents: "none" as const,
  zIndex: 3,
};

export const slide4StackStyle = {
  display: "flex",
  flexDirection: "column" as const,
  gap: 24,
  justifyContent: "center",
  pointerEvents: "auto" as const,
};

export const slide4LeftStackStyle = {
  ...slide4StackStyle,
  alignItems: "flex-start",
};

export const slide4RightStackStyle = {
  ...slide4StackStyle,
  alignItems: "flex-end",
};

export const slide4CardStyleBase = {
  position: "relative" as const,
  borderRadius: 14,
  padding: "18px 22px",
  width: 260,
  minHeight: 96,
  boxShadow: "0 8px 22px rgba(0,0,0,0.10)",
  background: "rgba(255, 255, 255, 0.94)",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "center",
  transition:
    "transform .25s ease, box-shadow .25s ease, border-color .25s ease",
  border: "1px solid rgba(0,0,0,0.06)",
  backdropFilter: "blur(2px)",
  overflow: "hidden",
};

export const slide4LeftCardStyle = (color: string) => ({
  ...slide4CardStyleBase,
  color: color,
  border: `2px solid ${color}`,
  alignItems: "flex-start",
});

export const slide4RightCardStyle = (color: string) => ({
  ...slide4CardStyleBase,
  color: color,
  border: `2px solid ${color}`,
  alignItems: "flex-end",
  textAlign: "right" as const,
});

export const slide4CardTitleStyle = {
  fontSize: 22,
  fontWeight: 850,
};

export const slide4CardSubStyle = {
  fontSize: 13,
  color: "#718096",
  fontWeight: 600,
};

export const slide4CenterCircleStyle = {
  width: 260,
  height: 260,
  borderRadius: "50%",
  background:
    "radial-gradient(circle at 30% 30%, rgba(96,165,250,.18), transparent 55%), radial-gradient(circle at 70% 70%, rgba(52,211,153,.18), transparent 45%), #fff",
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  border: "1px solid rgba(0,0,0,0.05)",
  display: "flex",
  position: "relative" as const,
  pointerEvents: "auto" as const,
};

export const slide4CircleSectionStyle = {
  flex: 1,
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  justifyContent: "center",
};

export const slide4CircleDividerStyle = {
  width: 1,
  background: "#e2e8f0",
  margin: "20px 0",
};

export const slide4CircleEmojiStyle = {
  fontSize: 48,
};

export const slide4CircleLabelHumanStyle = {
  fontSize: 18,
  fontWeight: 600,
  color: "#4a90e2",
};

export const slide4CircleLabelGptStyle = {
  fontSize: 18,
  fontWeight: 600,
  color: "#48bb78",
};

export const slide4ListContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.25 },
  },
};

export const slide4LeftItemVariants = {
  hidden: { opacity: 0, x: -40, rotate: -1 },
  show: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export const slide4RightItemVariants = {
  hidden: { opacity: 0, x: 40, rotate: 1 },
  show: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export const slide4FloatAnim = {
  animate: { y: [0, -6, 0] },
  transition: {
    duration: 3.2,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export const slide4TitleAnimation = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6 },
};

export const slide4ConnectorPathAnimation = (i: number) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { duration: 0.9, delay: 0.15 + i * 0.1, ease: "easeOut" },
});

export const slide4CenterCircleAnimation = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, delay: 0.2 },
};

// Styles and Animations for Slide 5
export const slide5ContainerStyle = {
  ...slideContainer,
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center" as const,
  padding: "40px",
  height: "100%",
};

export const slide5BackdropStyle = {
  position: "absolute" as const,
  inset: 0,
  background:
    "radial-gradient(1200px 400px at 20% -10%, #f0f7ff 0%, transparent 60%),radial-gradient(1000px 380px at 120% 110%, #fff9f2 0%, transparent 60%)",
};

export const slide5TitleStyle = {
  fontSize: "2.5rem",
  color: "#2c3e50",
  marginBottom: 8,
  position: "relative" as const,
  zIndex: 1,
  textAlign: "center" as const,
};

export const slide5UnderlineStyle = {
  height: 5,
  background: "#4a90e2",
  borderRadius: 4,
  margin: "0 auto 12px",
};

export const slide5ContentRowStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 16,
  position: "relative" as const,
  zIndex: 1,
  height: "calc(100% - 92px)",
  minHeight: 0,
};

export const slide5LeftPanelStyle = {
  background: "white",
  borderRadius: 12,
  padding: 16,
  boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "space-between",
  minHeight: 0,
  overflow: "hidden",
};

export const slide5LeftPanelTitleStyle = {
  color: "#2c3e50",
  marginBottom: 6,
};

export const slide5LeftPanelParagraphStyle = {
  fontSize: "0.98rem",
  color: "#34495e",
  marginBottom: 10,
};

export const slide5LeftPanelListStyle = {
  color: "#2c3e50",
  paddingLeft: 16,
  lineHeight: 1.45,
  fontSize: "0.92rem",
  margin: 0,
};

export const slide5TrainingLoopContainerStyle = {
  marginTop: 10,
  height: 110,
  flexShrink: 0,
};

export const slide5LegendContainerStyle = {
  display: "flex",
  gap: 16,
  alignItems: "center",
  justifyContent: "center",
  paddingTop: 6,
};

export const slide5LegendItemStyle = {
  display: "flex",
  alignItems: "center",
  gap: 6,
};

export const slide5LegendIconForwardStyle = {
  width: 10,
  height: 10,
  borderRadius: 5,
  background: "#f39c12",
  display: "inline-block",
};

export const slide5LegendIconBackwardStyle = {
  width: 10,
  height: 10,
  borderRadius: 5,
  background: "#e74c3c",
  display: "inline-block",
};

export const slide5LegendTextStyle = {
  fontSize: 12,
  color: "#7f8c8d",
};

export const slide5RightPanelStyle = {
  background: "white",
  borderRadius: 12,
  padding: 12,
  boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
  overflow: "hidden",
  minHeight: 0,
};

export const slide5NeuronAnimation = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.85 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, delay },
});

export const slide5PulseRingAnimation = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.75 },
  animate: { opacity: [0, 0.6, 0], scale: [0.75, 1.1, 1.25] },
  transition: { duration: 1.8, repeat: Infinity, ease: "easeOut", delay },
});

export const slide5ConnectionAnimation = (delay = 0) => ({
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
  transition: { duration: 0.6, delay },
});

export const slide5DataDotAnimation = (
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  delay = 0
) => ({
  initial: { cx: startX, cy: startY },
  animate: { cx: [startX, endX], cy: [startY, endY] },
  transition: {
    duration: 1.4,
    delay,
    repeat: Infinity,
    ease: "linear",
    repeatType: "loop" as const,
  },
});

export const slide5BackpropDotAnimation = (
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  delay = 0
) => ({
  initial: { cx: endX, cy: endY },
  animate: { cx: [endX, startX], cy: [endY, startY] },
  transition: {
    duration: 1.6,
    delay,
    repeat: Infinity,
    ease: "linear",
    repeatType: "loop" as const,
  },
});

export const slide5ContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

export const slide5ItemVariants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export const slide5BackdropAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 1 },
};

export const slide5TitleAnimation = {
  initial: { y: -10, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.6 },
};

export const slide5UnderlineAnimation = {
  initial: { width: 0, opacity: 0 },
  animate: { width: 180, opacity: 1 },
  transition: { duration: 0.6, delay: 0.2 },
};

export const slide5TrainingLoopContainerAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { delay: 0.6 },
};

export const slide5TrainingLoopPathAnimation = {
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
  transition: {
    duration: 2,
    ease: "easeInOut",
    repeat: Infinity,
    repeatType: "mirror" as const,
  },
};

// Styles for Slide 6
export const slide6ContainerStyle = {
  ...slideContainer,
  display: "flex",
  flexDirection: "column" as const,
  overflow: "hidden",
  position: "relative" as const,
  background: "linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)",
};

export const slide6TitleStyle = {
  ...titleStyle,
  fontSize: "2rem",
  marginBottom: "1.5rem",
  textAlign: "left" as const,
  background: "linear-gradient(90deg, #1a237e, #0d47a1)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  position: "relative" as const,
  display: "inline-block",
  width: "auto",
  paddingBottom: "0.5rem",
};

export const slide6TitleUnderlineStyle = {
  position: "absolute" as const,
  bottom: 0,
  left: 0,
  width: "100%",
  height: "3px",
  background: "linear-gradient(90deg, #1a73e8, #34a853)",
  transformOrigin: "left",
};

export const slide6MainContentContainerStyle = {
  flex: 1,
  display: "grid",
  gridTemplateColumns: "2fr 1fr",
  gap: "1rem",
  minHeight: 0,
  padding: "0.5rem 0",
  position: "relative" as const,
  zIndex: 1,
};

export const slide6LeftColumnStyle = {
  display: "grid",
  gridTemplateRows: "1fr 1fr",
  gap: 14,
  minHeight: 0,
};

export const slide6DecorativeBgStyle = {
  position: "absolute" as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 0,
  opacity: 0.1,
  background:
    "radial-gradient(circle at 20% 30%, rgba(100, 181, 246, 0.4) 0%, transparent 40%)",
};

export const slide6RoleStyle = {
  flex: 1,
  minWidth: 140,
  padding: "0 8px",
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  textAlign: "center" as const,
};

export const slide6RoleIconStyle = {
  marginBottom: 10,
  color: "#0070c0",
  height: 48,
  display: "flex",
  alignItems: "center",
};

export const slide6RoleTitleStyle = {
  fontSize: "0.9rem",
  fontWeight: 700,
  marginBottom: 6,
  color: "#333",
  textTransform: "uppercase" as const,
};

export const slide6RoleDescStyle = {
  fontSize: "0.8rem",
  color: "#555",
  lineHeight: 1.35,
  margin: 0,
};

export const slide6SectionStyle = {
  border: "1px solid rgba(0, 0, 0, 0.08)",
  borderRadius: "12px",
  overflow: "hidden",
  minHeight: 0,
  display: "flex",
  flexDirection: "column" as const,
  background: "rgba(255, 255, 255, 0.85)",
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)",
  transition: "all 0.3s ease",
  backdropFilter: "blur(4px)",
};

export const slide6SectionHeaderStyle = {
  padding: "12px 16px",
  background: "linear-gradient(90deg, #f8f9fa 0%, #e9ecef 100%)",
  borderBottom: "1px solid rgba(0, 0, 0, 0.05)",
};

export const slide6SectionTitleStyle = {
  margin: 0,
  fontSize: "1.05rem",
  color: "#1a237e",
  fontWeight: 700,
  letterSpacing: "0.3px",
  textTransform: "uppercase" as const,
  textShadow: "0 1px 1px rgba(255,255,255,0.8)",
};

export const slide6SectionContentStyle = {
  flex: 1,
  minHeight: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-around",
  padding: "16px 12px",
  position: "relative" as const,
  overflow: "hidden",
};

export const slide6SectionContentShimmerStyle = {
  position: "absolute" as const,
  top: 0,
  left: 0,
  right: 0,
  height: "100%",
  background:
    "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
  transform: "translateX(-100%)",
  animation: "shimmer 2.5s infinite",
  zIndex: 1,
};

export const slide6SectionFooterStyle = {
  padding: "8px 16px",
  borderTop: "1px dashed rgba(0, 112, 192, 0.3)",
  background: "rgba(240, 247, 255, 0.8)",
  color: "#0d47a1",
  fontSize: "0.9rem",
  fontWeight: 600,
  textAlign: "right" as const,
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "center",
};

// Styles for Slide 7
export const slide7ContainerStyle = {
  ...slideContainer,
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)",
  padding: "40px 60px",
  position: "relative" as const,
  overflow: "hidden",
};

export const slide7TitleStyle = {
  fontSize: "2.2rem",
  color: "#1a237e",
  marginBottom: "2rem",
  textAlign: "center" as const,
  fontWeight: 700,
  zIndex: 2,
};

export const slide7GridStyle = {
  position: "relative" as const,
  display: "grid",
  gridTemplateColumns: "1fr auto 1fr",
  alignItems: "center",
  justifyItems: "center",
  width: "100%",
  maxWidth: 1200,
  columnGap: 96,
  padding: "0 24px",
};

export const slide7ColumnStyle = {
  flex: 1,
  display: "flex",
  flexDirection: "column" as const,
  gap: 16,
  zIndex: 2,
};

export const slide7LeftColumnStyle = {
  ...slide7ColumnStyle,
  alignItems: "flex-end",
};

export const slide7RightColumnStyle = {
  ...slide7ColumnStyle,
  alignItems: "flex-start",
};

export const slide7CardBaseStyle = {
  position: "relative" as const,
  width: 260,
  height: 58,
  borderRadius: 10,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "10px 14px",
  fontSize: "1rem",
  fontWeight: 600,
  color: "#fff",
  boxShadow: "0 8px 22px rgba(0,0,0,0.12)",
  overflow: "hidden",
};

export const slide7CardStyle = (color: string) => ({
  ...slide7CardBaseStyle,
  background: color,
});

export const slide7CardIconStyle = {
  fontSize: 18,
};

export const slide7CardTextStyle = {
  whiteSpace: "nowrap" as const,
  overflow: "hidden",
  textOverflow: "ellipsis",
  flex: 1,
};

export const slide7LeftCardTextStyle = {
  ...slide7CardTextStyle,
  marginLeft: 10,
  textAlign: "left" as const,
};

export const slide7RightCardTextStyle = {
  ...slide7CardTextStyle,
  marginRight: 10,
  textAlign: "right" as const,
};

export const slide7GlossySweepStyle = {
  position: "absolute" as const,
  inset: -2,
  background:
    "linear-gradient(120deg, transparent 0%, rgba(255,255,255,.25) 48%, rgba(255,255,255,.55) 50%, rgba(255,255,255,.25) 55%, transparent 100%)",
  transform: "translateX(-60%)",
  mixBlendMode: "screen" as const,
};

export const slide7BrainStyle = {
  width: 180,
  height: 180,
  borderRadius: "50%",
  border: "2px solid #333",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "1rem",
  background: "#fff",
  position: "relative" as const,
  zIndex: 2,
  overflow: "hidden",
  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
};

export const slide7GlowStyle = {
  position: "absolute" as const,
  inset: 0,
  borderRadius: "50%",
  mixBlendMode: "multiply" as const,
  opacity: 0.5,
  background:
    "conic-gradient(from 0deg, rgba(231,76,60,.12), rgba(44,62,148,.12), rgba(231,76,60,.12))",
};

export const slide7BrainContentStyle = {
  display: "flex",
  width: "100%",
  height: "100%",
};

export const slide7BrainSectionBaseStyle = {
  flex: 1,
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 800,
};

export const slide7BrainHumanSectionStyle = {
  ...slide7BrainSectionBaseStyle,
  background: "#e74c3c",
  borderTopLeftRadius: "50%",
  borderBottomLeftRadius: "50%",
};

export const slide7BrainAiSectionStyle = {
  ...slide7BrainSectionBaseStyle,
  background: "#2c3e94",
  borderTopRightRadius: "50%",
  borderBottomRightRadius: "50%",
};

export const slide7BrainDividerStyle = {
  width: 1,
  background: "rgba(0,0,0,0.08)",
};

// Styles for Slide 8
export const slide8ContainerStyle = {
  ...slideContainer,
  backgroundColor: "#f8f9fa",
  padding: "40px 48px",
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  gap: 40,
};

export const slide8TitleStyle = {
  ...titleStyle,
  fontSize: "2.8rem",
  color: "#111827",
  marginBottom: 10,
  textAlign: "center" as const,
};

export const slide8RowStyle = {
  display: "flex",
  justifyContent: "center",
  gap: 40,
  flexWrap: "wrap" as const,
  width: "100%",
};

export const slide8Row1Style = {
  ...slide8RowStyle,
  maxWidth: 1000,
};

export const slide8Row2Style = {
  ...slide8RowStyle,
  maxWidth: 700,
  marginTop: 10,
};

export const slide8CardStyle = {
  flex: "1 1 0",
  maxWidth: 280,
  borderRadius: 16,
  background: "#fff",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  justifyContent: "flex-start",
  padding: 24,
  textAlign: "center" as const,
  border: "1px solid rgba(0,0,0,0.06)",
  minHeight: 260,
  margin: "0 auto",
  transition: "all 0.25s ease",
};

export const slide8LogoStyle = {
  width: 110,
  height: 110,
  marginBottom: 16,
  borderRadius: 16,
  objectFit: "contain" as const,
  background: "#ffffff",
  padding: 10,
  boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
};

export const slide8CardTitleStyle = {
  margin: 0,
  color: "#1f2937",
  fontSize: "1.1rem",
  fontWeight: 700,
  letterSpacing: 0.2,
};

export const slide8CardDescriptionStyle = {
  fontSize: "0.92rem",
  marginTop: 8,
  color: "#6b7280",
  lineHeight: 1.45,
};

// Styles for Slide 16
export const slide16ContainerStyle = {
  ...slideContainer,
  background: "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)",
  padding: "36px 56px",
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  overflow: "hidden",
};

export const slide16TitleStyle = {
  ...titleStyle,
  fontSize: "3.2rem",
  marginBottom: 10,
  background: "linear-gradient(90deg, #6366f1, #3b82f6, #10b981, #f59e0b)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  textAlign: "center" as const,
};

export const slide16NarrationBarStyle = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  background: "rgba(255,255,255,0.98)",
  border: "1px solid rgba(0,0,0,0.06)",
  borderRadius: 14,
  padding: "10px 14px",
  boxShadow: "0 10px 22px rgba(0,0,0,0.10)",
  marginBottom: 12,
  maxWidth: 980,
  width: "100%",
};

export const slide16NarrationBarIndicatorStyle = (
  isPrompt: boolean,
  isDraft: boolean,
  isReview: boolean
) => ({
  width: 10,
  height: 10,
  borderRadius: "50%",
  background: isPrompt
    ? "#3b82f6"
    : isDraft
    ? "#a78bfa"
    : isReview
    ? "#10b981"
    : "#f59e0b",
  boxShadow: "0 0 0 4px rgba(99,102,241,0.18)",
});

export const slide16NarrationBarTitleStyle = {
  fontWeight: 900,
  color: "#0f172a",
};

export const slide16NarrationBarSubtitleStyle = {
  color: "#475569",
};

export const slide16NarrationBarProgressContainerStyle = {
  height: 6,
  flex: 1,
  background: "#e5e7eb",
  borderRadius: 999,
  overflow: "hidden",
};

export const slide16NarrationBarProgressBarStyle = (
  isPrompt: boolean,
  isDraft: boolean,
  isReview: boolean
) => ({
  height: "100%",
  background: isPrompt
    ? "linear-gradient(90deg, #3b82f6, #60a5fa)"
    : isDraft
    ? "linear-gradient(90deg, #a78bfa, #60a5fa)"
    : isReview
    ? "linear-gradient(90deg, #10b981, #34d399)"
    : "linear-gradient(90deg, #f59e0b, #fbbf24)",
});

export const slide16NarrationBarStatusStyle = {
  fontSize: 12,
  color: "#64748b",
};

export const slide16PanelGridStyle = {
  width: "100%",
  maxWidth: 1100,
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: 16,
  alignItems: "stretch",
};

export const slide16PanelStyle = {
  background: "white",
  borderRadius: 16,
  padding: 16,
  boxShadow: "0 10px 22px rgba(0,0,0,0.10)",
  border: "1px solid rgba(0,0,0,0.06)",
  display: "flex",
  flexDirection: "column" as const,
  gap: 10,
  position: "relative" as const,
  overflow: "hidden",
  minWidth: 0,
};

export const slide16PanelTitleStyle = {
  fontWeight: 800,
  color: "#0f172a",
};

export const slide16PromptTextStyle = {
  background: "#e0f2fe",
  color: "#075985",
  padding: "12px 14px",
  borderRadius: 12,
  fontSize: "1.05rem",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6)",
};

export const slide16TypingCaretStyle = {
  opacity: 0.6,
};

export const slide16PromptStatusStyle = (isPrompt: boolean) => ({
  marginTop: 4,
  fontSize: 12,
  color: isPrompt ? "#0ea5e9" : "#64748b",
});

export const slide16DraftPanelScanningBarStyle = {
  position: "absolute" as const,
  top: 0,
  left: 0,
  height: "100%",
  width: "35%",
  background:
    "linear-gradient(90deg, rgba(99,102,241,0.0) 0%, rgba(99,102,241,0.12) 45%, rgba(99,102,241,0.0) 100%)",
  pointerEvents: "none" as const,
};

export const slide16DraftPanelGlowStyle = {
  position: "absolute" as const,
  inset: 0,
  borderRadius: 16,
  pointerEvents: "none" as const,
};

export const slide16CodeBlockContainerStyle = (
  accent: string,
  maxHeight: number
) => ({
  background: "#0b1220",
  color: "#e5e7eb",
  borderRadius: 14,
  padding: "14px 16px",
  fontFamily:
    "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  fontSize: 14,
  lineHeight: 1.55,
  boxShadow: "0 16px 32px rgba(0,0,0,0.25)",
  border: `1px solid ${accent}33`,
  position: "relative" as const,
  overflow: "auto",
  maxHeight,
  width: "100%",
});

export const slide16CodeBlockSheenStyle = {
  position: "absolute" as const,
  inset: 0,
  background:
    "linear-gradient(0deg, rgba(255,255,255,0.03), rgba(255,255,255,0))",
  pointerEvents: "none" as const,
};

export const slide16CodeBlockPreStyle = {
  margin: 0,
  whiteSpace: "pre-wrap" as const,
};

export const slide16DraftStatusStyle = (isDraft: boolean) => ({
  marginTop: 4,
  fontSize: 12,
  color: isDraft ? "#7c3aed" : "#64748b",
});

export const slide16StaggerListItemStyle = {
  color: "#334155",
  fontSize: 14,
  marginBottom: 6,
};

export const slide16SampleInputContainerStyle = {
  background: "#f8fafc",
  border: "1px solid #e2e8f0",
  borderRadius: 10,
  padding: 10,
  fontSize: 13,
  color: "#0f172a",
  minWidth: 0,
};

export const slide16SampleInputTitleStyle = {
  fontWeight: 700,
  marginBottom: 6,
};

export const slide16SampleOutputContainerStyle = {
  background: "#fff7ed",
  border: "1px solid #fed7aa",
  borderRadius: 10,
  padding: 10,
  fontSize: 13,
  color: "#0f172a",
  minWidth: 0,
};

export const slide16SampleOutputTitleStyle = {
  fontWeight: 700,
  marginBottom: 6,
};

export const slide16SampleOutputResultStyle = {
  background: "#0b1220",
  color: "#fef3c7",
  borderRadius: 12,
  padding: "10px 12px",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  boxShadow: "0 16px 32px rgba(0,0,0,0.25)",
  border: "1px solid #f59e0b33",
  maxWidth: "100%",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap" as const,
};

export const slide16SampleOutputPlaceholderStyle = {
  background: "#0b1220",
  color: "#94a3b8",
  borderRadius: 12,
  padding: "10px 12px",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  border: "1px dashed #64748b66",
  maxWidth: "100%",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap" as const,
};

export const slide16RefinedStatusStyle = (
  isResult: boolean,
  isReview: boolean
) => ({
  marginTop: 4,
  fontSize: 12,
  color: isResult ? "#d97706" : isReview ? "#0ea5e9" : "#64748b",
});

export const slide16ControlsContainerStyle = {
  display: "flex",
  gap: 10,
  alignItems: "center",
  justifyContent: "center",
  marginTop: 12,
};

export const slide16ButtonStyle = {
  border: "1px solid #e5e7eb",
  background: "white",
  borderRadius: 8,
  padding: "6px 10px",
  cursor: "pointer" as const,
};

export const slide16ControlsStatusStyle = {
  marginLeft: 6,
  fontSize: 12,
  color: "#64748b",
};

// Styles and Animations for Slide 18
export const slide18CardContainerStyle = {
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  justifyContent: "space-between",
  height: "100%",
  backgroundColor: "#f9fafb",
  borderRadius: "1rem",
  padding: "1.5rem",
  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  transition: "all 0.2s ease-in-out",
};

export const slide18ImageContainerStyle = {
  position: "relative" as const,
  width: "100%",
  paddingBottom: "100%",
};

export const slide18ImageStyle = {
  position: "absolute" as const,
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  objectFit: "contain" as const,
};

export const slide18CompanyNameStyle = {
  fontSize: "1.125rem",
  fontWeight: 600,
  marginTop: "1rem",
  color: "#1f2937",
};

export const slide18CompanyDescriptionStyle = {
  color: "#6b7280",
};

export const slide18ContainerAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.8 },
};

export const slide18TitleAnimation = {
  initial: { y: -40, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.8, ease: "easeOut" },
};

export const slide18RowAnimation = {
  initial: "hidden",
  animate: "visible",
  variants: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  },
};

export const slide18CardAnimation = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export const slide18CardHover = {
  y: -10,
  scale: 1.05,
  boxShadow: "0 18px 36px rgba(0,0,0,0.15)",
};

export const slide18LogoAnimation = (delay: number) => ({
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.45, delay: delay + 0.1 },
});

// Styles and Animations for Slide 19
export const slide19ContainerStyle = {
  ...slideContainer,
  background:
    "radial-gradient(900px 500px at -10% -20%, #e0f2fe 0%, transparent 50%), radial-gradient(1000px 600px at 120% 110%, #fef3c7 0%, transparent 55%), linear-gradient(135deg, #f8fafc 0%, #eef2f7 100%)",
  position: "relative" as const,
  overflow: "hidden",
  padding: "48px 56px",
};

export const slide19AmbientOrb1Style = {
  position: "absolute" as const,
  width: 320,
  height: 320,
  borderRadius: "50%",
  filter: "blur(30px)",
  background:
    "radial-gradient(circle, rgba(59,130,246,0.28), transparent 60%)",
  top: 40,
  left: -80,
  pointerEvents: "none" as const,
};

export const slide19AmbientOrb2Style = {
  position: "absolute" as const,
  width: 360,
  height: 360,
  borderRadius: "50%",
  filter: "blur(34px)",
  background:
    "radial-gradient(circle, rgba(34,197,94,0.22), transparent 60%)",
  bottom: -60,
  right: -60,
  pointerEvents: "none" as const,
};

export const slide19TitleStyle = {
  ...titleStyle,
  textAlign: "center" as const,
  fontSize: "clamp(2.0rem, 4vw, 3.2rem)",
  marginBottom: 24,
  background: "linear-gradient(90deg, #1e3a8a, #3b82f6, #10b981, #f59e0b)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  letterSpacing: 0.2,
};

export const slide19SubtitleStyle = {
  textAlign: "center" as const,
  color: "#475569",
  marginTop: -4,
  marginBottom: 28,
  fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)",
};

export const slide19GridStyle = {
  width: "100%",
  maxWidth: 1100,
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(220px, 1fr))",
  gap: 20,
};

export const slide19CardStyle = {
  borderRadius: 18,
  background: "rgba(255,255,255,0.92)",
  boxShadow: "0 12px 30px rgba(0,0,0,0.10)",
  border: "1px solid rgba(0,0,0,0.06)",
  padding: "18px 18px 16px",
  display: "grid",
  gridTemplateRows: "auto auto auto",
  alignItems: "start",
  gap: 8,
  minHeight: 160,
};

export const slide19CardIconContainerStyle = {
  fontSize: "clamp(1.6rem, 3.5vw, 2rem)",
  width: 48,
  height: 48,
  display: "grid",
  placeItems: "center",
  borderRadius: 12,
  background:
    "linear-gradient(135deg, rgba(59,130,246,0.12), rgba(16,185,129,0.12))",
  border: "1px solid rgba(15,23,42,0.06)",
};

export const slide19CardTitleStyle = {
  fontWeight: 800,
  fontSize: "clamp(1.0rem, 1.6vw, 1.05rem)",
  color: "#0f172a",
  letterSpacing: 0.2,
};

export const slide19CardBlurbStyle = {
  color: "#334155",
  fontSize: "clamp(0.9rem, 1.4vw, 0.95rem)",
  lineHeight: 1.45,
};

export const slide19BottomHintStyle = {
  marginTop: 24,
  fontSize: "clamp(0.9rem, 1.4vw, 1rem)",
  color: "#475569",
  textAlign: "center" as const,
};

export const slide19ContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, when: "beforeChildren" as const },
  },
};

export const slide19ItemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.2, 0.65, 0.3, 0.9] },
  },
};

export const slide19AmbientOrb1Animation = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 0.5, scale: 1 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8 },
};

export const slide19AmbientOrb2Animation = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 0.45, scale: 1 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay: 0.1 },
};

export const slide19TitleAnimation = {
  initial: { y: -16, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, amount: 0.7 },
  transition: { duration: 0.6, ease: [0.2, 0.65, 0.3, 0.9] },
};

export const slide19SubtitleAnimation = {
  initial: { opacity: 0, y: -8 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.6 },
  transition: { duration: 0.5 },
};

export const slide19GridAnimation = {
  variants: slide19ContainerVariants,
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.3 },
};

export const slide19CardHover = {
  y: -6,
  scale: 1.03,
  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
};

export const slide19CardIconAnimation = {
  "aria-hidden": true,
  animate: { y: [0, -3, 0] },
  transition: {
    duration: 2.4,
    repeat: Infinity,
    ease: [0.2, 0.65, 0.3, 0.9],
  },
};

export const slide19BottomHintAnimation = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, delay: 0.2 },
};

// Styles for Slide 20
export const slide20ContainerStyle = {
  ...slideContainer,
  backgroundColor: "#f8f9fa",
  padding: "40px 48px",
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  gap: 40,
};

export const slide20TitleStyle = {
  ...titleStyle,
  fontSize: "2.8rem",
  color: "#111827",
  marginBottom: 10,
  textAlign: "center" as const,
};

export const slide20RowStyle = {
  display: "flex",
  justifyContent: "center",
  gap: 40,
  flexWrap: "wrap" as const,
  width: "100%",
};

export const slide20Row1Style = {
  ...slide20RowStyle,
  maxWidth: 1000,
};

export const slide20Row2Style = {
  ...slide20RowStyle,
  maxWidth: 700,
  marginTop: 10,
};

export const slide20CardStyle = {
  flex: "1 1 0",
  maxWidth: 280,
  borderRadius: 16,
  background: "#fff",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  justifyContent: "flex-start",
  padding: 24,
  textAlign: "center" as const,
  border: "1px solid rgba(0,0,0,0.06)",
  minHeight: 260,
  margin: "0 auto",
  transition: "all 0.25s ease",
};

export const slide20LogoStyle = {
  width: 110,
  height: 110,
  marginBottom: 16,
  borderRadius: 16,
  objectFit: "contain" as const,
  background: "#ffffff",
  padding: 10,
  boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
};

export const slide20CardTitleStyle = {
  margin: 0,
  color: "#1f2937",
  fontSize: "1.1rem",
  fontWeight: 700,
  letterSpacing: 0.2,
};

export const slide20CardDescriptionStyle = {
  fontSize: "0.92rem",
  marginTop: 8,
  color: "#6b7280",
  lineHeight: 1.45,
};

// Styles and Animations for Slide 21
export const slide21ContainerStyle = {
  ...slideContainer,
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center" as const,
  padding: "40px",
  height: "100%",
};

export const slide21TitleStyle = {
  fontSize: "5rem",
  fontWeight: "bold",
  marginBottom: "20px",
  color: "#0d1b2a",
};

export const slide21SubtitleStyle = {
  fontSize: "2rem",
  fontWeight: 500,
  marginTop: "10px",
  color: "#1b263b",
};

export const slide21TitleAnimation = {
  initial: { opacity: 0, y: -40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1 },
};

export const slide21SubtitleAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay: 0.3 },
};

// Styles and Animations for Slide 22
export const slide22ContainerStyle = {
  ...slideContainer,
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center" as const,
  padding: "32px",
  height: "100%",
  gap: "20px",
  background:
    "radial-gradient(1200px 400px at 10% -10%, #f0f7ff 0%, transparent 60%),radial-gradient(1000px 380px at 120% 110%, #fff9f2 0%, transparent 60%)",
};

export const slide22TitleStyle = {
  fontSize: "2.4rem",
  fontWeight: 800,
  color: "#0f172a",
  marginBottom: 0,
};

export const slide22SubtitleStyle = {
  color: "#475569",
  marginTop: 6,
  fontSize: 16,
};

export const slide22StepChipStyle = {
  padding: "6px 12px",
  borderRadius: 999,
  fontWeight: 800,
  fontSize: 12,
  border: "1px solid rgba(0,0,0,0.06)",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
};

export const slide22StepCardStyle = {
  background: "rgba(255,255,255,0.95)",
  border: "1px solid rgba(0,0,0,0.06)",
  boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
  borderRadius: 12,
  padding: "10px 14px",
  minWidth: 240,
  maxWidth: 520,
};

export const slide22StepCardTitleStyle = {
  fontWeight: 800,
  color: "#0f172a",
  marginBottom: 4,
};

export const slide22StepCardLineStyle = {
  color: "#334155",
  fontSize: 14,
  lineHeight: 1.45,
};

export const slide22ProgressBarContainerStyle = {
  width: 420,
  maxWidth: "86%",
  height: 8,
  borderRadius: 999,
  background: "#e5e7eb",
  overflow: "hidden",
  marginTop: 6,
};

export const slide22ProgressBarStyle = {
  height: "100%",
  background: "linear-gradient(90deg,#ff2e63,#ff9f43)",
};

export const slide22SceneContainerStyle = {
  position: "relative" as const,
  width: 760,
  maxWidth: "95%",
  height: 380,
  borderRadius: 16,
  overflow: "hidden",
  background: "linear-gradient(#f8fafc, #eef2f7)",
  boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
  border: "1px solid rgba(0,0,0,0.06)",
};

export const slide22SceneBackWallStyle = {
  position: "absolute" as const,
  inset: 0,
  background:
    "linear-gradient(180deg, rgba(148,163,184,0.08), transparent 40%), repeating-linear-gradient(90deg, rgba(30,41,59,0.05) 0 1px, transparent 1px 64px)",
};

export const slide22SceneCounterStyle = {
  position: "absolute" as const,
  left: 0,
  right: 0,
  bottom: 0,
  height: 120,
  background: "linear-gradient(#e2e8f0,#cbd5e1)",
  borderTop: "1px solid rgba(0,0,0,0.06)",
};

export const slide22StoveStyle = {
  position: "absolute" as const,
  bottom: 120,
  left: "50%",
  transform: "translateX(-50%)",
  width: 240,
  height: 28,
  borderRadius: 8,
  background: "#475569",
  boxShadow: "inset 0 0 12px rgba(0,0,0,0.25)",
};

export const slide22StoveGlowStyle = {
  position: "absolute" as const,
  bottom: 120,
  left: "50%",
  transform: "translateX(-50%)",
  width: 170,
  height: 10,
  borderRadius: 999,
  background:
    "radial-gradient(closest-side, rgba(255,159,67,0.9), rgba(255,46,99,0.2), transparent)",
  filter: "blur(6px)",
};

export const slide22PotStyle = {
  position: "absolute" as const,
  left: "50%",
  bottom: 140,
  transform: "translateX(-50%)",
  width: 120,
  height: 70,
  borderRadius: 16,
  background: "linear-gradient(180deg,#64748b,#475569)",
  boxShadow: "0 12px 20px rgba(0,0,0,0.22)",
  border: "1px solid rgba(255,255,255,0.2)",
};

export const slide22PotLidStyle = {
  position: "absolute" as const,
  left: "50%",
  bottom: 210,
  transform: "translateX(-50%)",
  width: 130,
  height: 12,
  borderRadius: 999,
  background: "linear-gradient(#94a3b8,#64748b)",
  boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
};

export const slide22SteamContainerStyle = {
  position: "absolute" as const,
  left: "50%",
  bottom: 220,
  transform: "translateX(-50%)",
  width: 160,
  height: 140,
  pointerEvents: "none" as const,
  opacity: 0,
};

export const slide22SteamBubbleStyle = (
  left: number,
  bottom: number,
  width: number,
  height: number
) => ({
  position: "absolute" as const,
  left,
  bottom,
  width,
  height,
  borderRadius: 999,
  background:
    "radial-gradient(circle, rgba(255,255,255,0.85), transparent 60%)",
  filter: "blur(1px)",
});

export const slide22ChefStyle = {
  position: "absolute" as const,
  bottom: 34,
  left: "50%",
  transform: "translateX(-50%)",
  fontSize: 44,
  textShadow: "0 4px 10px rgba(0,0,0,0.25)",
};

export const slide22IngredientsStyle = {
  position: "absolute" as const,
  top: 34,
  left: 24,
  fontSize: 34,
  opacity: 0,
  filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.12))",
};

export const slide22DecisionBubbleStyle = {
  position: "absolute" as const,
  top: 40,
  right: 30,
  padding: "10px 14px",
  borderRadius: 12,
  background: "rgba(255,255,255,0.95)",
  color: "#0f172a",
  fontSize: 14,
  boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
  border: "1px solid rgba(0,0,0,0.06)",
  opacity: 0,
  zIndex: 4,
};

export const slide22DecisionBubbleTitleStyle = {
  fontWeight: 800,
  marginBottom: 4,
};

export const slide22DecisionBubbleLineStyle = {
  fontSize: 12,
  color: "#475569",
};

export const slide22DishStyle = {
  position: "absolute" as const,
  bottom: 150,
  left: "50%",
  transform: "translateX(-50%)",
  fontSize: 34,
  opacity: 0,
  textShadow: "0 4px 8px rgba(0,0,0,0.12)",
};

export const slide22SvgOverlayStyle = {
  position: "absolute" as const,
  inset: 0,
  pointerEvents: "none" as const,
};

export const slide22PathStyle = (stroke: string) => ({
  fill: "none",
  stroke,
  strokeWidth: 3,
  strokeDasharray: "6 6",
});

export const slide22BottomHintStyle = {
  fontSize: 16,
  maxWidth: 760,
  color: "#334155",
  lineHeight: 1.5,
  marginTop: 6,
};

export const EASE_22 = [0.2, 0.8, 0.2, 1];

export const slide22StepChipAnimation = (active: boolean) => ({
  initial: false,
  animate: {
    background: active
      ? "linear-gradient(90deg,#ff2e63,#ff9f43)"
      : "rgba(255,255,255,0.9)",
    color: active ? "#fff" : "#0f172a",
    scale: active ? 1.04 : 1,
    boxShadow: active
      ? "0 10px 20px rgba(255,46,99,0.25)"
      : "0 4px 12px rgba(0,0,0,0.08)",
  },
  transition: { duration: 0.35, ease: EASE_22 },
});

export const slide22StepCardAnimation = {
  initial: { y: 12, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -8, opacity: 0 },
  transition: { duration: 0.35, ease: EASE_22 },
};

export const slide22TitleAnimation = {
  initial: { opacity: 0, y: -18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE_22 },
};

export const slide22SubtitleAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { delay: 0.2, duration: 0.6 },
};

export const slide22ProgressBarAnimation = (step: number) => ({
  initial: { width: "0%" },
  animate: { width: step === 0 ? "33%" : step === 1 ? "66%" : "100%" },
  transition: { duration: 0.6, ease: EASE_22 },
});

export const slide22SceneContainerAnimation = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE_22 },
};

export const slide22SteamBubble1Animation = {
  animate: { y: [-4, -18, -4], opacity: [0.6, 0.2, 0.6] },
  transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
};

export const slide22SteamBubble2Animation = {
  animate: { y: [-6, -22, -6], opacity: [0.6, 0.2, 0.6] },
  transition: {
    duration: 3.2,
    repeat: Infinity,
    ease: "easeInOut",
    delay: 0.2,
  },
};

export const slide22SteamBubble3Animation = {
  animate: { y: [-5, -20, -5], opacity: [0.6, 0.2, 0.6] },
  transition: {
    duration: 2.6,
    repeat: Infinity,
    ease: "easeInOut",
    delay: 0.35,
  },
};

export const slide22Path1Animation = {
  d: "M 120 80 C 260 100 500 80 640 100",
  initial: { pathLength: 0, opacity: 0.3 },
  animate: { pathLength: 1, opacity: 0.9 },
  transition: {
    duration: 1.2,
    ease: "easeInOut",
    repeat: Infinity,
    repeatType: "mirror" as const,
  },
};

export const slide22Path2Animation = {
  d: "M 640 100 C 520 180 420 230 380 260",
  initial: { pathLength: 0, opacity: 0.3 },
  animate: { pathLength: 1, opacity: 0.9 },
  transition: {
    duration: 1.2,
    ease: "easeInOut",
    repeat: Infinity,
    repeatType: "mirror" as const,
    delay: 0.4,
  },
};

export const slide22BottomHintAnimation = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE_22 },
};

// Styles and Animations for Slide 23
export const slide23ContainerStyle = {
  ...slideContainer,
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  textAlign: "center" as const,
  padding: "32px",
  gap: "22px",
  height: "100%",
  background:
    "radial-gradient(1200px 400px at 10% -10%, #f0f7ff 0%, transparent 60%),radial-gradient(1000px 380px at 120% 110%, #fff9f2 0%, transparent 60%)",
};

export const slide23TitleStyle = {
  fontSize: "2.4rem",
  fontWeight: 800,
  color: "#0f172a",
  margin: 0,
};

export const slide23SubtitleStyle = {
  color: "#475569",
  marginTop: 4,
  fontSize: 16,
  maxWidth: 840,
};

export const slide23StepChipStyle = {
  padding: "6px 12px",
  borderRadius: 999,
  fontWeight: 800,
  fontSize: 12,
  border: "1px solid rgba(0,0,0,0.06)",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
};

export const slide23ProgressBarContainerStyle = {
  width: 460,
  maxWidth: "90%",
  height: 8,
  borderRadius: 999,
  background: "#e5e7eb",
  overflow: "hidden",
};

export const slide23ProgressBarStyle = {
  height: "100%",
  background: "linear-gradient(90deg,#ff2e63,#ff9f43)",
};

export const slide23SceneContainerStyle = {
  position: "relative" as const,
  width: "min(980px, 95vw)",
  minHeight: 260,
  padding: "56px 24px 72px",
  borderRadius: 16,
  background: "linear-gradient(#f8fafc,#eef2f7)",
  boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
  border: "1px solid rgba(0,0,0,0.06)",
  overflow: "hidden",
};

export const slide23CardsRowStyle = {
  display: "flex",
  flexWrap: "wrap" as const,
  justifyContent: "space-between",
  gap: 16,
  alignItems: "stretch",
};

export const slide23CardStyle = {
  flex: "1 1 200px",
  minWidth: 200,
  maxWidth: 220,
  borderRadius: 14,
  background: "#ffffff",
  border: "1px solid rgba(0,0,0,0.06)",
  padding: 14,
  textAlign: "center" as const,
  position: "relative" as const,
};

export const slide23CardGlowStyle = {
  position: "absolute" as const,
  inset: -6,
  borderRadius: 16,
  background:
    "radial-gradient(circle, rgba(255,46,99,0.18), transparent 70%)",
  pointerEvents: "none" as const,
};

export const slide23CardEmojiStyle = {
  fontSize: 28,
};

export const slide23CardLabelStyle = {
  fontWeight: 800,
  marginTop: 6,
  color: "#0f172a",
};

export const slide23CardCaptionStyle = {
  fontSize: 13,
  color: "#334155",
  marginTop: 6,
};

export const slide23SvgOverlayStyle = {
  position: "absolute" as const,
  left: 12,
  right: 12,
  top: 24,
  height: 80,
  pointerEvents: "none" as const,
  opacity: 0.95,
};

export const slide23PathStyle = (stroke: string) => ({
  fill: "none",
  stroke,
  strokeWidth: 3,
  strokeDasharray: "6 6",
});

export const slide23RobotStyle = {
  position: "absolute" as const,
  top: 8,
  left: 0,
  fontSize: 32,
  textShadow: "0 4px 8px rgba(0,0,0,0.15)",
  zIndex: 3,
};

export const slide23ExamplePanelContainerStyle = {
  position: "absolute" as const,
  left: 16,
  right: 16,
  bottom: 12,
  display: "flex",
  justifyContent: "center",
};

export const slide23ExamplePanelStyle = {
  background: "rgba(17,24,39,0.9)",
  color: "#e5e7eb",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 12,
  padding: "12px 14px",
  minWidth: 300,
  maxWidth: 740,
  width: "90%",
  boxShadow: "0 12px 24px rgba(0,0,0,0.25)",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  fontSize: 13.5,
  lineHeight: 1.5,
  textAlign: "left" as const,
  position: "relative" as const,
};

export const slide23ExamplePanelHeaderStyle = {
  position: "absolute" as const,
  top: 8,
  right: 12,
  fontSize: 11,
  opacity: 0.7,
};

export const slide23ExamplePanelPreStyle = {
  margin: 0,
  whiteSpace: "pre-wrap" as const,
};

export const slide23TypingCaretStyle = {
  opacity: 0.8,
};

export const EASE_23 = [0.2, 0.8, 0.2, 1] as const;

export const slide23TitleAnimation = {
  initial: { opacity: 0, y: -18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

export const slide23SubtitleAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { delay: 0.2, duration: 0.6 },
};

export const slide23StepChipAnimation = (active: boolean) => ({
  initial: false,
  animate: {
    background: active
      ? "linear-gradient(90deg,#ff2e63,#ff9f43)"
      : "rgba(255,255,255,0.95)",
    color: active ? "#fff" : "#0f172a",
    scale: active ? 1.05 : 1,
    boxShadow: active
      ? "0 10px 20px rgba(255,46,99,0.25)"
      : "0 6px 14px rgba(0,0,0,0.08)",
  },
  transition: { duration: 0.3, ease: EASE_23 },
});

export const slide23ProgressBarAnimation = (activeIdx: number) => ({
  key: activeIdx,
  initial: { width: "0%" },
  animate: { width: `${((activeIdx + 1) / 4) * 100}%` },
  transition: { duration: 0.6, ease: EASE_23 },
});

export const slide23CardAnimation = (active: boolean) => ({
  initial: false,
  animate: {
    y: active ? -6 : 0,
    scale: active ? 1.05 : 1,
    boxShadow: active
      ? "0 16px 36px rgba(255,46,99,0.18)"
      : "0 10px 24px rgba(0,0,0,0.08)",
    borderColor: active ? "rgba(255,46,99,0.35)" : "rgba(0,0,0,0.06)",
  },
  transition: { duration: 0.4, ease: EASE_23 },
});

export const slide23CardGlowAnimation = (active: boolean) => ({
  animate: active ? { opacity: [0.3, 0.12, 0.3], scale: [1, 1.04, 1] } : { opacity: 0 },
  transition: {
    duration: 1.6,
    repeat: active ? Infinity : 0,
    ease: "easeInOut",
  },
});

export const slide23PathAnimation = (i: number, activeIdx: number) => ({
  key: i,
  d: `M ${100 + i * 280} 60 C ${170 + i * 280} 20, ${
    230 + i * 280
  } 100, ${300 + i * 280} 60`,
  fill: "none",
  stroke: i < activeIdx ? "#ff9f43" : "#e2e8f0",
  strokeWidth: 3,
  strokeDasharray: "6 6",
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
  transition: { duration: 0.9, ease: "easeInOut" },
});

export const slide23ExamplePanelAnimation = {
  key: "activeIdx",
  initial: { y: 10, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -6, opacity: 0 },
  transition: { duration: 0.35, ease: "easeOut" },
};

// Styles and Animations for Slide 24
export const slide24ContainerStyle = {
  ...slideContainer,
  padding: "40px",
  backgroundColor: "#f9fafb",
};

export const slide24GridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
  gap: "2rem",
  width: "100%",
};

export const slide24CardStyle = {
  backgroundColor: "#ffffff",
  borderRadius: "12px",
  padding: "24px",
  boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
  transition: "transform 0.2s",
  "&:hover": {
    transform: "translateY(-5px)",
  },
};

export const slide24CardHeaderStyle = {
  display: "flex",
  alignItems: "center",
  marginBottom: "16px",
};

export const slide24IconStyle = {
  width: "48px",
  height: "48px",
  marginRight: "16px",
};

export const slide24CardTitleStyle = {
  fontSize: "1.25rem",
  fontWeight: 600,
  color: "#1f2937",
};

export const slide24CardDescriptionStyle = {
  fontSize: "1rem",
  lineHeight: 1.6,
  color: "#4b5563",
};

export const EASE_24 = [0.2, 0.8, 0.2, 1] as const;

export const slide24TitleAnimation = {
  initial: { opacity: 0, y: -18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export const slide24SubtitleAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { delay: 0.2, duration: 0.6 },
};

export const slide24StepChipAnimation = (active: boolean) => ({
  initial: false,
  animate: {
    background: active
      ? "linear-gradient(90deg,#ff2e63,#ff9f43)"
      : "rgba(255,255,255,0.95)",
    color: active ? "#fff" : "#0f172a",
    scale: active ? 1.05 : 1,
    boxShadow: active
      ? "0 10px 20px rgba(255,46,99,0.25)"
      : "0 6px 14px rgba(0,0,0,0.08)",
  },
  transition: { duration: 0.3, ease: EASE_24 },
});

export const slide24CardAnimation = (active: boolean) => ({
  initial: false,
  animate: {
    y: active ? -6 : 0,
    scale: active ? 1.05 : 1,
    boxShadow: active
      ? "0 16px 36px rgba(255,46,99,0.18)"
      : "0 10px 24px rgba(0,0,0,0.08)",
    borderColor: active ? "rgba(255,46,99,0.35)" : "rgba(0,0,0,0.06)",
  },
  transition: { duration: 0.4, ease: EASE_24 },
});

export const slide24CardGlowAnimation = (active: boolean) => ({
  animate: active
    ? { opacity: [0.3, 0.12, 0.3], scale: [1, 1.04, 1] }
    : { opacity: 0 },
  transition: {
    duration: 1.6,
    repeat: active ? Infinity : 0,
    ease: "easeInOut",
  },
});

export const slide24PathAnimation = (i: number, activeIdx: number) => ({
  key: i,
  d: `M ${100 + i * 280} 60 C ${170 + i * 280} 20, ${
    230 + i * 280
  } 100, ${300 + i * 280} 60`,
  fill: "none",
  stroke: i < activeIdx ? "#ff9f43" : "#e2e8f0",
  strokeWidth: 3,
  strokeDasharray: "6 6",
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
  transition: { duration: 0.9, ease: "easeInOut" },
});

export const slide24ExamplePanelAnimation = {
  key: "activeIdx",
  initial: { y: 10, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -6, opacity: 0 },
  transition: { duration: 0.35, ease: "easeOut" },
};

// Styles and Animations for Slide 25
export const slide25ContainerStyle = {
  ...slideContainer,
  background:
    "radial-gradient(at 20% 80%, #213547, transparent 50%), radial-gradient(at 80% 20%, #42d3922e, transparent 50%), #1a1a1a",
};

export const slide25FlexContainer = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  padding: "40px",
  gap: "32px",
};

export const slide25LeftContainer = {
  flex: "1 1 50%",
  display: "flex",
  flexDirection: "column" as const,
  gap: "16px",
};

export const slide25RightContainer = {
  flex: "1 1 50%",
};

export const slide25Title = {
  fontSize: "2.5rem",
  fontWeight: "bold",
  color: "white",
  marginBottom: "1rem",
};

export const slide25Body = {
  fontSize: "1.125rem",
  color: "#a6a6a6",
  marginBottom: "1.5rem",
  maxWidth: "500px",
};

export const slide25Button = {
  padding: "12px 24px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
  fontSize: "1rem",
  fontWeight: "bold",
  color: "white",
  background: "linear-gradient(90deg, #1a73e8, #34a853)",
};

export const slide25LogoContainer = {
  display: "flex",
  flexWrap: "wrap" as const,
  gap: "24px",
  marginTop: "24px",
  alignItems: "center",
};

export const slide25Logo = {
  height: "40px",
  opacity: 0.7,
  transition: "opacity 0.2s",
  "&:hover": {
    opacity: 1,
  },
};

export const slide25Card = {
  background: "rgba(255, 255, 255, 0.05)",
  borderRadius: "16px",
  padding: "24px",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  color: "white",
};

export const slide25Form = {
  display: "flex",
  flexDirection: "column" as const,
  gap: "16px",
};

export const slide25Input = {
  backgroundColor: "rgba(255, 255, 255, 0.1)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  borderRadius: "8px",
  padding: "12px",
  color: "white",
  fontSize: "1rem",
};

export const slide25Textarea = {
  backgroundColor: "rgba(255, 255, 255, 0.1)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  borderRadius: "8px",
  padding: "12px",
  color: "white",
  fontSize: "1rem",
  minHeight: "100px",
};

export const slide25SubmitButton = {
  backgroundColor: "#3b82f6",
  color: "white",
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
  fontSize: "1rem",
  fontWeight: "bold",
  transition: "background-color 0.2s",
  "&:hover": {
    backgroundColor: "#2563eb",
  },
};

export const slide25ContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, when: "beforeChildren" as const },
  },
};

export const slide25ItemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.2, 0.65, 0.3, 0.9] },
  },
};

export const slide25AmbientOrb1Animation = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 0.5, scale: 1 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8 },
};

export const slide25AmbientOrb2Animation = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 0.45, scale: 1 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay: 0.1 },
};

export const slide25TitleAnimation = {
  initial: { y: -16, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, amount: 0.7 },
  transition: { duration: 0.6, ease: [0.2, 0.65, 0.3, 0.9] },
};

export const slide25SubtitleAnimation = {
  initial: { opacity: 0, y: -8 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.6 },
  transition: { duration: 0.5 },
};

export const slide25GridAnimation = {
  variants: slide25ContainerVariants,
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.3 },
};

export const slide25CardHover = {
  y: -6,
  scale: 1.03,
  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
};

export const slide25CardIconAnimation = {
  "aria-hidden": true,
  animate: { y: [0, -3, 0] },
  transition: {
    duration: 2.4,
    repeat: Infinity,
    ease: [0.2, 0.65, 0.3, 0.9],
  },
};

export const slide25BottomHintAnimation = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, delay: 0.2 },
};

// Styles and Animations for Slide 26
export const slide26ContainerStyle = {
  ...slideContainer,
  background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
  padding: "40px 60px",
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  justifyContent: "center",
};

export const slide26TitleStyle = {
  ...titleStyle,
  color: "#0c4a6e",
  marginBottom: "1rem",
};

export const slide26SubtitleStyle = {
  ...cardTextStyle,
  color: "#374151",
  marginBottom: "2rem",
  maxWidth: "700px",
  textAlign: "center" as const,
};

export const slide26GridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "40px",
  width: "100%",
  maxWidth: "1000px",
};

export const slide26FeatureCardStyle = {
  background: "rgba(255, 255, 255, 0.7)",
  borderRadius: "12px",
  padding: "24px",
  textAlign: "center" as const,
  boxShadow: "0 8px 16px rgba(0, 0, 0, 0.05)",
  border: "1px solid rgba(255, 255, 255, 0.3)",
  backdropFilter: "blur(10px)",
};

export const slide26IconContainerStyle = {
  width: "64px",
  height: "64px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto 16px",
  fontSize: "32px",
  color: "#fff",
};

export const slide26FeatureTitleStyle = {
  fontSize: "1.25rem",
  fontWeight: 600,
  color: "#1e3a8a",
  marginBottom: "8px",
};

export const slide26FeatureDescriptionStyle = {
  fontSize: "1rem",
  color: "#475569",
  lineHeight: 1.6,
};

export const slide26ContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const slide26ItemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export const slide26IconVariants = {
  hidden: { scale: 0 },
  show: { scale: 1, transition: { type: "spring", stiffness: 300, damping: 20 } },
};

// Styles and Animations for Slide 27
export const slide27ContainerStyle = {
  ...slideContainer,
  background:
    "linear-gradient(to right, rgb(219, 213, 245), rgb(243, 232, 255), rgb(233, 213, 255))",
};

export const slide27ContentContainerStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  maxWidth: 1100,
  margin: "0 auto",
  padding: "0 40px",
};

export const slide27TextContainerStyle = {
  flex: 1,
  paddingRight: "40px",
  maxWidth: "50%",
};

export const slide27TitleStyle = {
  fontSize: "3rem",
  fontWeight: 800,
  color: "#4c1d95",
  marginBottom: "1rem",
};

export const slide27DescriptionStyle = {
  fontSize: "1.125rem",
  color: "#5b21b6",
  lineHeight: 1.6,
  marginBottom: "2rem",
};

export const slide27ButtonStyle = {
  backgroundColor: "#8b5cf6",
  color: "white",
  padding: "12px 24px",
  borderRadius: "9999px",
  fontWeight: "bold",
  textDecoration: "none",
  display: "inline-block",
  transition: "background-color 0.3s ease",
};

export const slide27ImageContainerStyle = {
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

export const slide27ImageStyle = {
  maxWidth: "100%",
  maxHeight: "400px",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
};

export const slide27ContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

export const slide27TextVariants = {
  hidden: { x: -50, opacity: 0 },
  show: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export const slide27ImageVariants = {
  hidden: { x: 50, opacity: 0 },
  show: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

// Styles and Animations for Slide 28
export const slide28ContainerStyle = {
  ...slideContainer,
  background: "linear-gradient(to right, #6EE7B7, #3B82F6, #9333EA)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column" as const,
};

export const slide28TitleStyle = {
  ...titleStyle,
  color: "#fff",
  fontSize: "3rem",
  textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
  marginBottom: "1rem",
};

export const slide28SubtitleStyle = {
  ...cardTextStyle,
  color: "#f0f9ff",
  fontSize: "1.25rem",
  marginBottom: "2rem",
  maxWidth: "600px",
  textAlign: "center" as const,
};

export const slide28InputContainerStyle = {
  display: "flex",
  gap: "1rem",
  alignItems: "center",
};

export const slide28InputStyle = {
  padding: "12px 16px",
  fontSize: "1rem",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  width: "300px",
  outline: "none",
};

export const slide28ButtonStyle = {
  backgroundColor: "#fff",
  color: "#3b82f6",
  fontWeight: "bold",
  padding: "12px 24px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
  transition: "all 0.2s ease-in-out",
};

export const slide28ContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export const slide28TitleVariants = {
  hidden: { y: -50, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export const slide28SubtitleVariants = {
  hidden: { y: 50, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export const slide28FormVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

// Styles for Slide 29
export const slide29ContainerStyle = {
  ...slideContainer,
  background: "linear-gradient(to right, #1f2937, #111827)",
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  padding: "40px",
};

export const slide29TitleStyle = {
  ...titleStyle,
  color: "white",
  marginBottom: "2rem",
  fontSize: "3rem",
};

export const slide29GridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "2rem",
  width: "100%",
  maxWidth: "1000px",
};

export const slide29CardStyle = {
  background: "rgba(255, 255, 255, 0.1)",
  padding: "24px",
  borderRadius: "16px",
  textAlign: "center" as const,
  border: "1px solid rgba(255, 255, 255, 0.2)",
};

export const slide29CardIconStyle = {
  fontSize: "2.5rem",
  marginBottom: "1rem",
  color: "#93c5fd",
};

export const slide29CardTitleStyle = {
  fontSize: "1.25rem",
  fontWeight: "bold",
  marginBottom: "0.5rem",
};

export const slide29CardDescriptionStyle = {
  fontSize: "1rem",
  color: "#d1d5db",
};

// Styles for Slide 30
export const slide30ContainerStyle = {
  ...slideContainer,
  background:
    "linear-gradient(135deg, rgb(255, 221, 221) 0%, rgb(210, 231, 250) 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "2rem",
};

export const slide30InnerContainerStyle = {
  maxWidth: "800px",
  textAlign: "center" as const,
  padding: "3rem",
  backgroundColor: "rgba(255, 255, 255, 0.8)",
  borderRadius: "16px",
  boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
  backdropFilter: "blur(4px)",
};

export const slide30TitleStyle = {
  fontSize: "3rem",
  fontWeight: "bold",
  color: "#1e3a8a",
  marginBottom: "1.5rem",
};

export const slide30SubtitleStyle = {
  fontSize: "1.25rem",
  color: "#374151",
  marginBottom: "2rem",
};

export const slide30CtaButtonStyle = {
  display: "inline-block",
  padding: "1rem 2rem",
  backgroundColor: "#2563eb",
  color: "white",
  borderRadius: "9999px",
  textDecoration: "none",
  fontWeight: "bold",
  transition: "background-color 0.3s ease",
};

// Styles for Slide 31
export const slide31ContainerStyle = {
  ...slideContainer,
  background:
    "linear-gradient(to bottom right, rgb(219, 234, 254), rgb(254, 226, 226))",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "center",
  alignItems: "center",
  padding: "2rem",
};

export const slide31TitleStyle = {
  fontSize: "2.5rem",
  fontWeight: "bold",
  color: "#1e3a8a",
  marginBottom: "1rem",
};

export const slide31SubtitleStyle = {
  fontSize: "1.25rem",
  color: "#4b5563",
  marginBottom: "2rem",
  textAlign: "center" as const,
  maxWidth: "600px",
};

export const slide31FormStyle = {
  width: "100%",
  maxWidth: "500px",
  display: "flex",
  flexDirection: "column" as const,
  gap: "1.5rem",
};

export const slide31InputStyle = {
  padding: "1rem",
  fontSize: "1rem",
  borderRadius: "0.5rem",
  border: "1px solid #d1d5db",
};

export const slide31TextareaStyle = {
  padding: "1rem",
  fontSize: "1rem",
  borderRadius: "0.5rem",
  border: "1px solid #d1d5db",
  height: "150px",
  resize: "vertical" as const,
};

export const slide31ButtonStyle = {
  padding: "1rem",
  fontSize: "1rem",
  fontWeight: "bold",
  color: "white",
  backgroundColor: "#2563eb",
  borderRadius: "0.5rem",
  border: "none",
  cursor: "pointer",
  transition: "background-color 0.3s",
};
