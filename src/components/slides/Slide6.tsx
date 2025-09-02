import React from "react";
import { motion } from "framer-motion";
import {
  slide6RoleAnimation,
  slide6SectionAnimation,
  slide6SectionFooterAnimation,
  slide6TitleAnimation,
  slide6TitleUnderlineAnimation,
  slide6ContainerStyle,
  slide6DecorativeBgStyle,
  slide6LeftColumnStyle,
  slide6MainContentContainerStyle,
  slide6RoleDescStyle,
  slide6RoleIconStyle,
  slide6RoleStyle,
  slide6RoleTitleStyle,
  slide6SectionContentShimmerStyle,
  slide6SectionContentStyle,
  slide6SectionFooterStyle,
  slide6SectionHeaderStyle,
  slide6SectionStyle,
  slide6SectionTitleStyle,
  slide6TitleStyle,
  slide6TitleUnderlineStyle,
} from "../../styles/slideSpecificStyles";

// ================= Icons (self-contained) =================
const DataEngineerIcon: React.FC = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#0070c0"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
  </svg>
);

const DataScientistIcon: React.FC = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#0070c0"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="2" />
    <path d="M12 2v2m0 16v2m-9-9h2m16 0h2M5.64 5.64l1.41 1.41m10.3 10.3l1.41 1.41M5.64 18.36l1.41-1.41m10.3-10.3l1.41-1.41" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" />
  </svg>
);

const AIEngineerIcon: React.FC = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#0070c0"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <text x="6" y="12" fontFamily="monospace" fontSize="6" fill="#0070c0">
      1010
    </text>
    <text x="6" y="18" fontFamily="monospace" fontSize="6" fill="#0070c0">
      1010
    </text>
  </svg>
);

const DeveloperIcon: React.FC = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#0070c0"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <path d="M8 21h8" />
    <path d="M12 17v4" />
    <polyline points="7 8 9 10 7 12" />
    <polyline points="17 8 15 10 17 12" />
  </svg>
);

const TechLeadIcon: React.FC = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#0070c0"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M8 5l-3 3 3 3" />
    <path d="M16 5l3 3-3 3" />
    <path d="M12 2v20" />
  </svg>
);

const ArchitectIcon: React.FC = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#0070c0"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 9l10 6 10-6-10-6-10 6z" />
    <path d="M2 15l10 6 10-6" />
    <path d="M2 9v6" />
    <path d="M22 9v6" />
    <path d="M12 3v18" />
  </svg>
);

const PractitionerIcon: React.FC = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#0070c0"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" />
    <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" />
    <path d="M12 12v8" />
    <path d="M10 14h4" />
    <path d="M8 16h8" />
    <path d="M6 18h12" />
  </svg>
);

// ================= Role =================
interface RoleProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay?: number;
}
const Role: React.FC<RoleProps> = ({ icon, title, desc, delay = 0 }) => (
  <motion.div {...slide6RoleAnimation(delay)} style={slide6RoleStyle}>
    <div style={slide6RoleIconStyle}>{icon}</div>
    <h3 style={slide6RoleTitleStyle}>{title}</h3>
    <p style={slide6RoleDescStyle}>{desc}</p>
  </motion.div>
);

// ================= Section Card =================
interface SectionProps {
  title: string;
  caption: string; // e.g., "≈ 1% of your staff"
  delay?: number;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({
  title,
  caption,
  delay = 0,
  children,
}) => (
  <motion.div {...slide6SectionAnimation(delay)} style={slide6SectionStyle}>
    <motion.div style={slide6SectionHeaderStyle}>
      <h3 style={slide6SectionTitleStyle}>{title}</h3>
    </motion.div>
    <div style={slide6SectionContentStyle}>
      <div style={slide6SectionContentShimmerStyle} />
      {children}
    </div>
    <motion.div
      {...slide6SectionFooterAnimation}
      style={slide6SectionFooterStyle}
    >
      {caption}
    </motion.div>
  </motion.div>
);

// ================= Slide =================
const Slide6: React.FC = () => {
  return (
    <motion.div className="slide-container" style={slide6ContainerStyle}>
      <motion.h2 {...slide6TitleAnimation} style={slide6TitleStyle}>
        Who uses AI?
        <motion.div
          style={slide6TitleUnderlineStyle}
          {...slide6TitleUnderlineAnimation}
        />
      </motion.h2>

      {/* Main content container with padding */}
      <div style={slide6MainContentContainerStyle}>
        {/* LEFT COLUMN */}
        <div style={slide6LeftColumnStyle}>
          <Section title="Build AI" caption="≈ 1% of your staff" delay={0.1}>
            <Role
              icon={<DataEngineerIcon />}
              title="DATA ENGINEER"
              desc="Prepares data for AI & analytics"
            />
            <Role
              icon={<DataScientistIcon />}
              title="DATA SCIENTIST"
              desc="Creates trusted, accurate models"
            />
            <Role
              icon={<AIEngineerIcon />}
              title="AI ENGINEER"
              desc="Ships apps using foundation models"
            />
          </Section>

          <Section title="Build with AI" caption="≈ 10% of your staff" delay={0.5}>
            <Role
              icon={<DeveloperIcon />}
              title="AI DEVELOPER"
              desc="Uses AI tools to code faster"
            />
            <Role
              icon={<TechLeadIcon />}
              title="TECH LEAD"
              desc="Guides teams with AI reviews"
            />
            <Role
              icon={<ArchitectIcon />}
              title="ARCHITECT"
              desc="Designs AI-first architectures"
            />
          </Section>
        </div>

        {/* RIGHT COLUMN */}
        <Section title="Use AI for work" caption="≈ 100% of your staff" delay={0.9}>
          <Role
            icon={<PractitionerIcon />}
            title="AI PRACTITIONER"
            desc="Applies AI daily to boost productivity & outcomes."
          />
        </Section>
      </div>

      {/* Decorative elements */}
      <div style={slide6DecorativeBgStyle} />
    </motion.div>
  );
};

export default React.memo(Slide6);
