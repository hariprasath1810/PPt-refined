import { motion } from "framer-motion";
import {
  slide21ContainerStyle,
  slide21TitleStyle,
  slide21SubtitleStyle,
} from "../../styles/slideSpecificStyles";
import {
  slide21ContainerStyle,
  slide21TitleStyle,
  slide21SubtitleStyle,
  slide21TitleAnimation,
  slide21SubtitleAnimation,
} from "../../styles/slideSpecificStyles";

const Slide21 = () => {
  return (
    <div style={slide21ContainerStyle}>
      <motion.h1 {...slide21TitleAnimation} style={slide21TitleStyle}>
        Agentic AI
      </motion.h1>

      <motion.p {...slide21SubtitleAnimation} style={slide21SubtitleStyle}>
        Autonomous AI Systems
      </motion.p>
    </div>
  );
};

export default Slide21;
