import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  slide17ContainerStyle,
  slide17TitleStyle,
  slide17RowStyle,
  slide17PromptCardStyle,
  slide17PromptCardTitleStyle,
  slide17PromptCardContentStyle,
  slide17TypingCaretStyle,
  slide17PromptCardGlowStyle,
  slide17VideoCardStyle,
  slide17VideoCardTitleStyle,
  slide17VideoContainerStyle,
  slide17VideoPlaceholderStyle,
  slide17VideoStyle,
  slide17VideoCardGlowStyle,
} from "../../styles/slideSpecificStyles";
import {
  slide17ContainerStyle,
  slide17TitleStyle,
  slide17RowStyle,
  slide17PromptCardStyle,
  slide17PromptCardTitleStyle,
  slide17PromptCardContentStyle,
  slide17TypingCaretStyle,
  slide17PromptCardGlowStyle,
  slide17VideoCardStyle,
  slide17VideoCardTitleStyle,
  slide17VideoContainerStyle,
  slide17VideoPlaceholderStyle,
  slide17VideoStyle,
  slide17VideoCardGlowStyle,
  slide17ContainerAnimation,
  slide17TitleAnimation,
  slide17PromptCardAnimation,
  slide17VideoCardAnimation,
  slide17PromptCardContentAnimation,
  slide17PromptCardGlowAnimation,
  slide17VideoCardGlowAnimation,
  slide17VideoAnimation,
  slide17VideoPlaceholderAnimation,
} from "../../styles/slideSpecificStyles";
import mistyVideo from "../../Misty_Forest_Sunrise_Cinematic_Shot.mp4";

const promptText = `A cinematic shot of a young man walking through a misty forest at sunrise. The golden rays of sunlight filter through tall pine trees, creating dramatic beams of light. The camera slowly tracks forward from behind, with a smooth dolly effect, adding depth and atmosphere. The mood is calm, mystical, and inspiring, with soft natural colors and realistic textures. Ultra-detailed, photorealistic, 4K quality`;

function useDocumentVisible() {
  const [visible, setVisible] = useState(!document.hidden);
  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  return visible;
}

const Slide17: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(rootRef, { amount: 0.6 });
  const pageVisible = useDocumentVisible();

  const [displayedText, setDisplayedText] = useState("");
  const [typing, setTyping] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (!inView || !pageVisible) {
      setTyping(false);
      setDisplayedText("");
      setShowVideo(false);
      return;
    }

    setTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setDisplayedText(promptText.slice(0, i));
      if (i >= promptText.length) {
        clearInterval(interval);
        setTyping(false);
        const t = setTimeout(() => setShowVideo(true), 700);
        return () => clearTimeout(t);
      }
      return;
    }, 28);

    return () => clearInterval(interval);
  }, [inView, pageVisible]);

  return (
    <motion.div
      ref={rootRef}
      {...slide17ContainerAnimation}
      style={slide17ContainerStyle}
    >
      <motion.h2 {...slide17TitleAnimation} style={slide17TitleStyle}>
        Video Generation by Veo3
      </motion.h2>

      <div style={slide17RowStyle}>
        <motion.div {...slide17PromptCardAnimation} style={slide17PromptCardStyle}>
          <div style={slide17PromptCardTitleStyle}>Prompt</div>
          <motion.div
            {...slide17PromptCardContentAnimation(inView)}
            style={slide17PromptCardContentStyle}
          >
            {displayedText}
            <span style={slide17TypingCaretStyle(typing)}>|</span>
          </motion.div>
          <motion.div
            {...slide17PromptCardGlowAnimation}
            style={slide17PromptCardGlowStyle}
          />
        </motion.div>

        <motion.div {...slide17VideoCardAnimation} style={slide17VideoCardStyle}>
          <div style={slide17VideoCardTitleStyle}>Generated Video</div>
          <div style={slide17VideoContainerStyle}>
            {showVideo ? (
              <motion.video
                {...slide17VideoAnimation}
                src={mistyVideo}
                controls
                style={slide17VideoStyle}
              />
            ) : (
              <motion.div
                {...slide17VideoPlaceholderAnimation}
                style={slide17VideoPlaceholderStyle}
              >
                Preparing preview…
              </motion.div>
            )}
          </div>
          <motion.div
            {...slide17VideoCardGlowAnimation}
            style={slide17VideoCardGlowStyle}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Slide17;
