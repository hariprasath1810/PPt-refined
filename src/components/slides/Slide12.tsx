import { motion } from "framer-motion";
import {
  slide12ContainerAnimation,
  slide12TitleAnimation,
  slide12ContainerStyle,
  slide12TitleStyle,
} from "../../styles/slideSpecificStyles";

const Slide12 = () => {
  return (
    <motion.div {...slide12ContainerAnimation} style={slide12ContainerStyle}>
      {/* Title */}
      <motion.h1 {...slide12TitleAnimation} style={slide12TitleStyle}>
        Generative AI
      </motion.h1>
    </motion.div>
  );
};

export default Slide12;
