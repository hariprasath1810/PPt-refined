import { motion } from "framer-motion";
import {
  slide8CardAnimation,
  slide8CardHover,
  slide8ContainerAnimation,
  slide8LogoAnimation,
  slide8RowAnimation,
  slide8TitleAnimation,
  slide8CardDescriptionStyle,
  slide8CardStyle,
  slide8CardTitleStyle,
  slide8ContainerStyle,
  slide8LogoStyle,
  slide8Row1Style,
  slide8Row2Style,
  slide8TitleStyle,
} from "../../styles/slideSpecificStyles";

type Startup = {
  name: string;
  description: string;
  logo: string;
  delay: number;
};

const Card = ({ logo, name, description, delay }: Startup) => (
  <motion.div
    {...slide8CardAnimation(delay)}
    whileHover={slide8CardHover}
    style={slide8CardStyle}
  >
    {/* Logo with a gentle pop-in */}
    <motion.img
      src={logo}
      alt={name}
      {...slide8LogoAnimation(delay)}
      style={slide8LogoStyle}
      onError={(e) => {
        (e.currentTarget as HTMLImageElement).src =
          "https://raw.githubusercontent.com/twitter/twemoji/master/assets/svg/1f4bb.svg";
      }}
    />
    <h3 style={slide8CardTitleStyle}>{name}</h3>
    <p style={slide8CardDescriptionStyle}>{description}</p>
  </motion.div>
);

const WhatsNewDifferentAISlide = () => {
  // "What's New & Different in AI" content
  const startups: Startup[] = [
    {
      name: "Generative Models",
      description: "AI that creates text, images, audio, and video.",
      logo: "https://raw.githubusercontent.com/twitter/twemoji/master/assets/svg/1f3a8.svg", // 🎨
      delay: 0.2,
    },
    {
      name: "Accessibility",
      description: "Powerful AI tools available to businesses & individuals.",
      logo: "https://raw.githubusercontent.com/twitter/twemoji/master/assets/svg/1f310.svg", // 🌐
      delay: 0.3,
    },
    {
      name: "Multimodality",
      description: "Combining text, images, and audio for better results.",
      logo: "https://raw.githubusercontent.com/twitter/twemoji/master/assets/svg/1f3a4.svg", // 🎤
      delay: 0.4,
    },
    {
      name: "Scale",
      description: "Applied across industries at global scale.",
      logo: "https://raw.githubusercontent.com/twitter/twemoji/master/assets/svg/1f680.svg", // 🚀
      delay: 0.5,
    },
  ];

  return (
    <motion.div {...slide8ContainerAnimation} style={slide8ContainerStyle}>
      {/* Title */}
      <motion.h2 {...slide8TitleAnimation} style={slide8TitleStyle}>
        What’s New and Different in AI?
      </motion.h2>

      {/* Row 1 – first 3 */}
      <motion.div {...slide8RowAnimation} style={slide8Row1Style}>
        {startups.slice(0, 3).map((s) => (
          <Card key={s.name} {...s} />
        ))}
      </motion.div>

      {/* Row 2 – remaining */}
      <motion.div {...slide8RowAnimation} style={slide8Row2Style}>
        {startups.slice(3).map((s) => (
          <Card key={s.name} {...s} />
        ))}
      </motion.div>
    </motion.div>
  );
};

export default WhatsNewDifferentAISlide;
