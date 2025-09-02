import { motion } from "framer-motion";
import { useState } from "react";
import { slideContainer } from "../../styles/slideStyles";
import {
  Slide3Segment,
  slide3ComputeLabelStyle,
  slide3ConnectorLineStyle,
  slide3EnergyLabelStyle,
  slide3MainTimelineBarStyle,
  slide3MarkerContainerStyle,
  slide3MarkersContainerStyle,
  slide3MarkerTitleStyle,
  slide3SegmentComputeStyle,
  slide3SegmentEnergyStyle,
  slide3SegmentSkillStyle,
  slide3SegmentTradeStyle,
  slide3SkillLabelStyle,
  slide3TimelineContainerStyle,
  slide3TitleStyle,
  slide3TradeLabelStyle,
  slide3YearCircleStyle,
  slide3YearLabelEndStyle,
  slide3YearLabelStartStyle,
  slide3MarkersContainerVariants,
  slide3MarkerVariants,
  slide3TimelineBarAnimation,
} from "../../styles/slideSpecificStyles";

interface Marker {
  x: number; // position along bar (0–100)
  year: string;
  title: string;
  align: "top" | "bottom";
  segment: Slide3Segment;
}

const markers: Marker[] = [
  {
    x: 12,
    year: "1800s",
    title: "Water Textiles\n& Iron",
    align: "top",
    segment: "energy",
  },
  {
    x: 28,
    year: "1900s",
    title: "Steam,\nRailway & Steel",
    align: "bottom",
    segment: "energy",
  },
  {
    x: 48,
    year: "1920s",
    title: "Electricity,\nChemicals & Cars",
    align: "top",
    segment: "trade",
  },
  {
    x: 67,
    year: "1980s",
    title: "Oil,\nElectronics & Aviation",
    align: "bottom",
    segment: "trade",
  },
  {
    x: 82,
    year: "2010s",
    title: "Software,\nInternet & Social Media",
    align: "top",
    segment: "compute",
  },
  {
    x: 93,
    year: "2020s",
    title: "AI & Robots",
    align: "bottom",
    segment: "skill",
  },
];

export default function Slide3() {
  const [hoveredSegment, setHoveredSegment] = useState<Slide3Segment | null>(
    null
  );

  return (
    <div style={slideContainer}>
      {/* Title */}
      <h1 style={slide3TitleStyle}>Technology Era: 1700s → 2020s</h1>

      {/* Timeline Container */}
      <div style={slide3TimelineContainerStyle}>
        {/* Year Labels on the bar */}
        <div style={slide3YearLabelStartStyle}>1700</div>
        <div style={slide3YearLabelEndStyle}>2020</div>

        {/* Main Timeline Bar */}
        <motion.div
          {...slide3TimelineBarAnimation}
          style={slide3MainTimelineBarStyle}
        >
          {/* Segments */}
          <div style={slide3SegmentEnergyStyle(hoveredSegment === "energy")} />
          <div style={slide3SegmentTradeStyle(hoveredSegment === "trade")} />
          <div
            style={slide3SegmentComputeStyle(hoveredSegment === "compute")}
          />
          <div style={slide3SegmentSkillStyle(hoveredSegment === "skill")} />
        </motion.div>

        {/* Segment Labels */}
        <div style={slide3EnergyLabelStyle}>Energy</div>
        <div style={slide3TradeLabelStyle}>Trade</div>
        {/* Moved BELOW the blue bar for clarity */}
        <div style={slide3ComputeLabelStyle}>Compute &amp; Comms</div>
        <div style={slide3SkillLabelStyle}>Skill</div>

        {/* Markers */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={slide3MarkersContainerVariants}
          style={slide3MarkersContainerStyle}
        >
          {markers.map((m, i) => (
            <motion.div
              key={i}
              variants={slide3MarkerVariants}
              style={slide3MarkerContainerStyle(m.x)}
              onMouseEnter={() => setHoveredSegment(m.segment)}
              onMouseLeave={() => setHoveredSegment(null)}
              aria-label={`${m.year}: ${m.title.replace("\n", " ")}`}
            >
              {/* Connector Line */}
              <div
                style={slide3ConnectorLineStyle(
                  m.align,
                  hoveredSegment === m.segment,
                  m.segment
                )}
              />

              {/* Year Circle */}
              <div
                style={slide3YearCircleStyle(
                  m.align,
                  hoveredSegment === m.segment,
                  m.segment
                )}
              >
                {m.year}
              </div>

              {/* Title (outside the circle) */}
              <div style={slide3MarkerTitleStyle(m.align)}>{m.title}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
